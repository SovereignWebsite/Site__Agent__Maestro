"""Mock Wayland output for the local HTML render fixture. No network."""
import struct as s,os,socket,threading,time
def enc(d):
 if type(d)==str:
  b=d.encode()+b'\0'
  return s.pack('I',len(b))+b+b'\0'*(-len(b)%4)
 if type(d)==bytes:return s.pack('I',len(d))+d
 return s.pack('I',d)
def run(c):
 def msg(i,k,*a):
  buf=b''.join(map(enc,a))
  c.sendall(s.pack('IHH',i,k,len(buf)+8)+buf)
 table={1:'wl_display'}
 def add(i,t): table[i]=t
 def done(i):
  msg(i,0,int(time.monotonic()*1000)%4294967296)
  msg(1,1,i)
  table.pop(i,None)
 serial=10
 frames=[]
 pending=[]
 while True:
  h=c.recv(8,socket.MSG_WAITALL)
  if not h:return
  i,k,w=s.unpack('IHH',h)
  data=c.recv(w-8,socket.MSG_WAITALL) if w>8 else b''
  a=s.unpack('I'*(len(data)//4),data)
  t=table.get(i,'?')
  if t=='wl_display':
   if k==0:done(a[0])
   else:
    add(a[0],'wl_registry')
    for n,(name,ver) in enumerate([('wl_compositor',4),('wl_shm',1),('wl_output',2),('xdg_wm_base',1),('wl_seat',5),('wl_subcompositor',1)]):
     msg(a[0],0,n+1,name,ver)
  elif t=='wl_registry':
   name=data[8:8+a[1]-1].decode();o=a[-1];add(o,name)
   if name=='wl_shm':
    msg(o,0,0);msg(o,0,1)
   if name=='wl_output':
    msg(o,0,0,0,550,309,0,'Mock','Preview',0)
    msg(o,1,3,2048,1536,60000)
    msg(o,3,1);msg(o,2)
   if name=='wl_seat':
    msg(o,0,0);msg(o,1,'render')
  elif t=='wl_shm':add(a[0],'wl_shm_pool')
  elif t=='wl_shm_pool' and k==0:add(a[0],'wl_buffer')
  elif t=='wl_compositor':add(a[0],['wl_surface','wl_region'][k])
  elif t=='wl_surface':
   if k==3:frames.append(a[0])
   if k==1 and a[0]!=0:msg(a[0],0)
   if k==6:
    if frames:time.sleep(0.012)
    for f in frames:done(f)
    frames.clear()
    for x,top in pending:
     msg(top,0,0,0,b'');msg(x,0,serial);serial+=1
    pending.clear()
  elif t=='xdg_wm_base' and k==2:add(a[0],'xdg_surface')
  elif t=='xdg_surface' and k==1:
   add(a[0],'xdg_toplevel');pending.append((i,a[0]))
c,remote=socket.socketpair()
os.environ['WAYLAND_SOCKET']=str(remote.detach())
threading.Thread(target=run,args=(c,),daemon=True).start()
