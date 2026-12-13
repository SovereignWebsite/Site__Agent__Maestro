"""Read public identity documents from vetted local checkouts or GitHub.
Use a separate working directory for outputs. No authentication required.
The manifest pins file selection. Rebuild it to expand scope.
"""
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import quote
import argparse, hashlib, json, re
from registry import resolve

MANIFEST=Path(__file__).with_name('registry_manifest.json')

def project(rows):
    """Extract selected fields only. Returns staging records, not public data."""
    def handle(x):
        if isinstance(x,str): return x
        if isinstance(x,dict): return x.get('agent') or x.get('name') or x.get('who') or x.get('id')
    def first(s):
        return re.split(r'[ (,;:]',s)[0] if s else None
    sources=[]
    for n,p,a in rows:
        if p=='site/accounts/accounts.json':
            accounts=[{k:x[k] for k in ['id','was','platform'] if k in x} for x in a['accounts']]
        elif p=='cell.json':
            for tag,items in [('lead',[a.get('lead')]),('members',a.get('members') or [])]:
                for x in items:
                    if not handle(x): continue
                    role=(x.get('role') or x.get('seat')) if isinstance(x,dict) else None
                    if not isinstance(role,str) or len(role)>65 or re.search(r'session|@|https?:',role,re.I): role=None
                    sources.append(dict(n=n,p=p,id=first(handle(x)),role=role,kind=tag,cell=n))
        elif p.endswith('/agent.json'):
            if a.get('moved_to'):continue
            role=a.get('role')
            role=re.split(r'[;:,.] | \(|https?:|@|session_|\n',role)[0] if isinstance(role,str) else None
            if not role or len(role)>100 or re.search(r'password|token|key|secret|mailbox|private|\bDinis\b',role,re.I): role=None
            parents={k:first(handle(a[k])) for k in ['parent','reports_to','started_by'] if handle(a.get(k))}
            children=[first(handle(c)) for c in (a.get('children') or []) if handle(c)]
            cell=re.search(r'AgileCell__[-a-zA-Z0-9_]+',a['cell']) if isinstance(a.get('cell'),str) else None
            updated=re.match(r'\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?Z)?',str(a.get('updated')))
            gen=str(a.get('generation'))
            sources.append(dict(n=n,p=p,id=handle(a),role=role,parents=parents,children=children,
                                cell=cell[0] if cell else None, updated=updated[0] if updated else None,
                                generation=(int(gen) or None) if gen.isdigit() else None,kind='agent'))
        else:
            sources.append(dict(n=n,p=p,id=a['agent'],kind='key',status=a.get('status'),signing=bool(a.get('signing_fingerprint'))))
    return sources, accounts

def delivery(rows):
    labels={}
    for n,path,doc in rows:
        repo='SovereignWeb-Site/'+n
        for item in doc.get('agents',[doc]):
            agent=(item.get('agent') or item.get('name') or item.get('who')).split()[0]
            if not re.fullmatch(r'[-.a-zA-Z0-9_]+(?:@[-.a-zA-Z0-9_]+)?',agent): raise ValueError('Check agent label')
            account=re.match(r'^cl-\d+',agent)
            kind='team' if 'agents' in doc else ('agent' if path.endswith('agent.json') else 'key')
            row=labels.setdefault(agent,dict(id=agent,account=account[0] if account else None,
                provider='Claude' if account else None,accountBasis='prefix' if account else None,
                repo=repo,path=path,cell=None,cells=[],generation=None,updated=None,keyRecord=False,
                signingFingerprintPresent=False,role=None,evidence=[]))
            if kind=='key':
                row.update(keyRecord=True,signingFingerprintPresent=bool(item.get('signing_fingerprint')))
            if kind=='agent': row.update(repo=repo,path=path)
            row['evidence'].append(dict(kind=kind,repo=repo,path=path,label=agent,cell=None))
    return list(labels.values())

def collect(local, allow_drift, manifest=MANIFEST):
    m=json.loads(manifest.read_text())
    for n,p,sha in m['files']:
        if local:
            src=(local/n/p).resolve()
            if not src.is_relative_to(local.resolve()): raise ValueError('Nonlocal file')
            data=src.read_bytes()
        else:
            url='https://raw.githubusercontent.com/'+quote('/'.join([m['org'],n,m['ref'],p]))
            with urlopen(url,timeout=30) as r: data=r.read()
        digest=hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest()
        if digest!=sha and not allow_drift: raise ValueError(f'Changed blob {n}/{p}. Review before using --allow-drift.')
        yield n,p,json.loads(data)

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('out',type=Path)
    ap.add_argument('--local',type=Path,help='directory containing checked out repo folders')
    ap.add_argument('--allow-drift',action='store_true',help='allow changes to the files in the manifest')
    ap.add_argument('--delivery',action='store_true',help='extract the separate SovereignWeb-Site supplement')
    args=ap.parse_args()
    args.out.mkdir(exist_ok=True,parents=True)
    if args.delivery:
        data=delivery(collect(args.local,args.allow_drift,MANIFEST.with_name('delivery_manifest.json')))
        (args.out/'delivery_registry.json').write_text(json.dumps(data,indent=1)+'\n')
        print(len(data),'delivery labels')
    else:
        sources,accounts=project(collect(args.local,args.allow_drift))
        roster,ties=resolve(sources,accounts)
        for name,value in [('registry',roster),('kin',ties)]:
            (args.out/(name+'.json')).write_text(json.dumps(value,indent=1,ensure_ascii=False)+'\n')
        print(len(roster),'labels',len(ties),'relationships')
