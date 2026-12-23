// Sounds made in code (no audio files) and saved progress on this device
let soundOn=true;try{soundOn=localStorage.getItem('parts-sound')!=='off'}catch{}
const snd=(()=>{let ac,out,amb=null,ambKind='',want='';
const ctx=()=>{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C;out=ac.createGain();out.gain.value=.5;out.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{});return ac};
const noise=s=>{const b=ac.createBuffer(1,ac.sampleRate*s,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
const env=(v,a,t0=0)=>{const g=ac.createGain(),t=ac.currentTime+t0;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+a);g.connect(out);return g};
const tone=(f,v,a,t0=0,ty='sine',f2)=>{const o=ac.createOscillator();o.type=ty;const t=ac.currentTime+t0;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a);o.connect(env(v,a,t0));o.start(t);o.stop(t+a+.05)};
const hiss=(f,v,a,t0=0)=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter();s.buffer=noise(a+.05);q.type='bandpass';q.frequency.value=f;q.Q.value=1.2;s.connect(q).connect(env(v,a,t0));s.start(ac.currentTime+t0)};
const K={tick(){hiss(3500,.25,.03)},install(){hiss(1800,.5,.06);tone(190,.5,.12,.02);hiss(2600,.5,.05,.1)},good(){tone(523,.22,.18);tone(784,.22,.3,.11)},bad(){tone(210,.25,.22,0,'triangle',150)},
power(){tone(90,.25,.9,0,'sawtooth',180);tone(1046,.16,.14,1)},ding(){tone(988,.22,.5);tone(1318,.18,.6,.12)},beep(){tone(1000,.14,.16,0,'square');tone(1000,.14,.16,.3,'square');tone(1000,.14,.16,.6,'square')},
pluck(f=110){const n=Math.round(ac.sampleRate/f),L=ac.sampleRate*2,b=ac.createBuffer(1,L,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;for(let i=n;i<L;i++)d[i]=(d[i-n]+d[i-n+1])*.498;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.7;s.connect(g).connect(out);s.start()}};
const stopAmb=()=>{if(amb){const g=amb.g;g.gain.setTargetAtTime(0,ac.currentTime,.15);const s=amb.s;setTimeout(()=>{try{s.stop()}catch{}},900);amb=null;ambKind=''}};
const setAmb=()=>{const k=soundOn&&!document.hidden?want:'';if(k===ambKind)return;stopAmb();if(!k||!ac)return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise(3);s.loop=true;q.type='lowpass';q.frequency.value=k==='fan'?620:260;g.gain.value=0;g.gain.setTargetAtTime(k==='fan'?.07:.16,ac.currentTime,.5);s.connect(q).connect(g).connect(out);s.start();amb={s,g};ambKind=k};
document.addEventListener('visibilitychange',()=>ac&&setAmb());
return{play(k,x){if(soundOn&&ctx())try{K[k](x)}catch{}},ambient(k){want=k;if(ac)setAmb()},wake(){if(soundOn&&ctx())setAmb()},toggle(){soundOn=!soundOn;try{localStorage.setItem('parts-sound',soundOn?'on':'off')}catch{}if(soundOn){ctx();K.good()}setAmb()}}})();
addEventListener('pointerup',()=>snd.wake());
const prog=(()=>{const blank=()=>({seen:{},quiz:0,broke:0,built:0,gates:{},jobs:{},runs:0});let p=blank();try{p={...p,...JSON.parse(localStorage.getItem('parts-progress')||'{}')}}catch{}
const save=()=>{try{localStorage.setItem('parts-progress',JSON.stringify(p))}catch{}};
return{get p(){return p},see(s,k){const a=p.seen[s]??=[];if(!a.includes(k)){a.push(k);save()}},best(k,v){if(v>p[k]){p[k]=v;save()}},add(k,v){if(v){p[k][v]=1}else p[k]++;save()},reset(){p=blank();save()}}})();
