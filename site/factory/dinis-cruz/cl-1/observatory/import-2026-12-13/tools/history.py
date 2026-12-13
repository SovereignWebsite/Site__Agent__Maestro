"""Usage python3 tools/history.py /path/to/input. Read private replay.json and data.json there."""
import json, sys, re, hashlib
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
AWS="SovereignWebsite/Site__Platform__AWS"
REPLAY=f"https://github.com/{AWS}/blob/dev/docs/swarm/data/replay.json"
MANAGEMENT="https://github.com/SovereignWebsite/Site__Agent__WebGL/blob/dev/preview/views/data.json"

def digest(value,n=16):
    return hashlib.sha256(value.encode()).hexdigest()[:n]

def convert(replay,management):
    people,events={},{}
    def register(name,source,account="",session=""):
        if name in people:return
        if not re.fullmatch(r"[a-zA-Z0-9._@-]+",name):raise ValueError("Unknown label")
        if session and not re.fullmatch("session_[a-zA-Z0-9_-]+",session):raise ValueError("Unexpected session form")
        people[name]=dict(id=name,account=account,session=digest(session,10) if session else "",source=source)
    def emit(source,actor,t,kind,title,repo="",to="",sha="",tag=""):
        if actor not in people or (to and to not in people):raise ValueError("Unregistered endpoint")
        if sha and not re.fullmatch("[a-f0-9]{7,40}",sha):raise ValueError("Unexpected revision")
        dt=datetime.fromisoformat(t.replace("Z","+00:00"))
        if not dt.tzinfo:raise ValueError("Timezone missing")
        time=dt.astimezone(timezone.utc).isoformat().replace("+00:00","Z")
        event=dict(agent=actor,time=time,kind=kind,repo=repo,title=title,session="",source=source,to=to)
        uid=sha or kind+"-"+digest(json.dumps([event,tag],sort_keys=True))
        if uid in events and events[uid]!=event:raise ValueError("Conflicting event key")
        events[uid]=event
    def aws_account(name):
        return "account-"+name[-1] if name.endswith((".a",".c")) else ""
    for row in replay["agents"]:register(row["id"],REPLAY,aws_account(row["id"]),row.get("session"))
    for row in management["agents"]:register(row["id"],MANAGEMENT,row.get("account",""))
    labels={"wake":"Wake recorded","handoff":"Handover recorded","message":"Message logged","move":"Role transfer recorded","spawn":"Agent spawn recorded"}
    for row in replay["events"]:
        typ=row["type"]
        if typ=="note":continue
        actor=row.get("agent") or row["from"]
        to=row.get("to","")
        for agent in (actor,to):
            if agent:register(agent,REPLAY,aws_account(agent))
        if typ=="commit":emit(REPLAY,actor,row["t"],typ,"AWS swarm commit · "+row["sha"],AWS,sha=row["sha"])
        else:emit(REPLAY,actor,row["t"],"handover" if typ=="handoff" else typ,labels[typ],AWS,to=to,tag=row.get("sha",""))
    repos=defaultdict(set)
    for source in management["made_from"]["sources"]:
        repos[source["repo"].split("/")[-1]].add(source["repo"])
    def known(agent):
        if agent=="cl-8.services.critic":register(agent,MANAGEMENT,"cl-8")
        return agent in people
    commits,decisions,unverified={},{},set()
    for request,detail in management["deliveries"].items():
        if not re.fullmatch("F-[0-9]+", request):raise ValueError("Unknown request format")
        for u in detail["unverified"]:unverified.add((u["repo"],u["ref"]))
        for t,agent,name,sha,*_ in detail["commits"]:commits[agent,t,name,sha]=True
        for h in detail["handovers"]:
            if known(h["from"]) and known(h["to"]):emit(MANAGEMENT,h["from"],h["t"],"handover",request+" · Handover",to=h["to"])
        for step in detail["steps"]:
            if not known(step["by"]):continue
            if step["kind"]=="phase":text="Phase "+str(int(step["phase"]))
            elif step["kind"]=="request-state":
                state=step.get("state")
                text="State recorded"
                if state in {"delivered","checked","requested","made but not packaged","stuck","scoped","packaged","checking","making","scoping"}:text="State · "+state
            else:text="Feedback logged"
            emit(MANAGEMENT,step["by"],step["t"],"report",request+" · "+text)
        for dec in detail["decisions"]:decisions[json.dumps(dec,sort_keys=True)]=dec
        if (s:=detail.get("signoff")) and known(s["recorded_by"]):
            emit(MANAGEMENT,s["recorded_by"],s["t"],"signoff",request+" · Sign-off recorded",s["repo"],tag=s["ref"])
    for agent,t,name,sha in commits:
        label="Commit · "+sha
        if (name,sha) in unverified:label+=" · signature unverified in source"
        emit(MANAGEMENT,agent,t,"commit",label,next(iter(repos[name])) if len(repos[name])==1 else "",sha=sha)
    categories={"decision-words":"Decision record","instruction":"Instruction","decision":"Decision","note":"Note","s3-approval":"Approval","record-of-words":"Statement","delegation":"Delegation","direction":"Direction","direction-words":"Direction record","rule":"Rule","rule-update":"Rule update","approval":"Approval","delegated-decision":"Delegated decision"}
    ordinal=Counter()
    for dec in decisions.values():
        label=categories.get(dec["kind"],"Decision log entry")
        ref=dec["ref"]
        if not re.fullmatch("[0-9a-f]{7,40}",ref):raise ValueError("Unexpected decision reference")
        ordinal[ref]+=1
        emit(MANAGEMENT,dec["recorded_by"],dec["t"],"decision",label+" logged · "+ref,dec["repo"],tag=str(ordinal[ref]))
    for f in management["flows"]:
        if f["kind"]=="mention" and f["count"]==1:emit(MANAGEMENT,f["from"],f["at"],"mention","Agent mentioned",to=f["to"])
    for letter in management["letters"]:
        sender=letter["from"]
        account=sender.split(".")[0] if re.fullmatch(r"(account-[a-z]|cl-\d+)\.maestro",sender) else ""
        register(sender,MANAGEMENT,account)
        emit(MANAGEMENT,sender,letter["t"],"letter","Letter logged",tag=letter["to"])
    payload={"agents":list(people.values()),"events":sorted([dict(id=k,**v) for k,v in events.items()],key=lambda e:(e["time"],e["id"]))}
    if re.search(r"session_|claude\.ai|https?://(?!github\.com/)",json.dumps(payload),re.I):raise ValueError("Unexpected identifier or URL")
    if not all(isinstance(v,str) for rows in payload.values() for item in rows for v in item.values()):raise ValueError("String fields expected")
    return payload

if __name__=="__main__":
    root=Path(sys.argv[1] if len(sys.argv)>1 else "raw")
    payload=convert(*(json.loads((root/path).read_text()) for path in ("replay.json","data.json")))
    (root/"history.json").write_text(json.dumps(payload,ensure_ascii=False)+"\n")
    print(len(payload["agents"]),"labels,",len(payload["events"]),"events")
    for src in (REPLAY,MANAGEMENT):
        print(src,sum(x["source"]==src for x in payload["agents"]),Counter(x["kind"] for x in payload["events"] if x["source"]==src))
