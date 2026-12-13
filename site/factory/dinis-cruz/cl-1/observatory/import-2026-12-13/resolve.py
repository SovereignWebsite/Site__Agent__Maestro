import hashlib,json,datetime as dt,re,csv,collections
from pathlib import Path
raw=Path('raw')
get=lambda p:json.loads((raw/(p+'.json')).read_text())
A={};E=[];seen=set();gh='https://github.com/';S='SovereignWebsite/'
P={a['id']:a['platform'] for a in get('accounts')}|{'cg-1':'ChatGPT'}
M={a['was'].lower():a['id'] for a in get('accounts') if a['was']}
def safe(v):
 v=str(v or '')
 if re.search(r'(?i)token|password|credential|vaulted|vault.key|secret|private.key|passphrase|api.key|sk-proj-',v):return 'Restricted subject'
 return re.sub(r'https?://\S+|session_\w+|\b[a-zA-Z0-9_-]{32,}\b|\S+@\S+\.(com|net|org)\b','[…]',v)[:180]
def agent(i,src,ac='',sess='',basis='inferred'):
 if not i or i.lower() in ('unknown','claude','trailer') or 'session_' in i:return ''
 a=A.setdefault(i,dict(id=i,account='',provider='',basis='unknown',role='',cells=[],repo='',sources=[],sessions=[],key=False))
 t=i.lower().split('@')[0].split('.')
 if ac not in P:ac=t[0] if t[0] in P else M.get(t[0]) or M.get(t[-1])
 if ac and (not a['account'] or basis=='observed'):a.update(account=ac,basis=basis,provider=P.get(ac,''))
 if sess and sess not in a['sessions']:a['sessions'].append(sess)
 if src and src not in a['sources'] and len(a['sources'])<5:a['sources'].append(src)
 return i
def add(t,k,i,r,title,url,sess='',to='',sha='',origin='GitHub'):
 if not t or 'T' not in t:return
 try:t=dt.datetime.fromisoformat(t.replace('Z','+00:00')).astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
 except:return
 if t>'2026-12-13T18:20:00Z':return
 if sha:
  if (r,sha[:7]) in seen:return
  seen.add((r,sha[:7]))
 E.append(dict(id=str(len(E)),time=t,kind=k,agent=agent(i,url if i not in A else '',sess=sess),title=safe(title),source=url,repo=r or '',session=sess or '',to=to or '',origin=origin))
for x in get('registry')+get('delivery_registry'):
 i=agent(x['id'],gh+x['repo']+'/blob/dev/'+x['path'],x['account'])
 if not i:continue
 a=A[i];a.update(role=a['role'] or safe(x.get('role')),repo=a['repo'] or x['repo'],cells=a['cells'] or x['cells'],key=a['key'] or x['keyRecord'])
for x in get('vis/keys'):
 i=agent(x['agent'],gh+S+'SovereignWebsite__IaC/blob/dev/team/keys.json')
 if i:A[i]['key']=True
i=agent('cg-1.workshop.conductor@dinis','User assignment','cg-1','','observed');A[i]['role']='Workshop Conductor · Agent Observatory'
for x in get('estate/maestro'):
 u=gh+x['source'];i=agent(x['id'],u,x['account'],x['session'],'observed')
 if i and not A[i]['role']:A[i]['role']=safe(x['role'])
 add(x['time'],'report',i,'','Session start' if x['timeType']=='start' else 'Registry update',u,x['session'],origin='Maestro')
for x in get('estate/reports'):add(x['time'],x['kind'],'' if x.get('byHuman') else x['id'],'',x['work'],gh+x['source'],'' if x.get('byHuman') else x['session'],origin='Estate')
coverage=[]
for f in sorted((raw/'log').glob('*.json')):
 j=json.loads(f.read_text());r=j['repo'];coverage.append([r,j['cap'],len(j['rows'])])
 for sha,t,title,i,s in j['rows']:add(t,'commit',i,r,title,gh+r+'/commit/'+sha,hashlib.sha256(s.encode()).hexdigest()[:10] if s else '',sha=sha)
for r,t,name,result,u in get('runs'):add(t,'workflow','',r,name+' · '+result,u)
for k,t,u,title,close,how in get('issues'):
 r='/'.join(u.split('/')[3:5]);add(t,k,'',r,'Opened · '+title,u);add(close,k,'',r,how+' · '+title,u)
for path,t,by,status in get('decisions'):
 r=S+'Site__Agent__Decisions';add(t,'decision',(by or '').split(' (')[0],r,path.split('__')[-1][:-5].replace('-',' ')+' · '+str(status or 'recorded').split(' (')[0][:55],gh+r+'/blob/dev/'+path,origin='Decisions')
for x in get('vis/factory')['events']:add(x['at'],'report',x['agent'],'SovereignWeb-Site/Site__Factory','F-0014 · '+x['state'],get('vis/factory')['source'],origin='Factory')
h=get('history')
for x in h['agents']:agent(x['id'],x['source'],M.get(x['account'].replace('account-',''),x['account']),x['session'])
for x in h['events']:
 if x['kind']=='decision' or x['title'].startswith('F-0014 · State'):continue
 add(x['time'],x['kind'],x['agent'],x['repo'],x['title'],x['source'],x['session'],x['to'],x['id'] if x['kind']=='commit' else '',origin='Replay')
E.sort(key=lambda e:e['time'],reverse=True)
idx=collections.defaultdict(list)
for e in E:idx[e['agent']].append(e)
for i,a in A.items():
 log=idx[i];a.update(last=log[0]['time'] if log else '',records=len(log),cell=next(iter(a['cells']),''),work=next((e['title'] for e in log if e['kind']=='commit'),''))
links=[[r['from'],r['to'],r['kind']] for r in get('kin')]+[[r['parent'],r['id'],'Maestro parent'] for r in get('estate/maestro') if r['parent']]
agents=sorted(A.values(),key=lambda a:-a['records'])
d=dict(now='2026-12-13T18:20:00Z',agents=agents,events=E,links=links,coverage=coverage,cells={k:v['title'] for k,v in get('cell_docs').items()})
Path('obs/data/snapshot.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
with open('obs/Agent-Inventory.csv','w',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(agents[0])
 for a in agents:
  vals=[' | '.join(x) if isinstance(x,list) else str(x) for x in a.values()]
  w.writerow(["'"+v if v.startswith(('-','=','+','@')) else v for v in vals])
print(len(A),len(E),len(coverage),len(set(x for a in agents for x in a['sessions'])),collections.Counter(e['kind'] for e in E),E[0]['time'],len([x for x in E if x['to'] and x['agent']!=x['to']]))
