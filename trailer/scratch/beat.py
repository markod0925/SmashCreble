import numpy as np,wave
R=48000
song=np.zeros((10*R,2))
rng=np.random.default_rng(42)
def note(at,d,f,g,amp,kind=0,pan=0):
 i=int(at*R);t=np.arange(min(len(song)-i,int(d*R)))/R
 u=t/d;ph=np.cumsum(f+(g-f)*u)/R*2*np.pi
 a=np.sin(ph)
 if kind==1:a=np.tanh(2*a)+.24*np.sin(2*ph)
 if kind==2:a=rng.normal(size=len(t))
 if kind==3:a+=.42*np.sin(2*ph)+.23*np.sin(3*ph)
 if kind==4:a=np.sin(ph+2*np.sin(ph*1.51))
 a*=amp*np.minimum(t*440,1)*(1-u)**(3 if kind==2 else 1.4)
 song[i:i+len(t)]+=a[:,None]*[1-pan,1+pan]
def tone(at,d,n,v,k,pan=0):
 f=440*2**((n-69)/12);note(at,d,f,f,v,k,pan)
for b in range(18):
 t=b*.5
 root=[47,47,45,45,50,50,47,47,43,43,45,45][b%12]
 note(t,.32,147,29,.61);note(t,.035,700,110,.18)
 if b%2:
  for delay in [0,.013,.028]:note(t+delay,.18,0,0,.18,2)
  note(t,.14,220,124,.23)
 for j in range(4):note(t+j*.125,.14 if j==2 else .06,0,0,.14 if j==2 else .05,2,.4*(-1)**j)
 for j in [0,.25,.375]:tone(t+j,.22,root-12+12*(j==.375),.29,1)
 if b<4:
  for j in range(4):tone(t+j*.125,.24,[71,74,78,81][j]+(12 if b==3 else 0),.14,3)
 else:
  for n in [0,3 if root==47 else 4,7]:tone(t+.245,.2,root+12+n,.083,1,.34)
  for j in range(2):
   n=[78,81,86,81,83,81,78,74,79,83,86,83,81,76,73,76][((b-4)*2+j)%16]
   tone(t+j*.25,.3,n,.17,3,-.25);tone(t+j*.25+.125,.18,n+12,.059,0,.35)
note(.12,.4,152,850,.25,4);note(1.42,.58,310,1750,.19)
note(2,.8,0,0,.19,2)
for n in [38,50,57,62,66,74,86]:tone(9,.93,n,.19,3)
note(9,.5,158,23,.57);note(9,.69,0,0,.19,2)
w=wave.open('scratch/beat.wav','wb');w.setparams((2,2,R,0,'NONE','NONE'));w.writeframes((np.tanh(song*1.35)*30000).astype('<i2').tobytes());w.close()
