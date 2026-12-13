"""Offline local WebKitGTK screenshot for the Observatory test fixture."""
import sim
from ctypes import *
import os,sys
from pathlib import Path
p=c_void_p
g=CDLL('libgtk-3.so.0')
w=CDLL('libwebkit2gtk-4.1.so.0')
ca=CDLL('libcairo.so.2')
def func(x,f,t,*args):
 fn=getattr(x,f);fn.restype=t;fn.argtypes=args;return fn
func(g,'gtk_init',None,p,p)(None,None)
win=func(g,'gtk_window_new',p,c_int)(0)
view=func(w,'webkit_web_view_new',p)()
width,height=map(int,sys.argv[3:5])
func(g,'gtk_window_set_decorated',None,p,c_int)(win,0)
func(g,'gtk_window_set_default_size',None,p,c_int,c_int)(win,width,height)
func(g,'gtk_container_add',None,p,p)(win,view)
func(g,'gtk_widget_show_all',None,p)(win)
html=Path(sys.argv[1]).read_text()
inject='window.onerror = (message,source,line,col)=>{document.title="ERROR "+line+":"+col+" "+message};'
pos=html.index('<head>')+6 if '<head>' in html else 0
html=html[:pos]+'<script>'+inject+'</script>'+html[pos:]
if len(sys.argv)>6: html=html.replace('</body>','<script>'+Path(sys.argv[6]).read_text()+'</script></body>')
func(w,'webkit_web_view_load_html',None,p,c_char_p,c_char_p)(view,html.encode(),None)
@CFUNCTYPE(None,p,p,p)
def done(view,res,_):
 surf=func(w,'webkit_web_view_get_snapshot_finish',p,p,p,p)(view,res,None)
 if surf:
  code=func(ca,'cairo_surface_write_to_png',c_int,p,c_char_p)(surf,sys.argv[2].encode())
  print('wrote',sys.argv[2],code)
 else:print('No surface.')
 g.gtk_main_quit()
@CFUNCTYPE(c_int,p)
def show(_):
 print('title',func(w,'webkit_web_view_get_title',c_char_p,p)(view))
 func(w,'webkit_web_view_get_snapshot',None,p,c_int,c_int,p,p,p)(view,0,0,None,done,None)
 return 0
func(g,'g_timeout_add',None,c_int,p,p)(int(sys.argv[5]),show,None)
g.gtk_main()
