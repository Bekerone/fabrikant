import numpy as np, subprocess, base64, json
from scipy.signal import butter, sosfilt
SR=44100
L='/tmp/sndpk/fastmotion-sfx-0.7.0/package/sounds/'
rng=np.random.default_rng(7)
def T(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'bandpass',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def noise(d): return rng.uniform(-1,1,int(d*SR))
def env(x,tau,att=.001):
    t=np.arange(len(x))/SR; return x*np.minimum(1,t/att)*np.exp(-t/tau)
def modes(d,ms):
    t=T(d); y=sum(a*np.sin(2*np.pi*f*t+rng.random()*6)*np.exp(-t/tau) for f,a,tau in ms)
    return y*np.minimum(1,t/.0008)
def mix(parts,d):
    y=np.zeros(int(d*SR))
    for at,g,x in parts:
        i=int(at*SR); n=min(len(x),len(y)-i)
        if n>0: y[i:i+n]+=g*x[:n]/(np.abs(x).max()+1e-9)
    return y
# --- hammer
def wood(f,tau): return modes(.3,[(f,1,tau),(f*2.3,.5,tau*.6),(f*3.9,.25,tau*.4)])
def nail(f): return modes(.4,[(f,1,.09),(f*1.53,.6,.06),(f*2.41,.3,.04)])
def click(lo,hi,tau=.008): return env(bp(noise(.06),lo,hi),tau)
hammer=[mix([(0,1,wood(180,.05)),(0,.6,click(1200,5000))],.35),
        mix([(0,.8,wood(260,.035)),(0,.45,nail(2350)),(0,.7,click(2000,8000,.004))],.45),
        mix([(0,1,wood(110,.09)),(0,.5,env(lp(noise(.2),900),.03))],.4)]
# --- coin
def ping(f,tau): return modes(.6,[(f,1,tau),(f*1.48,.7,tau*.7),(f*2.09,.4,tau*.5),(f*2.93,.2,tau*.3)])
def sq(f,d,tau): t=T(d); return env(lp(np.sign(np.sin(2*np.pi*f*t)),6000),tau,.002)
coin=[mix([(0,1,ping(2600,.12)),(.055,.8,ping(3100,.16))],.55),
      mix([(0,.7,sq(988,.09,.08)),(.075,.7,sq(1319,.35,.11))],.45),
      mix([(i*.045+rng.random()*.02,.5+rng.random()*.5,ping(2200+rng.random()*1600,.05)) for i in range(7)],.6)]
# --- button
btn=[mix([(0,1,wood(520,.018)),(0,.3,click(3000,9000,.003))],.12),
     mix([(0,1,env(np.sin(2*np.pi*700*T(.1)+2*np.pi*4000*T(.1)**2),.025))],.12),
     mix([(0,.8,env(bp(noise(.12),2500,7000),.02,.008)),(.018,.6,wood(900,.01))],.14)]
# --- shears
def snip(f,at): return [(at,.7,env(bp(noise(.09),2500,9000),.03,.02)),(at+.075,1,click(3500,11000,.005)),(at+.075,.35,modes(.2,[(f,1,.035),(f*1.37,.6,.025)]))]
shears=[mix(snip(4200,0)+snip(4400,.19),.42),
        mix([(0,.9,env(bp(noise(.2),1500,6000),.09,.05)),(.13,1,click(3000,10000,.008)),(.13,.5,nail(3300))],.45),
        mix([(a,g*.9,x) for k in (0,.16,.32) for a,g,x in snip(3800,k)],.55)]
# --- dice
def tick(f): return mix([(0,1,modes(.08,[(f,1,.012),(f*1.7,.5,.008)])),(0,.6,click(2000,8000,.003))],.08)
def roll(f0,n,spread,thud=0):
    at=0; p=[]; gap=spread
    for i in range(n):
        p.append((at,1-.6*i/n,tick(f0*(0.85+rng.random()*.3)))); at+=gap*(0.6+rng.random()*.8); gap*=.93
        if thud: p.append((p[-1][0],thud*(1-.6*i/n),wood(160,.03)))
    return mix(p,at+.2)
dice=[roll(1900,11,.07), roll(1200,9,.08,.8), np.concatenate([roll(2400,12,.04),np.zeros(int(.08*SR)),roll(1700,5,.1,.6)])]
# --- loom
def clack(f,at): return [(at,1,wood(f,.04)),(at,.5,click(900,4000,.012))]
swish=lambda d:env(bp(noise(d),700,3500),d/2,d/3)
loom=[mix(clack(200,0)+[(.09,.35,swish(.2))]+clack(260,.32)+clack(200,.6)+[(.69,.35,swish(.2))]+clack(260,.92),1.2),
      mix([x for k in range(4) for x in clack(170,k*.3)+[(k*.3+.14,.5,nail(820))]],1.3),
      mix([x for k in range(3) for x in clack(130,k*.42)+[(k*.42+.06,.45,env(lp(noise(.3),600),.1,.05))]+clack(300,k*.42+.24)],1.35)]
# --- spinning wheel
def hum(f,d,depth,rate):
    t=T(d); y=bp(noise(d),f*.7,f*1.6)*(1-depth+depth*(.5+.5*np.sin(2*np.pi*rate*t))**2)
    return y*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.25)
spin=[mix([(0,1,hum(420,1.8,.85,3.2))]+[(k/3.2,.25,tick(700)) for k in range(5)],1.8),
      mix([(0,.6,hum(900,1.8,.6,4))]+[(k/8,.5,tick(1100 if k%2 else 850)) for k in range(14)],1.8),
      mix([(0,.8,hum(260,1.8,.9,2.2))]+[(k/2.2+.1,.3,modes(.3,[(310+k*9,1,.07),(640,.4,.04)])) for k in range(4)],1.8)]
# --- shop bell
def bell(f,tau): return modes(1.4,[(f,1,tau),(f*2.0,.5,tau*.7),(f*2.76,.45,tau*.5),(f*5.4,.2,tau*.25)])
bells=[mix([(0,1,bell(1180,.45)),(.14,.7,bell(1180,.4)),(.3,.45,bell(1180,.35))],1.5),
       mix([(0,1,bell(1568,.4)),(.18,1,bell(1245,.55))],1.5),
       mix([(0,1,bell(620,.7))],1.6)]
# --- library (CC0)
def load(n):
    raw=subprocess.run(['ffmpeg','-v','error','-i',L+n+'.flac','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,np.float32).astype(float)
    i=np.argmax(np.abs(x)>.004); return x[i:]
def seq(items,d): return mix([(a,g,load(n)) for a,g,n in items],d)
E=[('hammer','Молоток','стройка',hammer,[('запись удара',load('impacts/impact-medium-firm')),('касание дерева',load('foley/foley-wood-touch'))]),
 ('coin','Монеты','продажа',coin,[('монета',load('money/money-coin-drop')),('касса',load('money/money-register'))]),
 ('btn','Кнопка','меню',btn,[('мягкая',load('interface/click-button-soft')),('твёрдая',load('interface/click-button-firm'))]),
 ('shears','Ножницы','стрижка',shears,[('ножницы',load('everyday-props/props-scissors'))]),
 ('dice','Кости','клуб',dice,[('собрано из стуков по дереву',seq([(0,1,'foley/foley-wood-touch'),(.09,.8,'impacts/impact-light-hard'),(.17,.7,'foley/foley-wood-touch'),(.3,.55,'impacts/impact-light-firm'),(.46,.35,'foley/foley-wood-touch')],.9))]),
 ('loom','Ткацкий станок','фабрика',loom,[('собрано из щеколд',seq([(0,1,'mechanical/mechanical-latch-heavy'),(.3,.8,'mechanical/mechanical-slider-heavy'),(.6,1,'mechanical/mechanical-latch-heavy'),(.9,.8,'mechanical/mechanical-slider-heavy')],1.5))]),
 ('spin','Прялка','дом',spin,[('трещотка',load('mechanical/mechanical-ratchet-light'))]),
 ('bell','Колокольчик','лавка',bells,[('дверной звонок лавки',load('everyday-props/props-shop-bell'))])]
# --- music (own)
def note(m): return 440*2**((m-69)/12)
def pluck(f,d,soft=.996):
    n=int(SR/f); buf=lp(rng.uniform(-1,1,n*3),3500)[-n:]; out=np.zeros(int(d*SR))
    for i in range(len(out)):
        j=i%n; out[i]=buf[j]; buf[j]=soft*.5*(buf[j]+buf[(j+1)%n])
    return out
def flute(f,d):
    t=T(d); v=1+.004*np.sin(2*np.pi*5*t)*np.minimum(1,t/.3)
    y=np.sin(2*np.pi*f*v*t)+.18*np.sin(4*np.pi*f*v*t)+.06*bp(noise(d),f*.9,f*3)
    return y*np.minimum(1,t/.07)*np.minimum(1,(d-t)/.12)
def tune(bpm,chords,mel,lead,beats):
    b=60/bpm; p=[]; at=0
    for root,third,fifth in chords:
        p.append((at,.55,pluck(note(root-12),b*beats,.998)))
        for k,m in enumerate([root,fifth,third,fifth,root+12,fifth][:beats*2]):
            p.append((at+k*b/2,.3,pluck(note(m),b*1.5)))
        at+=beats*b
    t=0
    for m,l in mel:
        if m: p.append((t,.42,(flute(note(m),l*b) if lead=='flute' else pluck(note(m),l*b+.3,.998))))
        t+=l*b
    return mix(p,at+.8)
G,C,D,Em,Am,F,Dm=(55,59,62),(48,52,55),(50,54,57),(52,55,59),(57,60,64),(53,57,60),(50,53,57)
music=[('Деревенское утро (вальс, флейта)',tune(108,[G,Em,C,D,G,C,D,G],
  [(74,2),(71,1),(76,2),(74,1),(72,1),(76,1),(79,1),(78,3),(74,2),(79,1),(76,2),(72,1),(74,1),(72,1),(69,1),(67,3)],'flute',3)),
 ('Тихий вечер (лютня)',tune(76,[Am,F,C,(52,56,59),Am,Dm,(52,56,59),Am],
  [(69,2),(72,1),(0,0),(77,2),(76,1),(79,1.5),(76,1.5),(71,3),(72,1),(76,1),(81,1),(77,2),(74,1),(71,2),(68,1),(69,3)],'lute',3))]
def level(x,target=.11):
    x=x-x.mean(); a=np.abs(x); act=x[a>a.max()*.05]
    g=target/(np.sqrt(np.mean(act**2))+1e-9); g=min(g,.85/a.max()); y=x*g
    n=min(len(y),int(.01*SR)); y[-n:]*=np.linspace(1,0,n); return y
def enc(x,br='80k'):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a',br,'-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    return base64.b64encode(r).decode()
names=['ABC']
data={'fx':[{'t':t,'s':s,'mine':[enc(level(x)) for x in m],'lib':[[n,enc(level(x))] for n,x in lb]} for _,t,s,m,lb in E],
      'mu':[[n,enc(level(x,.09),'96k')] for n,x in music]}
for k,t,s,m,lb in E:
    print(k,[round(len(x)/SR,2) for x in m],[(round(len(x)/SR,2),round(float(np.abs(level(x)).max()),2)) for _,x in lb])
page=open('page.html').read().replace('/*DATA*/null',json.dumps(data,ensure_ascii=False))
open('zvuki.html','w').write(page)
