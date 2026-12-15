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
 a=sin(T*10+i);begin(x,y,s*f,r,s)
 if i in (0,1,3,4):
  for d in (-1,1):
   X=d*(49+16*p);Z=99+d*a*10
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
   begin(d*78,31,1,d*(.7+p+a*.3));oval(0,25,24,54,'549ed9',6);end()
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
   X=d*(95 if i!=0 else 69)+p*27*d;Z=38+a*10-p*31
   line(d*52,37,X,Z,22,K);oval(X,Z,24,23,[Y,'ffce92',A,'6add87','7c8bac'][i],6)
   if i==1:
    begin(X,Z,1,-.5*(1-p)*d)
    line(0,0,51,0,49,K);line(0,0,48,0,36,'5c6181');oval(50,0,14,24,A if p<.45 else Y,6);oval(54,0,6,14,W);end()
 end()
names=['BEINA','BUDINO','PAPÀ','DRAGON BOY','RAMEN','NUVOL']
moves=['Banana Barrage','20K Blaster','Gulp','Flame Breath','Ramen Amen A','Lightning Storm']
pal=['ff578f','804bea','13bddb','ec3d65','fb703d','4943cb']
def bg(i):
 g=C.LinearGradient(0,0,0,720)
 for z,h in [(0,pal[i]),(.76,['ffdda4','f495ff','baffef','ffba64','ffe296','bb86ff'][i]),(1,W)]:g.add_color_stop_rgb(z,*rgb(h))
 c.set_source(g);c.paint()
 for j in range(35):
  begin(640,392,1,j*tau/35+T*.13);path([0,0,(950,-50),(950,38)],W,a=.11);end()
 for j in range(10):
  for k in range(41):oval(k*33+(j%2)*16,j*24,9-j*.88,9-j*.88,K,a=.12)
 for j in range(20):
  x=(j*337-32*T)%1520-120;y=360+sin(j*26)*108
  for d in (-1,0,1):oval(x+d*63,y+abs(d)*28,77,64,W,a=.35)
  star(x,(j*153+25*T)%560,13+7*sin(T*6+j),W)
 for j in range(13):
  x=j*118-65;height=62+55*sin(j*27)
  path([x-170,582,(x,443-height),(x+179,582)],pal[i],a=.5)
  path([x,443-height,(x+179,582),(x+43,582)],K,a=.16)
 box(0,540,1280,180,K);box(0,548,1280,68,'7160a1')
 for j in range(-10,11):line(640+j*102,548,640+j*157,616,4,K)
 for y in [553,578,611,634]:box(0,y,1280,4,A if y==634 else K)
 for j in range(12):
  x=j*130;path([x,659,(x+97,659),(x+78,689),(x-19,689)],'514781')
def burst(x,y,q,h):
 if not 0<=q<1:return
 for j in range(22):
  t=j*2.4;d=(70+j%5*60)*sqrt(q)
  star(x+d*cos(t),y+d*sin(t), (1-q)*(12+j%4*10),[h,W,Y][j%3],5,.49,t+q*3,2)
 oval(x,y,210*sqrt(q),210*sqrt(q),None,13*(1-q),W,1-q)
 star(x,y,235*(1-q)**4,W,12,.44,q)
def shot(i,t):
 bg(i);zoom=1-e((t-.43)/.53);hit=1.65 if i!=2 else 1.94
 H=t-hit;q=cl(H/.96);p=e((t-.25)/.54)*(1-e((t-2.24)/.45))
 x=301+sin(t*8)*13-45*p+78*e((t-1.09)/.18);y=450+sin(t*10)*10
 if i==0:y-=214*sin(pi*cl((t-.84)/1.62))
 if i==5:y-=130+71*p
 X=982+460*q;Z=457-237*sin(q*pi*.87)
 size=1
 if i==2:
  u=e((t-1.02)/.43);x+=173*u
  X=962-432*u+955*cl(H/.77);Z=450-156*sin(pi*u)-180*sin(pi*cl(H/.87));size=1-e((t-1.23)/.25)+e(H/.22)
 if i==5:
  X=934+40*sin(H*37)*cl(H*10)+520*e((H-.61)/.6);Z=455-100*abs(sin(cl(H/.9)*pi*3))-179*e((H-.62)/.54)
 shake=15*max(0,1-abs(H)*5)
 begin(640-170*zoom+shake*sin(97*t),360+shake*cos(76*t),1+zoom*1.28,-.09*zoom)
 c.translate(-640+(640-x)*zoom,-360+(360-y)*zoom)
 for xx in (x,X):oval(xx,572,135,19,K,a=.52)
 if size>.03:actor((i+1)%6,X,Z,.94*size,-q*5 if i!=5 else q*.42,-1,0,H>0 or i==2 and t>1.1)
 if i==2:
  for j in range(19):
   u=(j*.131+t*1.9)%1
   if 1<t<1.48 or 1.95<t<2.6:
    v=u if t<1.48 else 1-u
    line(x+70+v*620,y+v*(j-9)*24,x+100+v*655,y+v*(j-9)*25,5,W,.78)
 if i==5:
  for j in range(3):
   u=H-j*.31;xx=[902,997,946][j]
   if -.55<u<0:oval(xx,566,112,20,None,7,Y);box(xx-73,0,146,555,Y,.13)
   if 0<=u<.22:
    points=[xx,0]+[(xx+(-1)**k*(22+16*sin(T*84+k)),k*47) for k in range(1,13)]
    for w,h in [(72,'8250ff'),(48,Y),(21,W)]:path(points,None,w,h)
    burst(xx,485,u*2,Y)
 if i==3:x+=220*e((t-1.08)/.4)
 m=(e((t-.98)/.25)*(1-e((t-1.45)/.15))+e((t-1.8)/.16)*(1-e((t-2.12)/.22))) if i==2 else p*.53 if i==3 else 0
 swell=1+.38*e((t-1.32)/.19)*(1-e((t-1.89)/.15)) if i==2 else 1
 actor(i,x,y,(1.13+.035*sin(t*12))*swell,.06*sin(t*7)-.16*p+.22*e((t-1.09)/.16),1,p,False,m)
 if i==0:
  for j in range(12):
   u=(t-1.06-j//3*.23)/.61
   if 0<u<1.35:
    begin(x+80+615*u,y+164*u-(137+j%3*89)*sin(pi*u),.47,12*u+j);banana();end()
 if i==1:
  u=e((t-.8)/.43)*(1-e((t-1.33)/.22));xx=x+202+1320*max(t-1.3,0)**1.15
  if t>.8:
   rad=102*(u+e((t-1.31)/.22))
   for w,h in [(1.18,'ff7848'),(1,Y),(.74,'ffffae'),(.51,W)]:
    line(max(x+174,xx-401),y,xx,y,rad*2*w,h)
    star(xx,y,rad*w*1.55,h,10,.5,T*6)
 if i in (3,4) and 1.16<t<2.57:
  l=cl((t-1.16)/.59)*1080;xx=x+(36 if i==3 else 116);yy=y-18
  for k in reversed(range(56)):
   u=k/55;v=(.14+u)*min(1,l/420)*cl((2.57-t)*4);R=v*(112+31*sin(k*2-T*46))
   if i==3:
    for h,b in [('ed2f49',1.22),('ff7625',1),(Y,.69),('fffec5',.44)]:oval(xx+u*l,yy+sin(u*14-T*28)*v*40,R*b+5,R*b+4,h)
  if i==4:
   for j in range(9):
    pts=[(xx+l*k/60,yy+(j-4)*14+sin(k*.58-T*24+j)*28) for k in range(61)]
    for h,b in [('af4227',18),(Y,12),('fffcb0',4)]:path([*pts[0],*pts[1:]],None,b,h)
   for j in range(6):
    u=(t*1.33+j/6)%1;egg(xx+u*l,yy+96*sin(j*4+T*13),.55,u*9)
 if i!=5:burst(930 if i!=2 else 600,421,H*1.42,A if i==2 else Y)
 end()
 if t<.96:
  begin(935+480*(1-e(t/.21))+500*e((t-.71)/.25),344,1,-.075)
  label(names[i],0,0,min(94,675/len(names[i])),Y,10);end()
 if .78<t<2.95:
  begin(640,622+186*(1-e((t-.78)/.23))+190*e((t-2.67)/.28),1,-.035)
  path([-392,-40,(416,-40),(364,41),(-423,41)],K);label(moves[i],0,-6,57,W,5);star(-371,0,27,Y);star(363,0,27,Y);end()
 if 2.74<t:
  xx=1680*e((t-2.74)/.26)
  for off,h in [(0,K),(50,W),(110,pal[(i+1)%6])]:path([-430,0,(xx-off,0),(xx-off-310,720),(-430,720)],h)
def frame(T):
 if 2<=T<20:shot(int((T-2)//3),(T-2)%3);return
 bg(1 if T<2 else 0);box(0,0,1280,720,K,.23)
 if T<2:
  for j in range(6):
   begin(j*232-39,0,1);c.transform(C.Matrix(1,0,-.17,1,0,0));box(0,0,233,720,K);box(6,0,220,720,pal[j]);c.rectangle(6,0,220,720);c.clip();c.transform(C.Matrix(1,0,.17,1,0,0))
   actor(j,96 if j==0 else 52,320+(-1)**j*(30+800*(1-e((T-j*.1)/.4))),1.29,.1*(-1)**j);end()
  if T>.72:label('CHI LA SPUNTA?',640,557+300*(1-e((T-.72)/.25)),96,Y,11,-.06)
 else:
  u=T-20
  for j in range(6):
   x=[180,427,780,1100,221,1040][j];y=[231,147,157,233,485,479][j]
   actor(j,x,y+12*sin(T*6+j)+(-1 if j<4 else 1)*570*(1-e((u-j*.06)/.42)),1.18,.18*sin(j*4+T*3),1 if x<640 else -1)
  if u>.47:
   begin(640,377,max(.01,e((u-.47)/.37)+.15*sin(cl((u-.47)/.53)*pi)+.02*sin(T*5)),-.07)
   for txt,y,h in [('SMASH',-86,Y),('CREBLE',50,W)]:
    label(txt,0,y,174,W,21);label(txt,0,y-6,174,h,11)
   end()
  if u>1.35:label('44 LOTTATORI  •  FINO A 4 GIOCATORI',640,626+200*(1-e((u-1.35)/.31)),43,W,6)
  box(0,0,1280,720,K,e((u-3.66)/.34))
test=len(sys.argv)>1
surf=C.ImageSurface(C.FORMAT_RGB24,1280,720)
if not test:proc=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgra -s 1280x720 -r 30 -i - -i scratch/song.wav -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart shared/Smash-Creble.mp4'.split(),stdin=subprocess.PIPE)
for k in (map(int,sys.argv[1:]) if test else range(720)):
 T=k/30;c=C.Context(surf);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_cap(C.LINE_CAP_ROUND);frame(T);surf.flush()
 if test:surf.write_to_png('/tmp/shot%03d.png'%k)
 else:proc.stdin.write(surf.get_data())
if not test:proc.stdin.close();sys.exit(proc.wait())
