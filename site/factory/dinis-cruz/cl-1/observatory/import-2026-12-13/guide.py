from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from pathlib import Path
p=Path(__file__).parent
pdf=canvas.Canvas(str(p/'Observatory-Guide.pdf'),pagesize=(900,700))
pdf.setTitle('Agent Observatory | 13 December 2026')
def box(x,y,w,h,c):
 pdf.setFillColor(HexColor(c));pdf.roundRect(x,700-y-h,w,h,9,fill=1,stroke=0)
def txt(x,y,s,z=14,c='#e9f3ff',b=False):
 pdf.setFillColor(HexColor(c));pdf.setFont('Helvetica-Bold' if b else 'Helvetica',z);pdf.drawString(x,700-y,s)
def para(x,y,w,s):
 for l in simpleSplit(s,'Helvetica',15,w):
  txt(x,y,l,15,'#bacbe6');y+=21
def begin(i,title):
 box(-15,-15,940,740,'#080e1d');txt(40,36,'SOVEREIGNWEBSITE    /    WORKSHOP      +      PRIVATE REVIEW',11,'#84e8dc',True);txt(727,36,'13 DEC 2026      /      0'+str(i),11,'#84e8dc');txt(40,88,title,31,b=True)
for i,(s,title,body) in enumerate([
 ('Galaxy','The Agent Observatory','946 identity labels, 981 session aliases and 11,713 dated records. Tap a cluster to explore an account. Each star is a label. Hollow stars lack dated evidence in the selected window.'),
 ('control','Mission Control','Choose a metric or event type and open the evidence. The sample includes 9,331 commits, 365 decision records and reports, and 340 workflow runs. A recorder may differ from the person who authorised a decision.'),
 ('organisation','The Organisation','Select Workshop under By cell. Eight members appear in its charter. Search for workshop to discover additional contributors. Project credits and public key registration alone do not imply permanent membership.'),
 ('timeline','The Timeline','Scrub across 23 November to see the AWS replay or 3 and 4 December for Estate reporting. The curve counts first appearances in the sample. Changes in reporting coverage affect the shape of the curve.'),
 ('network','The Network','Select a repository to see shared work. Similar changes suggest potential collaboration. Choose Cells for membership or Exchanges to examine documented paths.'),
 ('routes','Replay a handover','Records 131 and 132 show work moving from the services pipeline to the Workshop delivery manager and back on 7 December. The globe plays one beat per record and excludes 63 same-label paths.'),
],1):
 begin(i,title);pdf.drawImage(str(p/'previews'/(s+'.jpg')),40,119,664,467);txt(728,156,'VIEW',11,'#84e8dc',True);txt(728,183,'0'+str(i),22,b=True);para(728,228,133,'Offline edition. Open the HTML in a browser to interact. The video provides a quick preview.');para(40,616,808,body);pdf.showPage()
begin(7,'Architecture and coverage')
for y,t,s in [(121,'01   Read-only collection','GitHub commits, workflows, pull requests, issues, agent records, cell manifests and archived feeds'),(219,'02   Identity and evidence','Keep aliases separate, map account prefixes, replace raw sessions with short digests and retain source URLs'),(317,'03   Private snapshot','Inventory, UTC events, directed relationships and repository coverage in a single JSON document'),(415,'04   Portable application','Shared selection and replay clock feed five views, a globe and five themes using WebGL, Canvas and SVG')]:
 box(40,y,820,77,'#162540');txt(59,y+27,t,17,'#85ebd6',True);txt(59,y+54,s,14)
 if y<400:txt(73,y+93,'v',13,'#85ebd6')
para(40,535,805,'The 13 December cutoff is 18:20 UTC. Reads were staggered. Of 277 sampled repositories, 63 reached the commit limit. The 46 cell manifests record declarations. Older Maestro, Estate, WebGL and AWS imports retain their own dates. Multiple records can describe one action.')
para(40,624,805,'470 account assignments come from a registry or the brief, 427 are inferred and 49 are unknown. 163 labels have no dated record. No absence establishes inactivity. The 12 December signature checks have not been repeated on this refreshed sample.')
pdf.showPage()
begin(8,'Proposed Factory integration')
for y,title,s in [(138,'01    Workshop and Claude','Pair cg-1.workshop.conductor with cl-4.workshop.delivery-manager. Agree a redacted F-0014 example and distinguish standing members from project assignments. Use signed, reviewed dev changes only after authorisation.'),(262,'02    Estate and Maestro','Record stable source IDs, agent and target, source and observation times, visibility, key validity and collection gaps. Add explicit task acceptance, handover acknowledgement and decision authority. Store daily membership snapshots.'),(386,'03    WebGL and Visualisation','Compare the compact shader with Gravity on a physical iPad. Add deterministic frame tests and a separate public export. Remove operational labels, links and session codes before rendering any external version.'),(510,'04    Production team','The Workshop conductor integrated six specialists. Registry resolved identities. Estate and Visualisation reconstructed data. Timeline and Network rebuilt interactive views. Render restored the WebKit screenshot and video harness.')]:
 txt(40,y,title,18,'#85ebd6',True);para(40,y+28,810,s)
txt(40,656,'Private recovery edition. No external deployment or shared repository changes.',13,'#84e8dc')
pdf.save()
