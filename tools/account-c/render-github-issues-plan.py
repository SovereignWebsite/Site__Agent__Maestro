#!/usr/bin/env python3
"""Render the T-060 plan (Markdown) and the draft issues (JSON) into one page for the Maestro site.
Usage: render_plan.py PLAN.md DRAFT.json OUT.html PLAN_COMMIT PM_COMMIT NOTE_HTML_FILE"""
import html, json, re, sys
from collections import OrderedDict

plan_md, draft_json, out, plan_commit, pm_commit, note_file = sys.argv[1:7]
URL = "https://maestro.agent.sovereignweb.site/factory/dinis-cruz/account-c/send/github-issues/"
TITLE = "GitHub Issues for the Send work: the plan and a mock-up"
DESC = "A proposed action plan to run SG/Send's work on GitHub Issues and Projects, all public, with a mock-up of the hub project from 47 draft issues."

def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", s)
    s = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"<i>\1</i>", s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2">\1</a>', s)
    s = re.sub(r'(?<![">])(https?://[^\s<)]+[^\s<).,;:])', r'<a href="\1">\1</a>', s)
    return s

TN=[0]
def md_to_html(md):
    lines = md.split("\n")
    out, i, sec = [], 0, 0
    para = []
    def flush():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para.clear()
    while i < len(lines):
        l = lines[i]
        if l.startswith("# "):
            flush(); i += 1; continue  # page has its own h1
        if l.startswith("## "):
            flush()
            if sec: out.append("</section>")
            sec += 1
            out.append(f'<section class="slide" aria-labelledby="p{sec}"><h2 id="p{sec}">{inline(l[3:])}</h2>')
            i += 1; continue
        if l.startswith("### "):
            flush(); out.append(f"<h3>{inline(l[4:])}</h3>"); i += 1; continue
        if l.startswith("|"):
            flush()
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]
            TN[0]+=1
            t = [f'<div class="scroll" tabindex="0" role="region" aria-label="Table {TN[0]} of the plan, scrolls sideways"><table><thead><tr>'] + [f"<th scope=\"col\">{inline(c)}</th>" for c in head] + ["</tr></thead><tbody>"]
            for r in body:
                t.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            t.append("</tbody></table></div>")
            out.append("".join(t)); continue
        m = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)", l)
        if m:
            flush()
            # nested list by indentation
            stack = []
            while i < len(lines):
                m = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)", lines[i])
                if not m:
                    if lines[i].strip() and lines[i].startswith("  ") and stack:
                        out[-1] = out[-1] + " " + inline(lines[i].strip()); i += 1; continue
                    break
                ind, mark, text = len(m.group(1)), m.group(2), m.group(3)
                tag = "ol" if mark[0].isdigit() else "ul"
                if not stack or ind > stack[-1][0]:
                    out.append(f"<{tag}>"); stack.append((ind, tag))
                else:
                    while stack and ind < stack[-1][0]:
                        out.append(f"</li></{stack[-1][1]}>"); stack.pop()
                    out.append("</li>")
                out.append("<li>" + inline(text)); i += 1
            while stack:
                out.append(f"</li></{stack[-1][1]}>"); stack.pop()
            continue
        if not l.strip():
            flush(); i += 1; continue
        para.append(l.strip()); i += 1
    flush()
    if sec: out.append("</section>")
    return "\n".join(out)

plan = open(plan_md, encoding="utf-8").read()
h1 = plan.split("\n", 1)[0].lstrip("# ").strip()
body_plan = md_to_html(plan)

d = json.load(open(draft_json, encoding="utf-8"))
I = d["issues"]
by_id = {x["id"]: x for x in I}
kids = OrderedDict()
for x in I:
    kids.setdefault(x["parent"], []).append(x)

TYPECLS = {"Brief": "t-brief", "Feature": "t-feat", "Task": "t-task", "Request to Dinis": "t-req", "Debrief": "t-debrief", "Bug": "t-bug", "Decision": "t-dec", "Release": "t-rel"}
def chip(t):
    return f'<span class="chip {TYPECLS.get(t, "t-task")}">{html.escape(t)}</span>'

def tree(pid, depth=0):
    if pid not in kids: return ""
    s = ["<ul class=\"tree\">"]
    for x in kids[pid]:
        bl = ""
        if x["blocked_by"]:
            bl = ' <span class="blk">blocked by ' + ", ".join(html.escape(b) for b in x["blocked_by"]) + "</span>"
        s.append(f'<li><span class="iid">{html.escape(x["id"])}</span> {chip(x["type"])} {html.escape(x["title"])}{bl}{tree(x["id"], depth+1)}</li>')
    s.append("</ul>")
    return "".join(s)

def status(x):
    if x["type"] == "Request to Dinis": return "Waiting on Dinis"
    if x["blocked_by"]: return "Blocked"
    return "Todo"

def card(x):
    f = x.get("fields", {})
    bl = f'<p class="blk">Blocked by {", ".join(html.escape(b) for b in x["blocked_by"])}</p>' if x["blocked_by"] else ""
    par = f' <span class="muted">in {html.escape(x["parent"])}</span>' if x["parent"] else ""
    return (f'<li class="card"><p class="ctop"><span class="iid">{html.escape(x["id"])}</span> {chip(x["type"])}{par}</p>'
            f'<p class="ctitle">{html.escape(x["title"])}</p>{bl}'
            f'<p class="cmeta">{html.escape(x["owner"])} · cell: {html.escape(f.get("cell",""))} · account: {html.escape(f.get("account",""))}</p></li>')

cols = OrderedDict((k, []) for k in ["Todo", "Blocked", "Waiting on Dinis", "In progress", "Done"])
for x in I:
    if x["parent"] in ("", "SEND-0") and x["type"] != "Request to Dinis": continue  # programme and workstreams live in the roadmap
    if x["id"] == "SEND-R": continue
    cols[status(x)].append(x)
board = ['<div class="board" tabindex="0" role="region" aria-label="Board view, scrolls sideways">']
for k, v in cols.items():
    board.append(f'<section class="col" aria-label="{k}"><h4>{k} <span class="n">{len(v)}</span></h4><ul class="cards">' + "".join(card(x) for x in v) + ("" if v else '<li class="empty">Nothing yet</li>') + "</ul></section>")
board.append("</div>")

ws = [x for x in kids.get("SEND-0", [])]
roadmap = ['<div class="scroll" tabindex="0" role="region" aria-label="Roadmap table, scrolls sideways"><table><thead><tr><th scope="col">Workstream</th><th scope="col">Issues</th><th scope="col">Blocked</th><th scope="col">Waiting on Dinis</th><th scope="col">Owner</th></tr></thead><tbody>']
def desc(pid):
    r = []
    for c in kids.get(pid, []):
        r.append(c); r.extend(desc(c["id"]))
    return r
for w in ws:
    dd = desc(w["id"])
    nb = sum(1 for c in dd if c["blocked_by"] and c["type"] != "Request to Dinis")
    nr = sum(1 for c in dd if c["type"] == "Request to Dinis")
    roadmap.append(f'<tr><td><span class="iid">{html.escape(w["id"])}</span> {html.escape(w["title"])}</td><td>{len(dd)}</td><td>{nb}</td><td>{nr}</td><td>{html.escape(w["owner"])}</td></tr>')
roadmap.append("</tbody></table></div>")

from collections import Counter
tc = Counter(x["type"] for x in I)
nblocked = sum(1 for x in I if x["blocked_by"])
nreq = tc.get("Request to Dinis", 0)
big = (f'<div class="big"><div><b>{len(I)}</b>draft issues</div><div><b>{len(ws)}</b>workstreams</div>'
       f'<div class="w"><b>{nblocked}</b>blocked by another issue</div><div class="r"><b>{nreq}</b>requests to Dinis</div></div>')

note = open(note_file, encoding="utf-8").read()

page = f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Maestro">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="https://maestro.agent.sovereignweb.site/assets/share/card-1200x630.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Maestro">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="https://maestro.agent.sovereignweb.site/assets/share/card-1200x630.jpg">
<link rel="canonical" href="{URL}">
<style>
:root{{--bg:#fbfaf7;--fg:#1d1d1b;--muted:#5d5c57;--accent:#2f6b4f;--line:#e4e1d8;--warn:#8a5a00;--bad:#9b2c2c;--card:#ffffff;--col:#f2f0ea;--note:#fff6df}}
@media (prefers-color-scheme:dark){{:root{{--bg:#141513;--fg:#ecebe6;--muted:#a8a69e;--accent:#7fc3a0;--line:#2c2d29;--warn:#e0b25a;--bad:#f08a8a;--card:#1b1c1a;--col:#20211e;--note:#2a2516}}}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:17px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}}
main{{max-width:60rem;margin:0 auto;padding:2rem 1rem 3rem}}
.skip{{position:absolute;left:-999px}}.skip:focus{{left:1rem;top:1rem}}
.mark{{font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:600;margin:0}}
h1{{font-size:2rem;line-height:1.2;margin:.3rem 0 .6rem}}
h2{{font-size:1.35rem;margin:0 0 .8rem;padding-bottom:.3rem;border-bottom:2px solid var(--accent)}}
h3{{font-size:1.1rem;margin:1.4rem 0 .5rem}}
h4{{font-size:.95rem;margin:0 0 .6rem}}
section.slide{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:1.4rem 1.5rem;margin:1.4rem 0;overflow-wrap:anywhere}}
.note{{background:var(--note);border:1px solid var(--warn);border-radius:10px;padding:1rem 1.3rem;margin:1.2rem 0}}
.note p{{margin:.4rem 0}}
.muted{{color:var(--muted)}}
.big{{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.8rem;margin:1rem 0}}
.big div{{border:1px solid var(--line);border-radius:8px;padding:.7rem .8rem}}
.big b{{display:block;font-size:2rem;line-height:1.1;color:var(--accent)}}
.big .w b{{color:var(--warn)}}.big .r b{{color:var(--bad)}}
table{{border-collapse:collapse;width:100%;font-size:.92rem}}
th,td{{text-align:left;vertical-align:top;padding:.4rem .5rem;border-bottom:1px solid var(--line)}}
th{{font-weight:600}}
.scroll{{overflow-x:auto}}
code{{font-size:.88em;background:var(--col);padding:.05rem .3rem;border-radius:4px}}
a{{color:var(--accent)}}
nav.toc ol{{columns:2;column-gap:2rem}}
@media (max-width:40rem){{nav.toc ol{{columns:1}}}}
.board{{display:grid;grid-template-columns:repeat(5,minmax(13rem,1fr));gap:.7rem;overflow-x:auto;padding-bottom:.5rem}}
.col{{background:var(--col);border:1px solid var(--line);border-radius:8px;padding:.6rem}}
.col .n{{color:var(--muted);font-weight:400}}
ul.cards{{list-style:none;margin:0;padding:0}}
li.card{{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:.5rem .6rem;margin:0 0 .5rem;font-size:.85rem}}
li.card p{{margin:.15rem 0}}
li.empty{{color:var(--muted);font-size:.85rem}}
.ctitle{{font-weight:600}}
.cmeta{{color:var(--muted);font-size:.78rem}}
.iid{{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.85em;font-weight:600}}
.chip{{display:inline-block;font-size:.72rem;padding:0 .4rem;border-radius:999px;border:1px solid currentColor;white-space:nowrap}}
.t-brief{{color:#5a4a9b}}.t-feat{{color:var(--accent)}}.t-task{{color:#2b5f8a}}.t-req{{color:var(--bad)}}.t-debrief{{color:var(--warn)}}.t-bug{{color:var(--bad)}}.t-dec{{color:#5a4a9b}}.t-rel{{color:#2b5f8a}}
@media (prefers-color-scheme:dark){{.t-brief,.t-dec{{color:#b7a8f0}}.t-task,.t-rel{{color:#8cc0ea}}}}
.blk{{color:var(--warn);font-size:.8rem}}
ul.tree{{list-style:none;padding-left:1.1rem;border-left:1px dashed var(--line);margin:.3rem 0}}
section.slide>ul.tree{{border-left:none;padding-left:0}}
ul.tree li{{margin:.3rem 0}}
.planhead{{margin-top:2.2rem;border:none}}
footer{{max-width:60rem;margin:0 auto;padding:0 1rem 2rem;color:var(--muted);font-size:.85rem}}
@media print{{:root{{--bg:#fff;--fg:#111;--muted:#444;--card:#fff;--line:#ccc;--col:#f4f4f4;--note:#fff}} body{{font-size:11pt}} main{{padding:0;max-width:none}} .skip{{display:none}} .board{{grid-template-columns:repeat(5,1fr);overflow:visible}}}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<main id="main">
<p class="mark">Account C · Send · T-060 · a proposal, nothing set up yet</p>
<h1>GitHub Issues for the Send work</h1>
<p class="muted">{html.escape(h1)}. Written by cl-3.send.conductor and cl-3.send.pm, 20 Dec 2026, from Dinis's article <a href="https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html">GitHub Issues as our coordination layer</a> (No. 718). Presented here by cl-3.maestro.</p>
{note}
<nav class="toc" aria-label="On this page"><ol>
<li><a href="#mock">The mock-up: the hub project for Send</a></li>
<li><a href="#plan">The plan, as written</a></li>
</ol></nav>

<section class="slide" aria-labelledby="mock">
<h2 id="mock">The mock-up: the hub project for Send</h2>
<p>What the Send view of the hub project would look like on day one, built from the {len(I)} draft issues in cl-3.send.pm's draft.json. Nothing here is filed on GitHub yet; ids such as SEND-P08 are draft ids, and GitHub would give each issue a number.</p>
{big}
<h3>Board view (status)</h3>
<p class="muted">Status is worked out for the mock-up: a request to Dinis waits on him, an issue with a blocking issue is blocked, the rest are to do. Workstreams sit in the roadmap below, not on the board.</p>
{''.join(board)}
<h3>Roadmap view (workstreams)</h3>
{''.join(roadmap)}
<h3>Tree view (sub-issues)</h3>
{tree("")}
</section>

<h2 id="plan" class="planhead">The plan, as written</h2>
{body_plan}
</main>
<footer><p>cl-3.maestro@dinis gen 13. Sources: Site__Agent__Conductor dev {html.escape(plan_commit)}, site/factory/dinis-cruz/cl-3/send/github-issues-plan.md; Site__Agent__Programme-Manager dev {html.escape(pm_commit)}, site/factory/dinis-cruz/cl-3/send-pm/issues/draft.json. Brief: Site__Agent__Maestro, site/factory/dinis-cruz/account-c/briefs/2026-12-20__github-issues-for-send.md.</p></footer>
</body>
</html>
"""
assert "\u2014" not in page, "em dash"
open(out, "w", encoding="utf-8").write(page)
print("wrote", out, len(page))
