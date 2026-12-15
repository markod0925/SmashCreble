import cairo as C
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

# Static character art. The first seven portraits use the trailer drawings above.
import json
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
T=.25
D=(-1,1)
S='ffcd9e';B='588bff';G='87df79';O='ff9040';V='aa80ed';R='f03954';H='413158';F='fff5d8';L='ace6fa'
def o(x,y,w,h,fill,k=5):oval(x,y,w,h,fill,k)
def dot(x,y,r,h=W):o(x,y,r,r,h,0)
def poly(h,*p,k=5):path([*p[0],*p[1:]],h,k)
def tile(x,y,w,h,b,r=10,k=5):
 r=min(r,w/2,h/2)
 c.new_sub_path()
 for j,(u,v) in enumerate([(x+w-r,y+r),(x+w-r,y+h-r),(x+r,y+h-r),(x+r,y+r)]):c.arc(u,v,r,(j-1)*pi/2,j*pi/2)
 c.close_path();paint(b,k)
def stick(x,y,X,Z,w,h):
 line(x,y,X,Z,w+9,K);line(x,y,X,Z,w,h)
def shine(x,y,w=13):
 o(x,y,w,4,W,0);dot(x+w+7,y-3,3)
def eye(x,y,b='9867e8',s=1):
 begin(x,y,s);o(0,0,13,19,K,2);o(0,7,10,9,b,0);dot(-4,-7,6);dot(5,6,3);star(-3,10,4,W);end()
def face(y=-24,s=1,m=0,b='9967fb',x=0):
 begin(x,y,s)
 for d in D:
  eye(39*d,0,b)
  o(54*d,18,12,6,'ff8894',0)
  for t in [-4,2]:line(54*d+t,20,54*d+t+2,16,1.7,F)
 if m==0:path([-12,12,(-6,23,7,23,13,11)],None,4,K)
 if m==1:
  path([-16,10,(-7,13,8,13,16,10),(12,37,-12,37,-16,10)],'792449',4)
  o(0,22,8,4,'ff869b',0)
 if m==2:path([-15,13,(-12,20,-4,20,0,12),(5,20,11,20,15,12)],None,4,K)
 if m==3:
  path([-39,13,(-15,19,15,19,39,13),(23,52,-23,52,-39,13)],'722446',4)
  for t in range(-24,25,12):poly(F,(t-6,17),(t,26),(t+6,17),k=1)
  o(0,33,11,3,P,0)
 end()
def body(b,skin=S,boots=H,arms=True):
 for d in D:
  stick(28*d,66,42*d,102-d*6,24,b)
  o(d*45,105-d*6,25,15,boots);shine(d*45-4,100-d*6,7)
  if arms:
   stick(38*d,35,78*d,49-d*19,24,b);o(81*d,50-d*19,18,18,skin)
 tile(-52,10,104,80,b,26)
 path([-47,61,(-22,81,27,83,47,61),(44,93,-44,93,-47,61)],K,a=.18)
 for z in [46,63]:dot(0,z,4,Y)
def head(h):
 o(0,-29,86,71,h,6);shine(-31,-81)
def ears(h,t=0):
 for d in D:
  begin(0,0,d,0,1)
  if t:poly(h,(46,-56),(122,-75),(94,-16),(62,-12));line(79,-38,99,-57,5,K)
  else:poly(h,(22,-71),(78,-131),(83,-36));poly('ff91ad',(42,-62),(70,-107),(72,-50),k=3)
  end()
def hair(h=H):
 path([-85,-15,(-119,-146,108,-134,83,-19),(57,-40),(38,-68),(14,-42),(10,-61),(-40,-39),(-34,-58),(-58,-53)],h,5)
 path([-56,-72,(-42,-84,-22,-88,-9,-87)],None,7,W,.32)
def hat(h):
 path([-72,-83,(-31,-152,-4,-185,88,-152),(38,-148,78,-115,75,-82)],h,6)
 tile(-67,-102,137,20,O);o(0,-84,109,14,h);star(28,-105,19,Y,5,.53,-1.6,3)
def staff(h):
 stick(89,96,109,-92,10,'ae6a4b');o(110,-94,20,21,h);star(109,-97,15,W)
def blade(h=L):
 begin(92,41,1,.35);stick(0,25,0,-36,10,H)
 poly(h,(-12,-22),(-12,-104),(0,-132),(12,-104),(12,-22));line(-5,-33,-5,-99,4,W);tile(-24,-30,48,12,Y);end()
def shield(h):
 poly(h,(-108,19),(-76,9),(-44,19),(-48,65),(-76,88),(-105,65));star(-76,44,21,Y,4,.54,0,2)
def curl(x,y,h):
 for j in range(7):
  a=tau*j/7;o(x+17*cos(a),y+17*sin(a),15,15,h,3)
 dot(x,y,21,h)
def beard():
 path([-69,-6,(-86,53,-50,64,-28,59),(-3,79),(39,107),(32,76,101,62,70,-7),(30,12,-30,12,-69,-6)],F,5)
 for d in D:o(d*15,2,21,9,W,3)
def draw(i):
 if i in (4,7,13,21,29,42,43):
  if i==13:shark(0,0,1,-.05,-.27)
  else:actor([7,29,43,4,42,21].index(i),0,0,1,-.07,1,.22)
  return
 if i<4:
  b=['46d4b8','99c558','ae87e9','f48a46'][i];light=['7ffff1','dfff92','ebacff','ffcf66'][i]
  if i==0:stick(68,-76,95,-133,7,H);o(95,-133,13,13,Y)
  if i==1:
   for j in range(-2,3):
    begin(0,-29,1,j*.67);path([0,-15,(-67,-61,0,-130,0,-130),(64,-66,0,-15,0,-15)],light if j%2 else b,5);line(0,-35,0,-97,4,K);end()
  if i==2:
   ears(b);poly(O,(0,29),(-144,7),(-117,34),(-145,49),(-35,62))
  if i==3:
   for d in D:tile(d*57-14,-131,28,63,H);tile(d*57-18,-133,36,13,O)
   tile(-51,-111,102,37,'bc5549')
  body(b,b,H);tile(-90,-100,180,132,b,46,6);tile(-76,-69,152,80,K,32)
  shine(-35,-84,22)
  for d in D:
   o(36*d,-31,12,19,light,0);dot(36*d-3,-38,5);line(d*48,-8,d*57,-11,5,P)
  path([-9,-20,(0,-9),(9,-20)],None,4,light)
  if i==2:tile(-59,20,118,22,O)
  if i==3:
   tile(-33,34,66,41,K)
   for x in [-17,0,17]:tile(x-4,40,9,29,Y,3,0)
  else:star(0,54,18,Y,4,.55,0,3)
  for d in D:
   if i==3 or (i==0 and d<0):
    tile(d*84-36,15,72,61,b,19);tile(d*84-25,30,50,24,Y);line(d*84-11,42,d*84+11,42,6,W)
 if i==5:
  begin(-102,6,1,-.28)
  stick(0,91,0,-103,7,H)
  path([0,-90,(-42,-81,-59,-27,-51,15),(-85,-43,-46,-115,0,-115)],L,5)
  end()
  for d in D:
   begin(73*d,-63,d,0,1);path([0,0,(67,-86,101,46,39,72),(53,30,12,47,0,0)],O,6);line(26,-9,45,-8,6,Y);end()
  body('6ce5d8',F);head(S);hair(O);tile(-76,-53,152,49,'348d87',20)
  face(-29,.91,1,A);line(-54,-44,-28,-44,4,A)
  for d in D:tile(80*d-11,-52,22,49,F)
 if i in (6,11):
  b=G if i==6 else 'b2cf79';body('5867a1' if i==6 else '69ac56',b)
  if i==6:
   for d in D:stick(44*d,-65,73*d,-136,6,H);star(73*d,-136,25,Y,4,.45,.2,4)
  head(b)
  if i==11:
   hair();o(68,45,33,20,'ff8da2')
   for j in range(3):o(49+18*j,36,13,12,'ffadbb',3)
  face(-27,1,2 if i==6 else 3,V)
  begin(-63,-50,1,-.67);line(-14,0,14,0,4,K)
  for j in [-9,0,9]:line(j,-5,j,6,3,K)
  end()
  if i==6:
   for d in D:
    for r in [12,8,4]:oval(39*d,-27,r,r,None,2,'db93ff')
 if i in (8,15,38):
  b={8:'9960d9',15:'8bd95d',38:'514963'}[i]
  body(b,b,b,False)
  if i==8:ears(b)
  if i==15:
   ears(b,1)
   for j in range(5):begin(0,-25,1,(j-2)*.38);poly(b,(-30,-54),(8,-117),(28,-50));end()
  if i==38:path([-104,-75,(-118,-137,124,-128,107,-72),(74,11,30,46,0,47),(-41,38,-80,1,-104,-75)],b,6)
  else:head(b)
  face(-39,1.13,3,R if i!=15 else Y)
  if i==8:
   for d in D:line(22*d,-60,57*d,-72,6,K)
  if i==38:
   for d in D:line(d*48,4,d*63,-8,5,'ff9499')
   tile(-40,53,80,16,'ff808b')
  for d in D:
   stick(43*d,46,86*d,50,21,b);o(87*d,47,25,24,b)
   for z in range(3):
    begin(d*87,47,d,0,1);poly('ff808b' if i==38 else F,(z*13-13,-15),(16*z-15,-46),(z*13,-11),k=3);end()
 if i==9:
  body('79d9ff','46528b',H);ears(L);head('89dffc')
  for j in range(4):o(-75,-76+29*j,28,27,'ff78bb')
  path([-79,-54,(-69,-122,40,-129,64,-67),(37,-82,6,-34,-79,-54)],'ff96c6',5)
  poly(Y,(-16,-83),(6,-157),(21,-87));line(-6,-109,12,-115,4,O)
  o(0,1,37,24,F);face(-27,.95,2,B)
  for d in D:dot(9*d,-2,3,K)
 if i==10:
  body(H,H,O,False);path([0,-76,(-22,-189,79,-111,75,-167)],None,12,K);tile(-23,-127,46,44,'777798')
  star(75,-167,38,O,8,.56,.4,4);star(75,-167,24,Y,5)
  o(0,-6,103,103,'43395a',7);o(-9,-16,88,84,'655f85',0);shine(-35,-83,20);face(-10,1.19,1,Y)
 if i==12:
  path([-49,82,(-173,103,-101,-41,-152,-34)],None,30,K);path([-49,82,(-173,103,-101,-41,-152,-34)],None,21,L)
  body(L,F,B);head(L)
  for j in [-1,1,2]:
   begin(0,-33+j*25,1,.15*(-1)**j);tile(-83,-12,166,24,F);end()
  tile(-76,-55,152,49,H,22);face(-31,1,2,A)
 if i in (14,22,37):
  b={14:'97aec9',22:'494059',37:R}[i];body(B if i==14 else b,S)
  if i==37:o(-70,24,57,79,'f4b442');star(-94,42,21,F,5)
  if i==22:
   for z in range(3):
    begin(-51,72,1,-1.3+z*.27);stick(0,0,0,-85,8,H);line(-9,-57,9,-57,6,Y);end()
  head(S);hair()
  if i==14:
   stick(102,106,108,-86,9,'c78247');poly(L,(91,-72),(109,-131),(124,-71))
   path([-90,-46,(-95,-143,95,-143,90,-46),(0,-62)],b,6);tile(-12,-119,24,62,L)
  if i==22:tile(-85,-113,170,57,H,28);tile(-55,-71,154,16,K);star(-26,-86,14,Y)
  if i==37:
   path([-84,-62,(-51,-182,75,-138,105,-56),(25,-95,30,-69,0,-59)],R,6);tile(-87,-83,174,27,F);o(104,-54,19,19,W);beard()
  face(-32,.96,1 if i!=37 else 2)
 if i==16:
  body(O,F,O);o(0,-32,102,94,'bdeffc');head(S);face(-28,1,1);o(0,-21,18,14,'ff9379');shine(-39,-103,25)
  for j,b in enumerate([R,Y,B]):
   begin(0,-28,1,(j-1)*1.13);o(0,-127,21,23,b);stick(0,-150,0,-162,4,G);o(9,-163,12,7,G,3)
   for d in D:dot(d*7,-129,3,K)
   end()
 if i==17:
  poly('eb902b',(-114,-5),(-90,-77),(-35,-106),(45,-105),(102,-65),(118,5),(76,78),(0,108),(-75,80))
  o(0,-9,101,89,Y,0);shine(-36,-80);face(-37,1.17,0,B)
  path([-93,-7,(-45,16,45,16,93,-7),(70,100,-70,100,-93,-7)],K,4)
  for j in range(-3,4):
   z=7-j*j*1.25;poly(A,(j*23-12,z),(j*23,z+28),(j*23+12,z),k=2)
  o(0,57,33,10,P,0)
 if i==18:
  body('ac6544',S);stick(88,80,113,-32,14,'a6643c');o(117,-52,26,52,'c87a42');shine(115,-86)
  head('f2b56c');poly(F,(-22,-88),(0,-132),(21,-88));o(0,-36,43,38,F);eye(0,-35,R,1.75)
  path([-24,10,(0,32,24,10,24,10)],None,5,K)
  for j in range(3):oval(-77+j*5,58,27,31,None,5,'ffd674')
  path([-66,82,(-45,104,-73,110,-92,103)],None,6,'ffd674')
 if i==19:
  poly(V,(-37,6),(-73,109),(0,129),(73,109),(37,6));o(0,-18,99,104,H)
  for j in range(6):
   begin(0,-16,1,(j-2.5)*.62);stick(0,-54,11,-112,17,G);o(11,-119,19,16,G);dot(16,-121,5,K);dot(15,-123,2);end()
  head('adf0bc');hair();face(-24,1,2,G);star(0,61,23,Y,4,.55,0,3)
 if i==20:
  body(H,V);tile(-74,-23,148,65,H,24);blade();o(-92,46,32,31,K);o(-95,18,23,24,F)
  for d in D:
   begin(d*63,-29,.76,d*.13);head('ffba9f' if d<0 else 'f0a1bc');face(-25,1,3)
   poly(Y,(-63,-70),(-81,-128),(-32,-100),(0,-150),(31,-100),(81,-128),(63,-70));star(0,-98,16,R);end()
  tile(-35,36,70,23,V);o(0,48,11,12,Y,3)
 if i in (23,28):
  h='efa473';body(h,h,B if i==23 else R);tile(-54,75,108,27,B if i==23 else Y)
  for d in D:
   for z in [44,63]:o(d*16,z,14,9,'ffcb91',0)
   if i==28:o(d*84,32,35,34,R);o(d*58,42,13,16,R,3);shine(d*84,11)
  if i==23:
   for z in range(-3,4):begin(0,-29,1,.36*z);poly('41cbb5',(-32,-58),(12,-121),(23,-59));end()
   o(0,69,11,11,A)
  head(h);face(-27,1,3)
  if i==23:tile(-86,-75,172,21,R)
  for d in D:line(d*22,-50,d*53,-60,7,H)
 if i in (24,25,32,35,36,41):
  b={24:R,25:'5074ca',32:'413959',35:V,36:R,41:B}[i]
  if i==35:o(0,-15,98,116,'944054')
  body(b,S,Y if i==36 else B);head('eda76e' if i==36 else 'ffb1bd' if i==25 else S)
  if i==36:
   for j in range(9):curl(76*cos(j*pi/8),-38-63*sin(j*pi/8),H)
   o(83,63,38,38,W);star(83,63,18,K,5,.81)
   for j in range(5):line(83+16*cos(j*tau/5),63+16*sin(j*tau/5),83+35*cos(j*tau/5),63+35*sin(j*tau/5),4,K)
   label('10',0,57,24,W,2)
  elif i==25:
   curl(-48,-98,'aa4580');hair('a34672')
   begin(96,19,1,.32);tile(-11,-95,22,146,'ffcc74',3)
   for j in range(13):line(-9,-87+j*10,-3+(j%2)*5,-87+j*10,2,K)
   end();tile(-29,32,58,18,R);o(0,41,9,10,Y,3)
  elif i==41:beard()
  else:hair('a84847' if i==35 else '332544')
  if i in (35,41):hat(V if i==35 else R);staff(Y if i==35 else A)
  if i==35:tile(-95,8,21,24,A);o(-85,51,25,27,'78f3bc');shine(-91,37,6)
  if i==24:
   o(0,-92,80,54,'ffcc61');tile(-80,-85,160,20,R);line(-68,-69,68,-69,16,R);o(0,-60,124,12,'ffda7c');tile(-15,33,30,51,S,4,0)
   line(44,0,60,-4,3,K);line(49,-5,51,3,2,K)
  face(-25,.96,1 if i!=41 else 0)
  if i==32:
   for d in D:o(d*38,-25,31,30,None);line(d*56,-45,d*61,-41,4,W)
   line(-7,-27,7,-27,5,K);stick(83,42,121,-39,6,'bf754a');star(122,-43,18,Y)
 if i==26:
  body(R,F,R);tile(-78,-125,156,217,'cb2147',77);tile(-72,-120,144,191,'ff5363',70,0)
  path([-77,-6,(-42,14,42,14,77,-6)],None,5,K);face(-36,1,1);shine(-22,-99,18);label('C',0,45,46,F,3)
 if i==27:
  body('41a9ae',G);ears(G,1);head('b3e976');face(-26,1,2);tile(-53,65,106,16,Y)
  for d in D:line(d*24,-51,d*51,-57,5,H)
 if i==30:
  body(O,F);tile(-89,-103,178,132,'bf6449');tile(-82,-101,168,117,F)
  for z in range(3):line(-73,-93+z*6,74,-93+z*6,2,'d98a50')
  tile(-90,-80,180,118,O);tile(-90,-80,18,118,'b75244');face(-25,1,1,x=7);blade('ff8dc5');shield('4ad18d');star(52,12,12,Y)
 if i==31:
  body(O,O,O,False)
  for d in D:
   begin(d*49,63,d,0,1);poly(L,(0,0),(35,-61),(47,-44),(92,-85),(78,-11),(61,-20),(41,19));end()
  path([-84,11,(-140,-132,131,-143,90,-18),(70,60,8,68,-84,11)],'91acbc',6)
  o(0,6,69,41,'def5ee',0);face(-36,1.3,3,A);shine(-18,-87)
 if i==33:
  body('aa6949','d48c58','bc7347')
  for d in [-1,1,0]:
   begin(d*101,-29-34*abs(d),.79 if d else .94,d*.21)
   ears('a56143');head('d99357');o(0,2,49,32,'ffe0a6');face(-25,1,2);o(0,-9,14,8,H,2)
   path([-18,3,(-9,12,-2,7,0,1),(3,9,13,11,18,3)],None,4,K)
   if not d:o(0,12,8,7,P,2)
   end()
  tile(-49,39,98,18,R);o(0,52,15,14,Y,3)
 if i==34:
  body(V,A,P);o(0,-26,97,88,'46d7d2');o(0,-1,84,60,'a179e0',0);face(-47,1.49,3,G)
  for d in D:tile(d*45-20,79,40,13,P)
  for j in range(120):
   t=j*.14;dot(t*1.7*cos(t),-104+t*1.7*sin(t),4,'a4ff67')
 if i==39:
  body('42ae95',G);poly('75e3b8',(-87,-37),(-62,-101),(0,-123),(72,-94),(89,-31),(61,15),(0,40),(-62,14))
  tile(-76,-57,152,59,H,21);face(-31,.95,2,A);poly('56b591',(-53,-92),(0,-57),(54,-92),(0,-116));star(0,-91,16,Y);shield('43ae90');blade('ec9753')
 if i==40:
  poly('48c980',(-47,-16),(-125,110),(1,84),(124,110),(49,0));body('4666ac',V)
  for d in D:
   begin(0,0,d,0,1);poly(B,(41,-53),(137,-97),(105,-49),(126,-48),(72,3));end()
  head(V);path([-46,-65,(-72,-164,27,-196,99,-129),(16,-146,51,-76,27,-66)],R,6);shine(-15,-142)
  face(-19,1,1);o(0,38,16,16,Y);star(0,38,10,W)

 if i==44:  # Aaa!h
  charcoal='484854'
  body(charcoal,'76493c','634237')
  tile(-45,64,90,16,'795443',5,3);tile(-12,63,24,17,Y,4,3)
  head('f0b98f');hair('5b3842');face(-25,1,1,'4eb1cf')
  path([-84,-69,(-82,-155,79,-155,84,-69)],'777988',6)
  tile(-93,-80,186,20,charcoal);shine(-47,-99)
  o(0,-89,31,31,charcoal);o(0,-89,22,22,Y,4);star(0,-89,20,W)
  for d in D:line(30*d,-111,41*d,-122,5,Y)
  begin(89,29,1,.35)
  stick(0,51,0,-94,12,'ad6c40')
  path([-57,-78,(-43,-125,39,-125,62,-75),(20,-97,-19,-96,-57,-78)],'aab6cb',5)
  tile(-12,-114,24,28,'747889',4,4);end()
  o(84,39,15,14,'81574a',4)
  poly('f8752c',(-121,47),(-107,19),(-78,13),(-53,38),(-64,67),(-103,72))
  poly('ffbc44',(-116,45),(-105,22),(-79,17),(-69,34),(-91,50),k=0)
  star(-99,32,14,F);star(-126,12,12,Y)
 if i==45:  # Che!
  body('f9f0e2',S,'43516b')
  for d in D:
   for z in [53,72]:dot(21*d,z,5,H)
  head(S);hair('683e3a');face(-24,1,1,'a068da')
  tile(-75,-126,150,60,'e4e6f4',16)
  path([-72,-96,(-135,-124,-76,-192,-38,-158),(-28,-211,41,-201,43,-159),(98,-198,130,-113,75,-96)],'fffaf1',6)
  for x in [-45,-20,20,45]:line(x,-98,x*1.14,-116,6,'dcdcea')
  tile(-79,-96,158,30,'fff9ef',9)
  for d in D:poly(R,(0,43),(30*d,24),(27*d,51),k=4)
  o(0,42,10,10,'ff704f',3)
  begin(93,20,1,.29)
  stick(0,58,0,-65,11,'c87642');o(0,-74,24,35,'e59657');o(0,-77,14,22,'ba683b',0)
  line(-7,-88,-9,-79,4,'ffca87');end()
  o(89,36,16,14,S,4)
 if i==46:  # Drago Papà
  blue='399ed4'
  body(blue,S,'335790')
  poly(blue,(-39,12),(-61,91),(61,91),(39,12))
  for x in [-33,-11,11,33]:line(x,29,x*1.34,84,9,L)
  tile(-62,84,124,15,'31568a',6,4)
  head('ffd0a6');hair('784632');face(-25,1,1,B)
  path([-80,-76,(-60,-121,-13,-179,47,-190),(19,-147,68,-132,78,-76)],blue,6)
  tile(-72,-102,145,27,'31568a');o(0,-78,104,14,'64cafa')
  star(2,-120,34,Y,5,.53,-1.58,4);star(0,-124,12,F)
  for d in D:
   begin(d*81,50-19*d,d,0,1)
   stick(-9,23,51,-88,8,'a65d3b');star(51,-88,23,Y,4,.44,.2,3)
   star(51,-88,12,W);star(71,-65,10,A);o(0,0,16,15,S,4);end()
 if i==47:  # Ee!
  begin(-6,0,1,-.12)
  path([-60,12,(-158,-20,-104,-68,-158,-118),(-103,-110,-91,-67,-71,-66),(-110,-132,-33,-139,-80,-221),(-9,-191,-16,-142,20,-111),(77,-66,12,-30,42,7)],'ee464a',6)
  path([-74,-31,(-116,-47,-94,-81,-120,-93),(-57,-71,-67,-54,-52,-81),(-66,-129,-27,-119,-51,-185),(-2,-110,0,-95,3,-50)],'ffae37',0)
  star(-137,-157,17,O);star(17,-146,12,Y)
  poly('ed9f30',(-79,1),(80,1),(6,151))
  poly(Y,(-52,6),(72,6),(6,141),k=0)
  line(48,26,18,92,9,'fff6a2')
  tile(-83,0,166,19,'ffc253')
  tile(-105,-105,210,111,'ad593c',23,6)
  tile(-97,-101,194,96,'ffbd78',20,0)
  shine(-47,-88,25);face(-53,1.14,1,'ba625d')
  for x,z in [(76,-77),(82,-68),(-73,-21)]:dot(x,z,4,'df8844')
  end()
 if i==48:  # Niente!
  green='66c36d'
  tail=[-30,75,(13,137,156,132,142,24),(140,59,105,66,79,56),(53,44,40,49,18,57)]
  path(tail,green,6)
  for x,y,r in [(61,86,.2),(92,89,-.21),(120,80,-.48)]:
   begin(x,y,1,r);line(0,-19,0,11 if x<100 else 4,12,'298858');end()
  path([-43,1,(-67,38,-101,99,-29,112),(63,129,71,53,18,2)],green,6)
  o(-16,69,37,35,'c8ef8c',0)
  for z in [58,72,86]:line(-42,z,10,z,4,'8acc6a')
  begin(-11,-9,1,-.095)
  for d in D:
   begin(42*d,-104,1,d*.32);o(0,0,25,66,'ffedc8');o(0,-6,14,48,'ffa997',0);end()
  o(0,-24,93,68,'e8d0a6',6);o(0,-30,87,60,'fff1d2',0)
  face(-35,1.07,1,'47c281');o(0,-29,9,6,'af5863',2)
  for d in D:poly(F,(d*18,-19),(d*32,-20),(d*26,-3),k=3)
  end()
 if i==49:  # Uuuu!h e Aiah!
  shell='a8b4cf';pearl='f0f3ff'
  for j in range(7):
   begin(84,42,1,-.17+j*.48)
   poly('54556e',(55,-17),(103,-10),(58,14),k=4);end()
  for w,h in [(46,K),(35,shell)]:path([8,59,(89,167,196,47,114,0),(88,-16,69,4,83,22)],None,w,h)
  o(-16,53,77,64,shell);o(-23,65,58,45,'dbe4f3',0)
  for d in D:
   o(-20+d*48,100,30,18,pearl)
   begin(-20+d*65,49,1,-d*.4);o(0,0,18,31,shell);end()
  begin(-19,-8,1,.055)
  path([-37,-51,(-30,-90,-16,-148,21,-181),(12,-138,52,-110,44,-56)],shell,6)
  o(4,-124,25,27,W);eye(4,-124,'51dafa',1.04)
  o(0,-27,99,73,shell,6);o(0,-24,90,63,pearl,0)
  face(-38,1.18,3,'54cef8');o(0,-31,14,8,'afbad0',3);shine(-31,-77);end()

def render(i,slug):
 global c
 rec=C.RecordingSurface(C.CONTENT_COLOR_ALPHA,None)
 c=C.Context(rec);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_cap(C.LINE_CAP_ROUND)
 draw(i)
 x,y,w,h=rec.ink_extents()
 scale=925/max(w,h)
 for ext in ['png','svg']:
  file=f'{ext}/{slug}.{ext}'
  surface=C.ImageSurface(C.FORMAT_ARGB32,1024,1024) if ext=='png' else C.SVGSurface(file,1024,1024)
  if ext=='svg':surface.set_document_unit(C.SVG_UNIT_PX)
  ctx=C.Context(surface);ctx.translate(512,512);ctx.scale(scale,scale);ctx.translate(-x-w/2,-y-h/2);ctx.set_source_surface(rec);ctx.paint()
  if ext=='png':surface.write_to_png(file)
  surface.finish()
if __name__=='__main__':
 import os
 os.chdir(Path(__file__).parent)
 roster=json.loads(Path('roster.json').read_text())
 rows=(len(roster)+5)//6
 sheet=Image.new('RGB',(1400,188+249*rows),'#271d46')
 pen=ImageDraw.Draw(sheet)
 def title(x,y,t,size,color):
  font=ImageFont.truetype('DejaVuSans-Bold.ttf',size)
  pen.text((x,y),t,font=font,fill=color,anchor='mm')
 title(700,68,'SMASH CREBLE',67,'#ffde55')
 title(700,132,f'I PERSONAGGI   /   01 — {len(roster)}',24,'white')
 for i,(slug,name,b) in enumerate(roster):
  render(i,slug)
  count=min(6,len(roster)-6*(i//6))
  x=21+227*(i%6)+227*(6-count)//2;y=180+249*(i//6)
  pen.rounded_rectangle((x,y,x+217,y+239),radius=22,fill='#fff9ed')
  im=Image.open('png/'+slug+'.png');im.thumbnail((201,201),Image.Resampling.LANCZOS)
  sheet.paste(im,(x+8,y+3),im)
  title(x+109,y+217,name,min(21,283//len(name)), '#271d46')
 sheet.save('cast.png')
