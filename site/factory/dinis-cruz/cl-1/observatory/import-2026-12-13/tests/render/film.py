"""Record a 15-second UI fly-through. Requires the self-contained HTML build."""
import sim
from ctypes import *
from pathlib import Path
import subprocess,sys,time,os
from argparse import ArgumentParser
args=ArgumentParser()
args.add_argument('html',type=Path)
args.add_argument('output',type=Path)
args.add_argument('--width',type=int,default=1366)
args.add_argument('--height',type=int,default=1024)
args.add_argument('--fps',type=int,default=20,choices=range(20,26))
args.add_argument('--tour',type=Path,default=Path(__file__).with_name('tour.js'))
opt=args.parse_args()
W,H,FPS=opt.width,opt.height,opt.fps
assert W%2==0 and H%2==0
assert opt.output.suffix.lower()=='.mp4'
assert not opt.output.exists(), 'Choose a new MP4 filename'
nframes=15*FPS
html=opt.html.read_text()
assert '</body>' in html
html=html.replace('</body>','<script>'+opt.tour.read_text()+'</script></body>')
opt.output.parent.mkdir(parents=True,exist_ok=True)
temporary=opt.output.with_suffix('.draft.mp4')
p=c_void_p
g=CDLL('libgtk-3.so.0')
w=CDLL('libwebkit2gtk-4.1.so.0')
ca=CDLL('libcairo.so.2')
def func(x,f,t,*args):
 fn=getattr(x,f);fn.restype=t;fn.argtypes=args;return fn
func(g,'gtk_init',None,p,p)(None,None)
win=func(g,'gtk_window_new',p,c_int)(0)
view=func(w,'webkit_web_view_new',p)()
func(g,'gtk_window_set_decorated',None,p,c_int)(win,0)
func(g,'gtk_window_set_default_size',None,p,c_int,c_int)(win,W,H)
func(g,'gtk_container_add',None,p,p)(win,view)
func(g,'gtk_widget_show_all',None,p)(win)
load=func(w,'webkit_web_view_load_html',None,p,c_char_p,c_char_p)
title=func(w,'webkit_web_view_get_title',c_char_p,p)
evaluate=func(w,'webkit_web_view_evaluate_javascript',None,p,c_char_p,c_long,p,p,p,p,p)
take=func(w,'webkit_web_view_get_snapshot',None,p,c_int,c_int,p,p,p)
finish=func(w,'webkit_web_view_get_snapshot_finish',p,p,p,p)
flush=func(ca,'cairo_surface_flush',None,p)
release=func(ca,'cairo_surface_destroy',None,p)
width=func(ca,'cairo_image_surface_get_width',c_int,p)
height=func(ca,'cairo_image_surface_get_height',c_int,p)
stride=func(ca,'cairo_image_surface_get_stride',c_int,p)
pixels=func(ca,'cairo_image_surface_get_data',p,p)
encoder=subprocess.Popen(['ffmpeg','-loglevel','error','-n','-f','rawvideo','-pix_fmt','bgra',
  '-s',f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-an','-c:v','libx264','-threads','4',
  '-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',str(temporary)],stdin=subprocess.PIPE)
idx=-1;pending=False;start=last=time.monotonic()
def advance():
 global idx,last,pending
 idx+=1;last=time.monotonic();pending=False
 if idx>=nframes:
  g.gtk_main_quit()
  return
 if idx%FPS==0:print(f'Frame {idx}/{nframes} after {last-start:.1f}s',flush=True)
 evaluate(view,f'window.__tourFrame({idx},{FPS}); undefined'.encode(),-1,None,None,None,None,None)
@CFUNCTYPE(None,p,p,p)
def done(view,res,_):
 surf=finish(view,res,None)
 try:
  assert surf, 'Empty surface'
  flush(surf)
  assert (width(surf),height(surf),stride(surf))==(W,H,W*4),'Unexpected size or format'
  encoder.stdin.write(string_at(pixels(surf),W*H*4))
  advance()
 except Exception as e:
  print('Capture failed',e,file=sys.stderr);g.gtk_main_quit()
 finally:
  if surf:release(surf)
@CFUNCTYPE(c_int,p)
def tick(_):
 global pending
 marker=(title(view) or b'').decode(errors='replace')
 if marker.startswith('RENDER_ERROR') or time.monotonic()-last>20:
  print('Frame stalled',idx,marker,file=sys.stderr);g.gtk_main_quit();return 0
 if idx==-1 and marker=='FILM_READY':advance()
 elif idx>=0 and not pending and marker==f'FRAME {idx}':
  pending=True;take(view,0,0,None,done,None)
 return 1
load(view,html.encode(),None)
func(g,'g_timeout_add',None,c_int,p,p)(6,tick,None)
g.gtk_main()
encoder.stdin.close()
status=encoder.wait()
if status or idx!=nframes:raise SystemExit(f'Incomplete render at {idx}/{nframes}. Check {temporary}.')
temporary.rename(opt.output)
print('Saved',opt.output,flush=True)
