"""Resolve source labels for the Observatory. Read-only inputs, no network.
Run as python tools/registry.py PATH_TO_DIRECTORY_WITH_REGISTRY_SOURCES_AND_ACCOUNTS.
No session, credential or public key material is needed.
"""
import json, re, sys
from pathlib import Path
from collections import defaultdict,Counter

def resolve(sources, accounts):
    accounts_index = {a['id']:a['platform'] for a in accounts}
    # Explicitly named in ChatGPT and AWS cell.json. Keep gpt-1 separate.
    accounts_index["cg-1"]="ChatGPT"
    legacy = {a['was'].lower():a['id'] for a in accounts if a['was']}
    selected = defaultdict(set)
    leaves = defaultdict(list)
    def label(item):
        if not item or not isinstance(item,str):
            return None
        candidate = item.split(' ')[0]
        if re.fullmatch(r'[.A-Za-z0-9_-]+(@[.A-Za-z0-9_-]+)?',candidate) and ('.' in candidate or '@' in candidate):
            return candidate
    # Avoid collapsing project-qualified names even if a shorthand is shared.
    for s in sources:
        ident=label(s['id'])
        if ident and '@' in ident:
            selected[ident.split('@')[0]].add(ident)
    def canonical(raw):
        key=label(raw)
        if key and '@' not in key and len(selected[key])==1:
            return next(iter(selected[key]))
        return key
    for s in sources:
        key=canonical(s['id'])
        if key:
            leaves[key].append(s)
    def source(s):
        return {'repo':'SovereignWebsite/'+s['n'],'path':s['p']}
    agents=[]; edges={}
    for key, rows in sorted(leaves.items()):
        tokens=key.split('@')[0].split('.')
        acct=tokens[0] if tokens[0] in accounts_index else next((legacy[t] for t in [tokens[0],tokens[-1]] if t in legacy),None)
        cells=sorted(set(s['cell'] for s in rows if s.get('cell')))
        facts=sorted(rows,key=lambda s:(s['kind']=='agent',s.get('updated') or ''),reverse=True)
        info=facts[0]
        role=next((s['role'] for s in facts if s.get('role') and not re.search(r'vault|secret|password|Dinis|\d{5}|token|@|session_|https?:',s['role'],re.I)),None)
        declared=sorted(set(s['cell'] for s in rows if s['kind'] in ('members','lead')))
        keydocs=[s for s in rows if s['kind']=='key']
        agents.append(dict(id=key,role=role,repo=source(info)['repo'],path=info['p'],cell=(declared or cells or [None])[0],cells=cells,
            provider=accounts_index.get(acct), account=acct, accountBasis='prefix' if tokens[0] in accounts_index else ('legacy' if acct else None),
            generation=info.get('generation'), updated=info.get('updated'),keyRecord=bool(keydocs), signingFingerprintPresent=any(s.get('signing') for s in keydocs),
            evidence=[dict(kind=s['kind'],label=label(s['id']),cell=s.get('cell'),**source(s)) for s in facts]))
        for s in rows:
            pairs=[(canonical(parent),key,kind) for kind,parent in s.get('parents',{}).items()]
            pairs.extend((key,canonical(child),'children') for child in s.get('children',[]))
            for a,b,kind in pairs:
                if a==b or a not in leaves or b not in leaves: continue
                if (a,b) not in edges or kind=='reports_to':
                    edges[(a,b)]={'from':a,'to':b,'kind':kind,**source(s)}
    return agents, list(edges.values())

if __name__=='__main__':
    path=Path(sys.argv[1])
    def read(name):return json.loads((path/(name+'.json')).read_text())
    roster, ties=resolve(read('registry_sources'),read('accounts'))
    for name,rows in [('registry',roster),('kin',ties)]:
        (path/(name+'.json')).write_text(json.dumps(rows,indent=1,ensure_ascii=False)+'\n')
    print(len(roster), 'labels',len(ties),'edges')
    print(Counter(a['account'] for a in roster))
    print(Counter(a['evidence'][0]['kind'] for a in roster))
    print(Counter(e['kind'] for e in ties))
    print(sum(bool(a['cells']) for a in roster),'with a cell',sum(a['keyRecord'] for a in roster),'with key')
