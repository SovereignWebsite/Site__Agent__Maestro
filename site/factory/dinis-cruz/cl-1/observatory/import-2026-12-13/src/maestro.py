"""Private Maestro adapter. Run python src/maestro.py --fetch ./private-work.
Session aliases are linkable. Exclude private-work from public builds.
"""
import hashlib,json,re,sys
from pathlib import Path
from datetime import datetime
from urllib.request import urlopen
from collections import Counter
revisions = {
  "SovereignWebsite/Site__Agent__Maestro": "e36736f4a169542079aaa1035b7a6ca6be5391bf",
  "SovereignWebsite/AgileCell__Observability__Estate": "34278212436de13fbf1343ef35dce91f6217fb37",
  "PrompTugal/PrompTugal__News__Website__WebSumit-Edition": "6ae8e470813bd4bfefb397666d3283b7f8c9895a",
  "SovereignWebsite/Site__Agent__Maestro__Claude__4": "61e7966d820e2dfa5d6b23dcf52d6783606e4cb4",
  "SovereignWebsite/Site__Agent__Maestro__Claude__1": "3d094591d2028ea521553d18f2c40a81c229ee31",
  "SovereignWebsite/Site__Agent__Maestro__Claude__6": "a16e458f3799d8e252a0fc58f7d33bf964171992"
}
sources = {
  "a": [
    "SovereignWebsite/Site__Agent__Maestro__Claude__1",
    "site/factory/dinis-cruz/cl-1/agent.json"
  ],
  "b": [
    "SovereignWebsite/Site__Agent__Maestro",
    "site/factory/dinis-cruz/account-b/sessions.json"
  ],
  "c": [
    "SovereignWebsite/Site__Agent__Maestro",
    "site/factory/dinis-cruz/account-c/now.md"
  ],
  "d": [
    "SovereignWebsite/Site__Agent__Maestro__Claude__4",
    "site/factory/dinis-cruz/account-d/agent.json"
  ],
  "d0": [
    "PrompTugal/PrompTugal__News__Website__WebSumit-Edition",
    "board/team/maestros/now-d.jsonl"
  ],
  "f": [
    "SovereignWebsite/Site__Agent__Maestro__Claude__6",
    "site/factory/dinis-cruz/account-f/sessions.json"
  ],
  "h": [
    "SovereignWebsite/Site__Agent__Maestro",
    "site/factory/dinis-cruz/cl-8/sessions.json"
  ],
  "q": [
    "SovereignWebsite/AgileCell__Observability__Estate",
    "site/reports/open.json"
  ],
  "q3": [
    "SovereignWebsite/AgileCell__Observability__Estate",
    "site/reports/b/2026-12-03.json"
  ],
  "q4": [
    "SovereignWebsite/AgileCell__Observability__Estate",
    "site/reports/b/2026-12-04.json"
  ]
}

def alias(text):
    match=re.search(r'session_[a-zA-Z0-9]{16,}',str(text))
    if match: return hashlib.sha256(match[0].encode()).hexdigest()[:10]

def timestamp(s):
    if not isinstance(s,str) or not s.endswith('Z') or 'T' not in s: return None
    try:
        parsed=datetime.fromisoformat(s[:-1])
        if parsed.tzinfo is None: return parsed.isoformat(timespec='seconds')+'Z'
    except ValueError:
        return None

def repos(values):
    names=[]
    for value in values:
        match=re.match(r'^(?:https://github.com/)?((?:SovereignWebsite|PrompTugal|AgentiCCells|SGit-AI|SovereignWeb-Site)/[a-z0-9._-]+)(?:\s|$)',str(value),re.I)
        if match and match[1] not in names: names.append(match[1])
    return names

def select(folder,refresh):
    records,questions,reports=[],[],[]
    seen={}
    for key,(repo,path) in sources.items():
        if refresh:
            text=urlopen(f'https://raw.githubusercontent.com/{repo}/{revisions[repo]}/{path}',timeout=20).read().decode('utf8')
        else: text=(folder/(key+'.raw')).read_text()
        source=f'{repo}/blob/dev/{path}'
        account='cl-'+str(ord('b' if key.startswith('q') else key[0])-96)
        if key=='d0':
            rows=[json.loads(line) for line in text.splitlines() if line]
        elif key=='c':
            headings=re.findall(r'^cl-3\.maestro gen \d+: https://claude\.ai/code/(session_[a-zA-Z0-9]+)',text,re.M)
            rows=[dict(agent='cl-3.maestro@dinis',session=session) for session in headings]
            header=re.search(r'now \((\d+ [A-Za-z]{3} \d{4}, \d{2}:\d{2}) UTC\)',text[:100])
            if rows and header: rows[0]['updated']=datetime.strptime(header[1],'%d %b %Y, %H:%M').isoformat()+'Z'
        else:
            d=json.loads(text)
            if key.startswith('q'): rows=d['open'] if key=='q' else d['records']
            elif key in 'bfh': rows=d['sessions']+d.get('maestro_sessions',[])
            else: rows=[d]+[dict(x,parent=d['name']) for x in d.get('children',[])]+d.get('grandchildren',[])+d.get('known_agents',[])
        for x in rows:
            name=x.get('agent') or x.get('name') or ''
            if key=='d0':
                m=re.fullmatch(r'([a-z.-]+) \(([a-zA-Z0-9.-]+)\)',name)
                if not m or '-' in m[1]: continue
            if key!='d0': name=name.split(' (')[0]
            if not re.fullmatch(r'[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+',name) and not key.startswith('q') and key!='d0': continue
            if 'session_' in name: continue
            if re.search(r'^(?:b|d|conductor)\.[a-z]+-[a-z]+(?:-[a-z]+)?@',name,re.I) and name.split('@')[0] not in ('b.cyber-essentials','conductor.my-browser','b.github-tool','b.algarve-evolution','b.south-beacon','conductor.agenticcells-ai','conductor.dinis-cruz','conductor.algarve-holiday-homes'): continue
            session=alias(x.get('session') or x.get('id'))
            if not key.startswith('q') and session and session in seen: continue
            parent=x.get('parent') or x.get('started_by') or ''
            if not isinstance(parent,str): parent=''
            direct=re.match(r'^(cl-\d+\.[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+)(?:\s|,|$)',parent)
            attachments=repos([x.get('home')]+(x.get('repositories') if isinstance(x.get('repositories'),list) else []))
            if key in ('c','d0'): attachments=[]
            start=timestamp(x.get('started_at') or x.get('started'))
            update=timestamp(x.get('updated') or x.get('as_of'))
            ts=start or update
            typ='start' if start else ('update' if update else None)
            status=re.match(r'^(archived|archiving|idle|running|requires_action|onboarding|blocked|held)\b',str(x.get('status')))
            work='Session start recorded' if start else 'Registry update' if update else 'Listed by Maestro'
            if key.startswith('q'):
                attachments=repos([x['refs'].get('repo')])
                ts=timestamp(x['ts'])
                typ='report'
                topics=[t for t in x.get('tags',[]) if re.fullmatch(r'[a-z0-9-]{2,22}',t) and t not in ('question','blocker','waiting-on-dinis','credential',x['kind'],'dinis')]
                work=x['kind'].capitalize()+' recorded'+(' · '+', '.join(topics) if topics else '')
                name=seen.get(session,name)
            row=dict(id=name,account=account,role='Maestro' if 'maestro' in name.lower() else None,
                     repo=attachments[0] if attachments else None,repos=attachments,
                     status=status[1] if status else None,source=source,session=session,time=ts,
                     timeType=typ,work=work,parent=direct[1] if direct else None)
            if key.startswith('q'):
                row.update(kind=x['kind'],label=x['agent'])
                if key=='q': questions.append(row)
                else:
                    row.update(status=x['status'],byHuman=x['by_human'],_from=x['from'],_to=x['to'])
                    reports.append(row)
            else:
                row['_parent']=alias(parent)
                records.append(row)
                if session: seen[session]=name
    for x in records:
        parent=seen.get(x.pop('_parent')) or x['parent']
        x['parent']=parent if parent!=x['id'] else None
    names={}
    for item in reports:
        if '@' in item['id']: names.setdefault(item['label'],set()).add(item['id'])
    lookup={k:next(iter(v)) for k,v in names.items() if len(v)==1}
    for item in reports:
        for end in ('from','to'): item[end]=lookup.get(item.pop('_'+end))
    for label,rows in [('maestro',records),('questions',questions),('reports',reports)]:
        data=json.dumps(rows,ensure_ascii=False)
        assert not re.search(r'session_|claude\.ai|trig_|sha256:|https://',data)
        (folder/(label+'.json')).write_text(data)
        print(label,len(rows),len(set(x['id'] for x in rows)),Counter(x['account'] for x in rows),Counter(x['timeType'] for x in rows),sum(bool(x['parent']) for x in rows),sum(bool(x['session']) for x in rows))

if __name__=='__main__':
    folder=Path(next((arg for arg in sys.argv[1:] if arg!='--fetch'),'raw/estate'))
    folder.mkdir(parents=True,exist_ok=True)
    select(folder,'--fetch' in sys.argv)
