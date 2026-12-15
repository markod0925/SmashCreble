import numpy as np,wave
R=48000
song=np.zeros((24*R,2))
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
for b in range(48):
 t=b*.5
 root=[50,50,45,45,47,47,43,45,50,50,43,45][b%12] if b<44 else 50
 if b>45:break
 note(t,.23,136,28,.54);note(t,.041,300,30,.19)
 if b%2:note(t,.2,0,0,.26,2);note(t,.16,220,117,.23)
 for j in range(4):
  note(t+j*.125,.065,0,0,.052 if j!=2 else .103,2,(-1)**j*.32)
  tone(t+j*.125,.19,root+12+[0,3 if root==47 else 4,7,12][j],.067,1,.34)
 for j in [0,.25,.375]:tone(t+j,.23,root-12+(12 if j==.375 else 0),.21,1)
 for j in range(2):
  n=[74,78,81,86,85,81,76,73,71,74,78,81,79,78,76,73][(b*2+j)%16]+(12 if b in (14,15,30,31,42) else 0)
  if b>=44:n=[81,78,74,86][(b-44)*2+j]
  tone(t+.25*j,.34,n,.14,3,-.17);tone(t+.25*j+.375,.29,n,.043,0,.4)
for j in range(6):
 t=2+j*3
 note(t,.2,470,1400,.14,3)
 note(t+.82,.31,0,0,.11,2)
 if j==0:
  for k in range(4):note(t+1.05+k*.225,.23,430,1520,.21,4)
 if j==1:note(t+.74,.56,230,1270,.15);note(t+1.29,.58,1060,61,.29,4)
 if j==2:note(t+1,.45,690,110,.26,4);note(t+1.47,.22,370,78,.32);note(t+1.9,.45,160,1033,.27,3)
 if j==3:
  for k in range(8):note(t+1.2+k*.13,.43,0,0,.14,2)
 if j==4:
  for k in range(13):note(t+1.16+k*.096,.14,590+k*26,1150,.16,3,(-1)**k*.4)
 for k in range(3 if j==5 else 1):
  a=t+(1.94 if j==2 else 1.65)+k*.31
  note(a,.45,158,24,.56,1);note(a,.6,0,0,.29,2);note(a,.22,1100,140,.18,4)
 note(t+2.78,.27,320,1100,.15)
for j in range(6):tone(20.5+j*.075,1,[62,66,69,74,78,81][j],.22,3)
for j in [38,50,57,62,66,74]:tone(23,.95,j,.18,3)
w=wave.open('scratch/song.wav','wb');w.setparams((2,2,R,0,'NONE','NONE'));w.writeframes((np.tanh(song*1.38)*30000).astype('<i2').tobytes());w.close()
