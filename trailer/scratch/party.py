import cairo as C,sys,random,subprocess
from math import *
K='291b48';W='ffffff';Y='ffdf49';P='ff4077';A='55f8fc'
def rgb(h):return tuple(bytes.fromhex(h)[i]/255 for i in range(3))
def col(h,a=1):c.set_source_rgba(*rgb(h),a)
def begin(x=0,y=0,s=1,r=0,v=None):
 c.save();c.translate(x,y);c.rotate(r);c.scale(s,s if v==None else v)
def end():c.restore()
def paint(h,w=0,b=K,a=1):
 if h:col(h,a);c.fill_preserve()
 if w:col(b,a);c.set_line_width(w);c.stroke()
 c.new_path()
def oval(x,y,u,v,h,w=0,b=K,a=1):
 if min(u,v)<=0:return
 begin(x,y,u,0,v);c.arc(0,0,1,0,tau);end();paint(h,w,b,a)
def path(p,h=None,w=0,b=K,a=1):
 c.move_to(*p[:2])
 for q in p[2:]:
  if len(q)==2:c.line_to(*q)
  else:c.curve_to(*q)
 if h:c.close_path()
 paint(h,w,b,a)
def line(x,y,X,Z,w,h,a=1):path([x,y,(X,Z)],None,w,h,a)
def box(x,y,u,v,h,a=1):c.rectangle(x,y,u,v);paint(h,a=a)
def star(x,y,r,h,n=4,m=.32,t=0,w=0):
 pts=[(x+r*cos(t+i*pi/n)*(m if i%2 else 1),y+r*sin(t+i*pi/n)*(m if i%2 else 1)) for i in range(n*2)]
 path([*pts[0],*pts[1:]],h,w)
def cl(x):return min(1,max(0,x))
def e(x):return cl(x)**2*(3-2*cl(x))
def label(txt,x,y,size,h=W,w=6,rot=0):
 begin(x,y,1,rot);c.transform(C.Matrix(1,0,-.17,1,0,0));c.select_font_face('DejaVu Sans',0,1);c.set_font_size(size)
 a,b,u,v,*_=c.text_extents(txt)
 for off,ink,d in [(w*.85,K,w*2),(0,K,w*2),(0,h,0)]:
  c.move_to(-a-u/2,-b-v/2+off);c.text_path(txt);paint(ink,d)
 end()
def banana(s=1):
 begin(0,0,s)
 path([-117,24,(-45,40,9,10,19,-84),(46,-83),(96,26,8,105,-112,47)],Y,7)
 path([-99,41,(-4,69,46,-7,42,-61),(65,16,2,99,-99,41)],'ffa02a')
 path([-65,37,(-15,33,22,-9,26,-42)],None,7,'fffab0')
 line(31,-82,35,-97,20,K);line(-115,33,-119,31,16,K);end()
def egg(x,y,s,r):
 begin(x,y,s,r)
 path([-74,0,(-87,-49,-38,-34,-16,-57),(15,-85,38,-27,62,-18),(102,2,59,46,19,41),(-17,42,-60,73,-74,0)],'fffced',5)
 oval(0,-4,36,32,'ff9620',4,'ed7419');oval(-3,-10,31,24,Y);oval(-13,-20,10,5,W);end()
def actor(i,x,y,s,r=0,f=1,p=0,hurt=False,m=0):
 a=sin(2*pi*T+i*.31);begin(x,y,s*f,r,s)
 if i in (0,1,3,4):
  for d in (-1,1):
   X=d*(49+16*p);Z=97-45*max(0,d*a)
   line(d*35,39,X,Z,23,K);oval(X,Z,29,18,[Y,'ffcc91',A,'68db87','637191'][i],6);oval(X-6,Z-6,10,4,W)
 if i==0:
  begin(-12,-7,1.17);banana();end();fx,fy=17,4;oval(14,7,49,39,Y)
 if i==1:
  path([-104,43,(-80,-78),(-76,-119,71,-119,79,-78),(105,43),(119,106,-117,107,-104,43)],'eb9965',7)
  path([-92,29,(-68,-81),(64,-84),(96,26),(98,73,-90,83,-92,29)],'ffdfaa')
  path([-82,-57,(-88,-126,88,-126,81,-55),(67,-39,65,-68,58,-35),(49,-15,38,-25,38,-47),(9,-48,-22,-61,-55,-44),(-65,-23,-73,-30,-82,-57)],'ae4b39',5)
  oval(-6,-81,59,13,'ee7840');oval(-29,-85,22,5,'ffd59a')
  for d in (-1,1):path([0,61,(d*56,36),(d*56,87)],P,6)
  oval(0,62,18,17,'ee2952',5);fx,fy=9,-4
 if i==2:
  begin(-99,49,1,a*.32-.4);oval(-37,0,63,34,'529cd6',7);end()
  oval(-17,36,101,70,'4b94cf',7);oval(5,45,75,56,'b1edff')
  oval(8,-25,107,86,'72b9e5',7);oval(-15,-79,44,13,'b1edff')
  for d in (-1,1):
   begin(d*78,31,1,d*(1.1+p+a*1.1));oval(0,25,24,54,'549ed9',6);end()
  fx,fy=20,-30;oval(31,4,65,41,'c0e8fa',4);oval(28,-6,5,4,K);oval(47,-6,5,4,K)
 if i==3:
  path([-18,85,(-121,101,-128,24,-155,-12),(-97,36,-63,2,-28,6)],'42bc78',7)
  oval(0,46,70,53,'4aa961',7);oval(10,55,48,38,'daff91')
  for z in range(5):
   begin(7,-32,1,-1.7+.55*z);path([-32,-63,(0,-139+abs(2-z)*10),(35,-62)],'ff762c',6);end()
  oval(5,-35,99,84,'5bce74',7);oval(11,-27,86,69,'ffc792',5);oval(3,-83,41,7,'ffdda9');fx,fy=18,-31
 if i==4:
  line(8,38,25,127,40,K);line(9,53,24,126,26,'495377');oval(24,125,7,7,K)
  for rad,h in [(107,K),(100,'7589a9'),(94,'343450')]:oval(0,-12,rad,rad,h)
  egg(0,-10,1.25,-.2);fx,fy=7,-4
 if i==5:
  for w,h in [(14,K),(0,'69789b')]:
   for X,Z,R in [(-83,12,53),(79,12,58),(-43,-32,56),(26,-37,69),(0,18,64)]:oval(X,Z,R,R,h,w)
  for X,Z,R in [(-82,0,46),(72,-3,52),(-43,-40,48),(26,-47,56),(0,3,59)]:oval(X,Z,R,R,'a5b8d9')
  path([-19,-72,(7,-110,54,-95,62,-70)],None,10,'dcfaff')
  star(-88,-39,22,Y,4,.45,.2,4);fx,fy=14,1
 begin(fx,fy,.64 if i==0 else .87)
 for d in (-1,1):
  X=d*44;oval(X*1.25,22,17,9,'ff8096',a=.85)
  for j in range(3):line(X*1.25+j*7-7,25,X*1.25+j*7-4,19,2,W)
  if hurt:path([X-13*d,-15,(X+9*d,0),(X-13*d,13)],None,8,K)
  else:
   oval(X,0,17,25,K);oval(X,9,12,11,'7248aa');oval(X-5,-10,7,8,W);oval(X+6,10,4,4,W)
   if p>.1:line(X-d*17,-22,X+d*16,-25-12*p,7,K)
 if m or hurt:
  z=15 if i==2 else 20;u=17+m*43;v=12+m*43
  oval(6,z,u,v,'571f43',5);oval(6,z+v*.48,u*.66,v*.38,'ff6c89')
 else:path([-14,15,(-7,28,8,28,17,14)],None,5,K)
 if i==3:
  for d in (-1,1):path([d*13,18,(d*22,14),(d*17,29)],W,2)
 end()
 if i in (0,1,3,4):
  for d in (-1,1):
   X=d*(95 if i!=0 else 69)+p*27*d;Z=14+d*a*65-p*25
   line(d*52,37,X,Z,22,K);oval(X,Z,24,23,[Y,'ffce92',A,'6add87','7c8bac'][i],6)
   if i==1:
    begin(X,Z,1,-d*.38+a*.7)
    line(0,0,51,0,49,K);line(0,0,48,0,36,'5c6181');oval(50,0,14,24,A if p<.45 else Y,6);oval(54,0,6,14,W);end()
 end()
def rect(x,y,w,h,b,d=5):
 c.rectangle(x,y,w,h);paint(b,d)
def shark(x,y,s,r,a):
 begin(x,y,s,r)
 B='65b8fa';N='3764a2'
 path([-40,48,(-121,82),(-169,23),(-161,84),(-181,123),(-110,98),(-32,91)],B,6)
 for d in (-1,1):
  z=137-35*max(d*a,0)
  line(d*31,65,d*46,z,39,K);line(d*31,65,d*46,z,27,B);oval(d*50,z,29,17,N,6)
 oval(0,51,70,64,N,7);oval(0,39,68,58,B,6);oval(0,51,48,44,'d5faff')
 for d in (-1,1):
  z=21+d*a*46
  line(d*45,39,d*108,z,40,K);line(d*45,39,d*108,z,28,B)
  begin(122*d,z,1,a*.22)
  if d==1:
   rect(-21,0,42,26,'ad2848');rect(-50,16,104,75,'ed3759',7);rect(-48,19,100,27,'ff5d63',4);rect(-8,37,18,16,Y,3);line(-38,25,11,25,4,'ffb6ac')
  else:
   rect(-48,-34,96,39,N);rect(-73,-9,146,84,'4d4376',7)
   for j in [-1,1]:
    oval(j*40,37,27,27,K,3,A);oval(j*40,37,14+4*a,14+4*a,P);oval(j*40,37,8,8,Y)
   for j in range(3):box(-12,23+10*j,24,5,[A,Y,P][j])
  end()
 oval(0,-39,110,87,B,7);oval(0,-5,89,49,'dbf7ff')
 for d in [-1,1]:
  oval(d*51,-53,18,24,K);oval(d*51,-44,12,10,N);oval(d*51-4,-61,7,8,W);oval(d*51+5,-46,4,4,W)
  oval(d*80,-26,14,7,'ff88a8')
 path([-54,-19,(-22,-7,22,-7,54,-19),(31,39,-29,39,-54,-19)],K,4)
 oval(0,13,22,6,P)
 for j in range(-2,3):
  u=j*18;v=-11-abs(j)*2;path([u-8,v,(u,v+14),(u+8,v)],W)
 begin(-7,-110,1,-.12)
 oval(0,-2,73,43,'ffab35',6);oval(-28,-28,17,7,Y);oval(17,18,90,13,'ff833b',5);label('67',7,-10,34,W,3)
 end();end()
def snake(x,y,d,b):
 begin(x,y,d*.77,0,.77)
 for w,h in [(32,K),(22,'48e69d')]:path([0,0,(87,0,-38,-36,b,-71)],None,w,h)
 oval(b+9,-76,29,21,'63f6ac',5);oval(b+16,-80,6,9,K);oval(b+14,-83,2,3,W)
 line(b+35,-71,b+51,-69,5,P);end()
def party(t):
 u=t-2;a=sin(t*tau);beat=(1-cos(t*tau*2))/2
 g=C.LinearGradient(0,0,0,720)
 for z,h in [(0,'23124c'),(.57,'a13ec9'),(1,'211551')]:g.add_color_stop_rgb(z,*rgb(h))
 c.set_source(g);c.paint()
 for j in range(8):
  x=j*194;v=x+350*sin(2*t+j)
  path([x,0,(v-113,530),(v+113,530)],[A,P,Y][j%3],a=.17)
 for j in range(43):
  x=j*31;h=45+95*(.5+.5*sin(j*6.7+7*t))*(.5+beat*.5)
  box(x,404-h,21,h,A if j%2 else P,.45)
 box(0,400,1280,320,'372269')
 for j in range(-14,15):line(640+j*63,400,640+j*168,720,3,'966aff')
 for z in [401,422,451,495,559,650]:line(0,z,1280,z,3,'c781ff')
 for j in range(53):
  x=(j*337+36*t)%1300;y=(j*147+t*85)%730
  star(x,y,5+5*abs(sin(t*4+j)),[W,Y,A,P][j%4],4,.31,t+j)
 zoom=1-e((t-1.42)/.6)
 for j in range(6):
  d=1 if j<3 else -1;k=j%3
  phase=tau*u+.32*k+max(0,min(1,u-2))*pi*(j//3)
  sw=sin(phase);hop=abs(sw)**2
  x=[170,393,249][k]+25*sw-620*zoom
  if d<0:x=1280-x
  y=[314,299,548][k];scale=[.79,.72,.95][k]
  oval(x,y+94,115,19,K,a=.67)
  snake(x+[-83,97,135][k]*d,y+103,d,24*sin(phase*2))
  begin(x,y-42*hop-46*e((u-5.8)/.3)*beat,1+.06*cos(phase*2),0,1-.08*cos(phase*2))
  actor(j,0,0,scale,.32*sw*d,d,.56+.42*sw,False,.14 if beat>.6 else 0);end()
 x=640+32*a-170*zoom;y=434-59*beat-37*zoom+630*(1-e(t/.47))
 oval(x,608,183,25,K,a=.6)
 for j in range(3):oval(x,607,174+37*j+15*beat,28+j*10,None,3,A,.65)
 shark(x,y,1.14+.59*zoom,.145*a,a)
 if t<1.96:
  label('67',935,241+450*(1-e(t/.52)),196,Y,16,-.12)
  label('SUPER STELLA',963,403,47,W,7,-.06)
  v=e((t-.85)/.88);xx=940-408*v;yy=553-257*v
  star(xx,yy,90+22*beat,Y,5,.55,t*4,7);star(xx,yy,49,W,5,.55,t*4)
 if t>1.68:
  for j in range(22):
   v=e((t-1.68)/.65);b=j*tau/22
   star(525+740*v*cos(b),290+512*v*sin(b),46*(1-v),Y,5,.55,t*4)
 if t>=1.96:
  label('SNAKE DANCE' if t<8.95 else 'SMASH CREBLE',640,83,77+5*beat,Y,10,.025*a)
  for d in [-1,1]:
   label('♫',640+d*390,87+20*a*d,76,A,6,.22*d)
  for j in range(12):
   v=(t*.63+j*.27)%1
   label('♪',640+(-1)**j*(146+95*v),523-340*v,28+14*sin(pi*v),[Y,A,P][j%3],3,.23*sin(t+j))
 box(0,0,1280,720,K,e((t-9.69)/.31))
test=len(sys.argv)>1
surf=C.ImageSurface(C.FORMAT_RGB24,1280,720)
if not test:proc=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgra -s 1280x720 -r 30 -i - -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p scratch/end.mp4'.split(),stdin=subprocess.PIPE)
for k in (map(int,sys.argv[1:]) if test else range(300)):
 T=k/30;c=C.Context(surf);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_cap(C.LINE_CAP_ROUND);party(T);surf.flush()
 if test:surf.write_to_png('/tmp/d%03d.png'%k)
 else:proc.stdin.write(surf.get_data())
if not test:proc.stdin.close();sys.exit(proc.wait())
