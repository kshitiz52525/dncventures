{
// Paste the Web app URL from Google Apps Script between the quotes. Empty = Send opens email instead.
const SHEET='https://script.google.com/macros/s/AKfycbxEGhqyScvehiQw4321AELE2laBobhtQWx4j01qy2M6HEa5vXPUWYVv25tAtbgVpr-G/exec';
const $=i=>document.getElementById(i), TO='team@dncventures.in', calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let onBrand=()=>{}, onDrop=()=>{};

/* ---------- Page parts that work without 3D ---------- */
const C=[['Jonathan Gaming','4.3M','7.64M',4300],['Sharkshe','422K','533K',533],['Mizo Gaming','1.3M','621K',1300],['Nobita Gaming','48.3K','149K',149],['Z-God','333K','811K',811],['SMR Gaming','1M','491K',1000],['DK is Live','15.5K','24K',24],['Dobby is Live','335K','333K',335],['Devilrace Gaming','33.3K','115K',115]];
const col=['#FF4A12','#DDFF45','#1C0F0A'];
$('names').innerHTML=C.map(([n,a,b,r],i)=>`<li style="font-size:clamp(17px,${(1.1+Math.log10(r)*.95).toFixed(2)}vw,${Math.round(16+Math.log10(r)*15)}px);background:${col[i%3]};color:${i%3==2?'#FFF6E0':'#1C0F0A'}">${n}<span>${a} IG, ${b} YT</span></li>`).join('');

const W=[['what’s a campus takeover','A booth in the middle of a free period. Phones, consoles, something to win.','Proof: Infinix. 53+ campuses, 80,000+ students.','infinix-play'],['we’re not a gaming brand tho','You don’t have to be. You just have to be at the match.','Campus Clash India pulled 13,456 players. Finals were on LAN at IIT Kharagpur.','clash'],['will they actually come to a store','They will if there’s something to film.','MSI did five cities and got 7200+ sign-ups.','msi-group'],['can you get us creators','Big gaming names for hype, campus names for trust. We brief them and track them.','Nine of them are right below.','msi-fan']];
const chat=i=>{const [q,a,b,im]=W[i];$('chat').innerHTML=`<b>You and DnC</b><p class="me" style="--i:0">${q}</p><p style="--i:1">${a}</p><p style="--i:2">${b}</p><img src="img/${im}.jpg" alt="">`;[...$('pick').children].forEach((x,j)=>x.setAttribute('aria-pressed',i===j))};
[...$('pick').children].forEach((x,i)=>x.onclick=()=>chat(i));chat(0);

const R=$('reel'),go=d=>R.scrollBy({left:d*R.clientWidth*.6,behavior:calm?'auto':'smooth'});
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);R.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}};

const F=['brand','city','when','goal'],v=i=>$(i).value.trim(),mode=()=>document.querySelector('[name=mode]:checked');
const text=()=>`Hi DnC, this is ${v('who0')?v('who0')+' from ':''}${v('brand')||'(your brand)'}.\nWe want ${mode().value}.\nCity: ${v('city')||'(your city)'}\nDates: ${v('when')||'(your dates)'}\nA win for us: ${v('goal')||'(your goal)'}${v('reach')?'\nReach me at: '+v('reach'):''}`;
const draw=()=>{const t=text();$('out').textContent=t;$('mail').href=`mailto:${TO}?subject=${encodeURIComponent('Brief: '+(v('brand')||'new campaign'))}&body=${encodeURIComponent(t)}`};
$('bf').oninput=e=>{if(e.target.id==='brand'){$('brand0').value=v('brand').slice(0,14);onBrand()}draw()};$('bf').onsubmit=async e=>{e.preventDefault();const s=$('sent'),b=$('send');if(!v('reach')){s.textContent='Add an email or phone so we can reply.';$('reach').focus();return}
 if(v('hp'))return;if(!SHEET){location.href=$('mail').href;return}
 b.disabled=true;b.textContent='Sending…';const d=new URLSearchParams({name:v('who0'),reach:v('reach'),brand:v('brand'),size:mode().value,city:v('city'),when:v('when'),goal:v('goal'),message:text(),page:location.href});
 try{await fetch(SHEET,{method:'POST',mode:'no-cors',body:d});s.textContent='Sent. We’ll get back to you within a day.';b.textContent='Sent'}
 catch{s.textContent='That didn’t go through. Use Open in email instead.';b.disabled=false;b.textContent='Send brief'}};
$('brand0').oninput=()=>{$('brand').value=v('brand0');onBrand();draw()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text());$('copy').textContent='Copied'}catch{getSelection().selectAllChildren($('out'));$('copy').textContent='Selected, now copy it'}setTimeout(()=>$('copy').textContent='Copy message',2000)};
const fmt=()=>+document.querySelector('[name=fmt]:checked').value;
$('drop').onsubmit=e=>{e.preventDefault();$('brand0').blur();onDrop()};
document.querySelectorAll('[name=fmt]').forEach(r=>r.onchange=()=>onDrop());

/* ---------- The crowd ---------- */
const world=()=>{
const T=THREE,cv=$('world'),small=Math.min(screen.width,screen.height)<700,N=small?1300:2600;
const gl=new T.WebGLRenderer({canvas:cv,antialias:!small,powerPreference:'high-performance'});
gl.setPixelRatio(Math.min(devicePixelRatio||1,small?1.75:2));
const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,300),K=h=>new T.Color(h);
sc.background=K('#FF4A12');sc.fog=new T.Fog('#FF4A12',30,60);
sc.add(new T.HemisphereLight('#ffffff','#b08a70',.85));const sun=new T.DirectionalLight('#fff',.55);sun.position.set(-8,18,12);sc.add(sun);
const ink='#1C0F0A',cream='#FFF6E0',orange='#FF4A12',lime='#DDFF45';

// One toy student: a peg body and a round head in a single geometry
const merge=gs=>{const p=[],n=[];for(const g of gs){const q=g.toNonIndexed();p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('normal',new T.Float32BufferAttribute(n,3));return o};
const body=new T.CylinderGeometry(.15,.25,.66,8).translate(0,.33,0),head=new T.SphereGeometry(.21,8,6).translate(0,.86,0);
const men=new T.InstancedMesh(merge([body,head]),new T.MeshLambertMaterial(),N);men.frustumCulled=false;
men.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);
const blob=new T.InstancedMesh(new T.CircleGeometry(.36,10).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:ink,transparent:true,opacity:.2,depthWrite:false}),N);blob.frustumCulled=false;
sc.add(blob,men);

const x=new Float32Array(N),z=new Float32Array(N),vx=new Float32Array(N),vz=new Float32Array(N),tx=new Float32Array(N),tz=new Float32Array(N),ph=new Float32Array(N),sp=new Float32Array(N),an=new Float32Array(N),jump=new Float32Array(N),wait=new Float32Array(N);
const rnd=(a,b)=>a+Math.random()*(b-a);
let far=20,near=15,rx=27;const size1=new Float32Array(N).fill(0),roam=i=>{tx[i]=rnd(-rx,rx);tz[i]=rnd(-far,near)};
const scatter=()=>{for(let i=0;i<N;i++){roam(i);x[i]=tx[i];z[i]=tz[i];roam(i)}};
for(let i=0;i<N;i++){ph[i]=rnd(0,6);sp[i]=rnd(.75,1.3)}

// Formations: draw something on a small canvas, then stand people on the dark pixels
const pad=document.createElement('canvas');pad.width=pad.height=420;const g=pad.getContext('2d',{willReadFrequently:true});
const word=s=>()=>{let f=200;do{g.font=`750 ${f}px Archivo, Arial`;f-=4}while(g.measureText(s).width>404&&f>20);g.textAlign='center';g.textBaseline='middle';g.fillText(s,210,114)};
const stack=(a,b)=>()=>{g.font='750 250px Archivo, Arial';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(a,210,196);g.fillText(b,210,400)};
const rr=(a,b,w,h,r)=>{g.beginPath();g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.fill()};
const cut=f=>{g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation='source-over'},dot=(a,b,r)=>{g.beginPath();g.arc(a,b,r,0,7);g.fill()};
const art={
 pad(){rr(80,55,260,92,46);g.save();g.translate(112,130);g.rotate(.35);rr(-32,-40,64,112,30);g.restore();g.save();g.translate(308,130);g.rotate(-.35);rr(-32,-40,64,112,30);g.restore();cut(()=>{g.fillRect(112,90,50,15);g.fillRect(129.5,72,15,50);dot(285,78,10);dot(285,114,10);dot(266,96,10);dot(304,96,10)})},
 bag(){g.lineWidth=15;g.beginPath();g.arc(210,70,42,Math.PI,0);g.stroke();g.beginPath();g.moveTo(120,68);g.lineTo(300,68);g.lineTo(318,214);g.lineTo(102,214);g.fill();cut(()=>{g.lineWidth=13;g.beginPath();g.arc(210,118,44,.15,Math.PI-.15);g.stroke();dot(172,104,10);dot(248,104,10)})},
 cup(){g.lineWidth=15;for(const s of [-1,1]){g.beginPath();g.ellipse(210+s*70,54,34,38,0,0,7);g.stroke()}g.beginPath();g.moveTo(138,8);g.lineTo(282,8);g.quadraticCurveTo(282,124,210,136);g.quadraticCurveTo(138,124,138,8);g.fill();g.fillRect(197,130,26,44);rr(150,172,120,40,8);cut(()=>{g.font='900 84px Archivo, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('1',210,66)})}};
const form=fn=>{g.clearRect(0,0,420,420);g.fillStyle=g.strokeStyle='#000';fn();const d=g.getImageData(0,0,420,420).data,p=[];let a0=420,a1=0,b0=420,b1=0;
 for(let b=0;b<420;b++)for(let a=0;a<420;a++)if(d[(b*420+a)*4+3]>120){p.push(a,b);if(a<a0)a0=a;if(a>a1)a1=a;if(b<b0)b0=b;if(b>b1)b1=b}
 const n=p.length/2;if(!n)return;const u=Math.sqrt(N*.085/n),pts=[];ext=[(a1-a0)*u+.6,(b1-b0)*u+.6];goal.at?.();
 for(let i=0;i<N;i++){const k=Math.floor((i+Math.random()*.9)*n/N)%n;pts.push([(p[k*2]-(a0+a1)/2+rnd(-.8,.8))*u,(p[k*2+1]-(b0+b1)/2+rnd(-.8,.8))*u])}
 const who=[...Array(N).keys()].sort((a,b)=>x[a]-x[b]);pts.sort((a,b)=>a[0]-b[0]);who.forEach((i,j)=>{tx[i]=pts[j][0];tz[i]=pts[j][1];wait[i]=rnd(0,.5)})};
const gather=()=>{for(let i=0;i<N;i++){const a=rnd(0,6.283),r=4.6+Math.pow(Math.random(),.75)*10.5;tx[i]=Math.sin(a)*r*1.3;tz[i]=Math.max(-far,Math.min(near,Math.cos(a)*r*.82+.5));wait[i]=.35+Math.hypot(x[i],z[i])*.02+rnd(0,.5)}};

// The ad nobody wants
const mat=(c,o)=>new T.MeshLambertMaterial({color:c,...o}),box=(w,h,d,c,a=0,b=0,e=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),c.isMaterial?c:mat(c));m.position.set(a,b,e);return m};
const sign=(s,bg,fg,w=512,h=160)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,w,h);k.fillStyle=fg;let f=h*.66;do{k.font=`900 ${f}px Archivo, Arial`;f-=3}while(k.measureText(s).width>w*.88&&f>14);k.textAlign='center';k.textBaseline='middle';k.fillText(s,w/2,h*.54);const t=new T.CanvasTexture(c);t.anisotropy=4;return new T.MeshBasicMaterial({map:t})};
const ad=new T.Group();{const s=sign('YOUR AD',cream,ink),m=mat(cream),p=new T.Mesh(new T.BoxGeometry(5,2.4,.3),[m,m,m,m,s,s]);p.position.y=2.9;ad.add(p,box(.2,2,.2,ink,-1.8,.9),box(.2,2,.2,ink,1.8,.9));
 const sh=new T.Mesh(new T.CircleGeometry(2.4,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:ink,transparent:true,opacity:.22,depthWrite:false}));sh.scale.z=.45;sh.position.y=.01;ad.add(sh)}sc.add(ad);

// Three events, each with the visitor's brand on the front
const name=()=>(v('brand0')||'YOUR BRAND').toUpperCase(),stage=new T.Group();sc.add(stage);let drop=9,live=false;
const build=k=>{stage.traverse(o=>{if(o.isMesh){o.geometry.dispose();[].concat(o.material).forEach(m=>{m.map?.dispose();m.dispose()})}});stage.clear();
 const add=(...o)=>stage.add(...o),cyl=(a,b,h,c,X,Y,Z,s=24)=>{const m=new T.Mesh(new T.CylinderGeometry(a,b,h,s),mat(c));m.position.set(X,Y,Z);return m};
 const face=(w,h,X,Y,Z,s,bg,fg,ry=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),sign(s,bg,fg,512,Math.round(512*h/w)));m.position.set(X,Y,Z);m.rotation.y=ry;return m};
 add(cyl(4.1,4.3,.35,ink,0,.17,0,40));
 if(k===0){ // Boss fight: a giant arcade cabinet
  add(box(4.2,3,2.8,lime,0,1.8,0),box(4.2,3.4,1.9,lime,0,5,-.45),box(4.6,1.5,2.5,ink,0,7.3,-.2),face(4.3,1.3,0,7.3,1.07,name(),ink,lime),face(3.5,2.5,0,5,.52,'PLAYER 1',orange,cream));
  const d=box(4.2,.3,1.7,ink,0,3.35,.95);d.rotation.x=.22;add(d,cyl(.08,.08,.8,cream,-1.2,3.8,1.1,8));const b=new T.Mesh(new T.SphereGeometry(.3,14,10),mat(orange));b.position.set(-1.2,4.25,1.1);add(b);[0,.7,1.4].forEach((q,i)=>add(cyl(.24,.24,.2,[cream,orange,lime][i],q,3.58,1.1,14)));
 }else if(k===1){ // Hostel wars: two blocks, one trophy
  [[-2.5,orange,'A'],[2.5,lime,'B']].forEach(([X,c,l])=>{add(box(2.1,6,2.2,c,X,3.3,-.5),box(2.4,.3,2.5,ink,X,6.4,-.5));for(let r=0;r<3;r++)for(let q=-1;q<2;q++)add(box(.38,.6,.06,cream,X+q*.6,2+r*1.15,.62));add(face(1.2,.8,X,5.6,.62,l,c,ink))});
  add(box(7.4,1.6,.3,ink,0,7.9,-.2),face(7.1,1.4,0,7.9,-.03,name(),ink,cream),box(.18,1.2,.18,ink,-2.5,6.9,-.2),box(.18,1.2,.18,ink,2.5,6.9,-.2),cyl(.75,.28,1.3,'#FFC928',0,2.1,1.2),cyl(.16,.16,.5,'#FFC928',0,1.3,1.2,10),cyl(.55,.65,.7,cream,0,.7,1.2));
 }else{ // Store raid: a shop with a striped awning
  add(box(6.4,4.4,3,cream,0,2.5,-.6),box(6.7,1.7,.5,ink,0,5.5,.9),face(6.4,1.45,0,5.5,1.16,name(),ink,cream),box(1.5,2.8,.1,ink,0,1.7,.93),box(1.7,2,.1,'#8FD6E8',-2.1,2.2,.93),box(1.7,2,.1,'#8FD6E8',2.1,2.2,.93));
  for(let i=0;i<8;i++){const a=box(.8,.1,1.7,i%2?cream:orange,-2.8+i*.8,4.1,1.6);a.rotation.x=.42;add(a)}
 }stage.scale.setScalar(.95)};

// Confetti
const CN=calm?0:160,conf=new T.InstancedMesh(new T.PlaneGeometry(.3,.18),new T.MeshBasicMaterial({side:T.DoubleSide}),Math.max(CN,1)),cp=[...Array(CN)].map((_,i)=>{conf.setColorAt(i,K([lime,cream,ink][i%3]));return{x:0,y:-9,z:0,a:0,b:0,c:0,r:rnd(0,6)}}),o3=new T.Object3D();conf.frustumCulled=false;sc.add(conf);
const boom=()=>cp.forEach(p=>Object.assign(p,{x:rnd(-2,2),y:5,z:rnd(-1,2),a:rnd(-9,9),b:rnd(8,17),c:rnd(-5,8)}));

// What each part of the page looks like. Where the crowd stands is measured from the page in lay()
const S={hero:{bg:orange,pal:[cream,ink,lime],pitch:.4,dens:.8},why:{bg:ink,pal:[cream,orange,lime],pitch:.34,dens:.42},
 infinix:{bg:lime,pal:[ink,orange,ink],art:()=>stacked?stack('80','K+')():word('80K+')()},arena:{bg:ink,pal:[lime,cream,lime],art:art.pad},msi:{bg:orange,pal:[ink,cream,ink],art:art.bag},clash:{bg:cream,pal:[orange,ink,orange],art:art.cup},
 brief:{bg:lime,pal:[ink,orange,ink],brand:1}};
const TAN=Math.tan(cam.fov*Math.PI/360),P=1.1;let born=false,stacked=false,ext=[30,12],keep=1,adFar=-9,goal={pitch:.4,d:40,ox:0,oy:.1};
// Screen height (0 top, 1 bottom) of a point at depth z and height h
const yOf=(z,h,p,d,oy)=>.5-(h*Math.cos(p)-z*Math.sin(p))/(2*TAN*(d-h*Math.sin(p)-z*Math.cos(p)))+oy;
const zAt=(y,h,p,d,oy)=>{let a=-40,b=d*.75;for(let i=0;i<30;i++){const m=(a+b)/2;yOf(m,h,p,d,oy)<y?a=m:b=m}return(a+b)/2};
const lay=()=>{const s=S[cur];if(!s)return;const el=document.querySelector(`[data-scene=${cur}]`),A=vw/vh;
 if(s.art||s.brand){ // Free area: beside the card when it sits left, above it when it fills the width
  let L=.04,R=.96,U=86/vh,D=.58;const c=el.querySelector('.card');
  if(c){if(c.offsetWidth<vw*.62){L=(c.offsetLeft+c.offsetWidth)/vw+.035;D=.955}else D=c.offsetTop/vh-.02}
  const fw=R-L,fh=Math.max(.15,D-U);stacked=fw*vw/(fh*vh)<1.66;
  goal.at=()=>{const d=Math.max(ext[0]/(2*TAN*A*fw*.93),(ext[1]*Math.sin(P)+1.2)/(2*TAN*fh*.9))+ext[1]*.5*Math.cos(P);Object.assign(goal,{pitch:P,d,ox:(L+R)/2-.5,oy:(U+D)/2-.5+.012});keep=1};
 }else{const hero=cur==='hero',t=el.querySelector(hero?'.hd':'.w'),tb=(t.offsetTop+t.offsetHeight)/vh,p=s.pitch;let d,oy;
  if(hero){const gap=Math.max(.2,el.querySelector('.dock').offsetTop/vh-tb);d=Math.max(24,Math.min(70,8.4*Math.cos(p)/(2*TAN*gap*.74)));oy=tb+.02+gap*.74-.5}
  else{d=46;oy=tb+(1-tb)*.46-.5}
  Object.assign(goal,{pitch:p,d,ox:hero&&vw>900?.15:0,oy,at:null});
  far=-zAt(tb+(hero?.035:vw<760?.1:.08),1.1,p,d,oy);near=zAt(1.03,0,p,d,oy);adFar=zAt(tb+.04,4.3,p,d,oy);rx=(d+far*.5)*TAN*A*1.15+Math.abs(goal.ox)*d*.6;keep=Math.min(1,s.dens*(hero||vw>760?1:1.9)*2*rx*(near+far)/N)}};
let cur='',now={pitch:.4,d:40,ox:0,oy:.1},pal=S.hero.pal.map(K),yaw=0,yawT=0,vw=1,vh=1,ready=0;
const bgT=K(orange);
const enter=k=>{if(k===cur)return;const first=!born;cur=k;const s=S[k];lay();if(first){born=true;Object.assign(now,{pitch:goal.pitch,d:goal.d,ox:goal.ox,oy:goal.oy});scatter()}bgT.set(s.bg);wait.fill(0);if(s.art)form(s.art);else if(s.brand)form(word(name().replace('YOUR BRAND','DNC')));else if(k==='hero'&&live)gather();else for(let i=0;i<N;i++)roam(i)};
onBrand=()=>{$('spell').textContent=v('brand0')?'They’re already spelling your name.':'This could be your name.';if(live)build(fmt());if(cur==='brief')form(word(name().replace('YOUR BRAND','DNC')))};
const lines=['Boss fight is live. Beat the high score, win the drop.','Hostel wars is live. Bragging rights until next year.','Store raid is live. One hour, best post wins.'];
onDrop=()=>{build(fmt());live=true;drop=0;ad.visible=false;$('say').textContent=lines[fmt()];if(cur==='hero'){lay();gather()}wake()};

// The pointer is the ad in the hero, and a gentle push everywhere else
const ray=new T.Raycaster(),flat=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3(),m2=new T.Vector2();let px=99,pz=99,seen=-1e9,down=null;
addEventListener('pointermove',e=>{m2.set(e.clientX/vw*2-1,1-e.clientY/vh*2);ray.setFromCamera(m2,cam);if(ray.ray.intersectPlane(flat,hit)){px=hit.x;pz=hit.z;seen=performance.now()}if(down!==null)yawT+=(e.clientX-down)*.006,down=e.clientX},{passive:true});
$('hero').addEventListener('pointerdown',e=>{if(!e.target.closest('form'))down=e.clientX});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>down=null);

const size=()=>{vw=innerWidth;vh=cv.clientHeight||innerHeight;gl.setSize(vw,vh,false);cam.aspect=vw/vh;if(cur){const k=cur;cur='';enter(k)}wake()};
const tmp=K('#fff'),M=men.instanceMatrix.array,B=blob.instanceMatrix.array,Q=men.instanceColor.array;let t=0;
const step=dt=>{t+=dt;const s=S[cur]||S.hero,G=goal,e=calm?1:1-Math.exp(-dt*3.2),f=calm?1:1-Math.exp(-dt*4);
 sc.background.lerp(bgT,f);sc.fog.color.copy(sc.background);document.body.style.backgroundColor='#'+bgT.getHexString();pal.forEach((c,i)=>c.lerp(tmp.set(s.pal[i]),f));
 now.pitch+=(G.pitch-now.pitch)*e;now.d+=(G.d-now.d)*e;now.ox+=(G.ox-now.ox)*e;now.oy+=(G.oy-now.oy)*e;
 if(cur!=='hero'){yawT*=1-e}else if(down===null)yawT*=1-e*.25;yawT=Math.max(-1.1,Math.min(1.1,yawT));yaw+=(yawT-yaw)*Math.min(1,dt*8);
 cam.position.set(Math.sin(yaw)*Math.cos(now.pitch)*now.d,Math.sin(now.pitch)*now.d,Math.cos(yaw)*Math.cos(now.pitch)*now.d);cam.lookAt(0,0,0);
 cam.setViewOffset(vw,vh,-now.ox*vw,-now.oy*vh,vw,vh);const low=cur==='hero'||cur==='why';sc.fog.near=low?now.d+4:now.d+60;sc.fog.far=low?now.d+27:now.d+120;

 const hero=cur==='hero',adOn=!live;ad.visible=adOn&&now.pitch<.6;stage.visible=live&&hero;
 const held=performance.now()-seen<2600;let ax=px,az=pz;
 if(adOn&&low){const gx=held&&hero?Math.max(-rx*.6,Math.min(rx*.45,px)):Math.sin(t*.55+.5)*Math.min(8,rx*.3),gz=held&&hero?Math.max(adFar,Math.min(near-5,pz)):adFar+1.5+(1+Math.sin(t*.9))*Math.max(0,Math.min(3,near-7-adFar));ad.position.x+=(gx-ad.position.x)*Math.min(1,dt*3.5);ad.position.z+=(gz-ad.position.z)*Math.min(1,dt*3.5);ad.position.y=Math.abs(Math.sin(t*5))*.12;ad.rotation.y=yaw+Math.sin(t*2)*.08;ax=ad.position.x;az=ad.position.z}
 const rad=adOn&&low?4.6:held?(low?1.6:2.4):0;
 if(live&&drop<2){const was=drop;drop+=dt;const q=Math.min(drop/.55,1);stage.position.y=calm?0:26*(1-q*q)+(q===1?Math.abs(Math.sin((drop-.55)*9))*Math.exp(-(drop-.55)*5)*1.6:0);if(was<.55&&drop>=.55){boom();for(let i=0;i<N;i++)jump[i]=Math.max(0,9-Math.hypot(x[i],z[i])*.35)}}
 const face0=hero&&live;
 for(let i=0;i<N;i++){
  if(wait[i]>0)wait[i]-=dt;let dx=tx[i]-x[i],dz=tz[i]-z[i],l=Math.hypot(dx,dz);
  const walk=low&&!face0;if(walk&&l<.6)roam(i);
  let mx=walk?1.5*sp[i]:13*sp[i],w=wait[i]>0?0:Math.min(mx,l*3.4)/(l||1);dx*=w;dz*=w;
  if(rad){let ex=x[i]-ax,ez=z[i]-az,q=Math.hypot(ex,ez)||.01;if(q<rad){const k=(1-q/rad)*(adOn&&low?20:13)/q;dx+=ex*k;dz+=ez*k}}
  if(face0&&drop>.4){const q=Math.hypot(x[i],z[i])||.01;if(q<4.5){const k=(4.5-q)*9/q;dx+=x[i]*k;dz+=z[i]*k}}
  const r=Math.min(1,dt*8);vx[i]+=(dx-vx[i])*r;vz[i]+=(dz-vz[i])*r;
  if(calm){if(!walk){x[i]=tx[i];z[i]=tz[i]}vx[i]=vz[i]=0}else{x[i]+=vx[i]*dt;z[i]+=vz[i]*dt}
  const V=Math.hypot(vx[i],vz[i]);ph[i]+=dt*(5+V*1.1);if(jump[i]>0)jump[i]-=dt*9;
  let h=calm?0:Math.abs(Math.sin(ph[i]))*(V>.5?Math.min(.09+V*.035,.5):face0&&i%3===0?.42:.03)+Math.max(0,jump[i])*.16;
  let to=V>.6?Math.atan2(vx[i],vz[i]):face0?Math.atan2(-x[i],-z[i]):0,da=to-an[i];da=Math.atan2(Math.sin(da),Math.cos(da));an[i]+=da*r;
  const c=Math.cos(an[i]),n=Math.sin(an[i]),k=(.92+(i%7)*.035)*(size1[i]+=((i<keep*N?1:0)-size1[i])*Math.min(1,dt*6)),j=i*16;
  M[j]=c*k;M[j+2]=-n*k;M[j+5]=k;M[j+8]=n*k;M[j+10]=c*k;M[j+12]=x[i];M[j+13]=h;M[j+14]=z[i];M[j+15]=1;
  const u=Math.max(.4,1-h*.5)*size1[i];B[j]=B[j+10]=u;B[j+5]=1;B[j+12]=x[i];B[j+13]=.015;B[j+14]=z[i];B[j+15]=1;
  const a=pal[i%3],y=i*3;Q[y]=a.r;Q[y+1]=a.g;Q[y+2]=a.b;
 }
 men.instanceMatrix.needsUpdate=blob.instanceMatrix.needsUpdate=men.instanceColor.needsUpdate=true;
 cp.forEach((p,i)=>{if(p.y>-3){p.b-=dt*20;p.b=Math.max(p.b,-4);p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;p.a*=1-dt;p.c*=1-dt}o3.position.set(p.x,p.y,p.z);o3.rotation.set(t*4+p.r,t*3+p.r,p.r);o3.scale.setScalar(p.y>.05&&hero?1:0);o3.updateMatrix();conf.setMatrixAt(i,o3.matrix)});conf.instanceMatrix.needsUpdate=true;
 gl.render(sc,cam)};

// Run only while a see-through section is on screen
const parts=[...document.querySelectorAll('[data-scene]')];let run=false,last=0,slow=0;
const pick=()=>{let best='',b=0;for(const p of parts){const r=p.getBoundingClientRect(),o=Math.min(r.bottom,vh)-Math.max(r.top,0);if(o>b){b=o;best=p.dataset.scene}}return best};
const loop=n=>{if(!run)return;const s=pick();if(!s||document.hidden){run=false;return}enter(s);const dt=Math.min((n-last)/1000||.016,.05);last=n;if(dt>.04&&++slow===50)gl.setPixelRatio(1),size();step(dt);requestAnimationFrame(loop)};
const wake=()=>{if(!run&&!dnc.hold){run=true;last=performance.now();requestAnimationFrame(loop)}};
window.dnc={hold:false,go:n=>{dnc.hold=true;run=false;enter(pick()||cur);for(let i=0;i<n;i++)step(1/30)}};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',size);document.addEventListener('visibilitychange',wake);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false});
document.fonts?.load('900 100px Archivo').then(()=>{const k=cur;if(k&&(S[k].art||S[k].brand)){cur='';enter(k)}if(live)build(fmt())}).catch(()=>{});
size();
};
try{world()}catch(err){ // No 3D here: show the real crowd instead
 $('hero').style.background='linear-gradient(#FF4A12 38%,#FF4A1200 60%),url(img/atria-room.jpg) 50% 100%/cover';document.querySelector('.dock small').hidden=true;$('say').textContent='Type your brand. We’ll bring the crowd.';
 document.querySelectorAll('[data-scene]').forEach(s=>{if(s.id!=='hero')s.style.minHeight='auto'});document.querySelector('.why').style.background='#1C0F0A';onDrop=()=>$('brief').scrollIntoView()}

/* ---------- Second view: #other-work, linked from the nav bar and the footer as Side Kick ---------- */
const page=document.querySelector('main');
const view=first=>{const on=location.hash==='#other-work',was=!$('more').hidden;if(on===was&&!first)return;$('more').hidden=!on;page.hidden=on;document.title=on?'Side Kick, DnC Ventures':'DnC Ventures';on?document.querySelector('.sk').setAttribute('aria-current','page'):document.querySelector('.sk').removeAttribute('aria-current');
 if(on){scrollTo({top:0,behavior:'instant'});if(!first)$('moreh').focus({preventScroll:true})}else if(was){dispatchEvent(new Event('resize'));const t=location.hash.length>1&&$(location.hash.slice(1));t?t.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})}};
addEventListener('hashchange',()=>view());if(location.hash==='#other-work')view(true);

/* ---------- Keep what the visitor typed if the page refreshes itself ---------- */
const hot=window.claude?.hot,start=d=>{if(d?.f){F.forEach(i=>$(i).value=d.f[i]||'');$('brand0').value=(d.f.brand||'').slice(0,14)}if(d?.m&&$(d.m))$(d.m).checked=true;draw();onBrand()};
hot?.snapshot?.(()=>({f:Object.fromEntries(F.map(i=>[i,$(i).value])),m:mode().id}));draw();hot?.ready?hot.ready(start):start(hot?.data);
}
