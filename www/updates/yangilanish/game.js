
(()=>{
let FW=112.5,FH=70,HW=56.25,HH=35,GW=5,FIELD_SCALE=1;const $=id=>document.getElementById(id);
const LITE=(matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||''))&&!/[?&]hq=1/.test(location.search);window.FLY_LITE=LITE;
if(LITE){THREE.MeshStandardMaterial=function(o){o=Object.assign({},o||{});delete o.roughness;delete o.metalness;return new THREE.MeshLambertMaterial(o)}}
const R=new THREE.WebGLRenderer({antialias:!LITE,powerPreference:'high-performance'});
let RES=LITE?Math.min(devicePixelRatio||1,1):Math.min(devicePixelRatio||1,2);const RESMAX=LITE?Math.min(devicePixelRatio||1,1.25):RES;R.setPixelRatio(RES);$('c').appendChild(R.domElement);
let FROZEN=false;window.FLY_FREEZE=v=>{FROZEN=!!v};
const S=new THREE.Scene();S.background=new THREE.Color(0x070d1f);S.fog=new THREE.Fog(0x070d1f,120,340);
const C=new THREE.PerspectiveCamera(55,1,.1,420);
function rs(){const portrait=matchMedia('(pointer:coarse) and (orientation:portrait)').matches;const w=portrait?innerHeight:innerWidth,h=portrait?innerWidth:innerHeight;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()}addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,80));rs();
S.add(new THREE.HemisphereLight(0xbfd8ff,0x1a2a1a,.78));
const dl=new THREE.DirectionalLight(0xffffff,.66);dl.position.set(10,30,10);S.add(dl);
const fieldStart=S.children.length;
const mat=(c,e)=>new THREE.MeshStandardMaterial({color:c,emissive:e||0,roughness:.8});
const flat=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);S.add(o);return o};
for(let i=0;i<19;i++)flat(new THREE.PlaneGeometry(6,FH),mat(i%2?0x1a6a2c:0x1e7733),-HW+3+i*6,0,0);
flat(new THREE.PlaneGeometry(500,500),mat(0x0c1a12),0,-.05,0);
const lm=new THREE.MeshBasicMaterial({color:0xffffff});
const ln=(x,z,w,d)=>flat(new THREE.PlaneGeometry(w,d),lm,x,.02,z);
const goalNets=[];
const boardTexs=[['FLYBALL','#0a3c78'],['FLY SPORT','#5a1238'],['MASTER','#0c5a46']].map(a=>{const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle=a[1];x.fillRect(0,0,512,96);x.fillStyle='rgba(255,255,255,.14)';x.fillRect(0,0,512,8);x.fillStyle='#fff';x.font='bold 56px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(a[0],256,52);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t});
// ===== CHO'ZILADIGAN TO'R (DLS / EA SPORTS kabi: to'p tegsa to'r bir oz bo'rtib, qaytadi; to'r uchib ketmaydi) =====
const NET_H=2.58;
const netTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.strokeStyle='#ffffff';x.lineWidth=3.4;x.lineCap='round';x.beginPath();x.moveTo(-2,-2);x.lineTo(66,66);x.moveTo(-2,66);x.lineTo(66,-2);x.stroke();const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t})();
const netMatS=new THREE.MeshBasicMaterial({map:netTex,transparent:true,alphaTest:.02,side:THREE.DoubleSide,depthWrite:false,color:0xf2fbff,opacity:.95});
const netFrameM=new THREE.MeshBasicMaterial({color:0xe6edf5});
function netPanel(net,w,h,nx,ny,place,wtFn){
 const g=new THREE.PlaneGeometry(w,h,nx,ny),pos=g.attributes.position,uv=g.attributes.uv,N=pos.count,base=new Float32Array(N*3),wt=new Float32Array(N);
 for(let i=0;i<N;i++){const u=uv.getX(i),v=uv.getY(i),p=place(u,v);pos.setXYZ(i,p[0],p[1],p[2]);base[i*3]=p[0];base[i*3+1]=p[1];base[i*3+2]=p[2];wt[i]=wtFn(p);uv.setXY(i,u*w/.5,v*h/.5)}
 const m=new THREE.Mesh(g,netMatS);m.frustumCulled=false;m.renderOrder=2;net.g.add(m);net.panels.push({pos:pos,base:base,wt:wt,N:N});
}
function makeNet(netGroup,s,gw){
 const net={g:netGroup,side:s,home:s*(HW+1.5),v:0,amp:0,av:0,cy:1.1,cz:0,sig:1.3,cd:0,active:false,panels:[]};
 const bx=s*1.5,fx=-s*1.5,nz=Math.max(8,Math.round(gw*2/.3)),ny=9,nxd=10,depthW=p=>Math.abs(p[0]-fx)/3;
 netPanel(net,gw*2,NET_H,nz,ny,(u,v)=>[bx,v*NET_H,(u-.5)*gw*2],()=>1);
 netPanel(net,3,gw*2,nxd,nz,(u,v)=>[fx+(bx-fx)*u,NET_H,(v-.5)*gw*2],depthW);
 [-1,1].forEach(zs=>netPanel(net,3,NET_H,nxd,ny,(u,v)=>[fx+(bx-fx)*u,v*NET_H,zs*gw],depthW));
 const cyl=(r,len,x,y,z,rx,rz)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),netFrameM);m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);netGroup.add(m)};
 [-gw,gw].forEach(z=>{cyl(.05,NET_H,bx,NET_H/2,z);cyl(.045,3,0,NET_H,z,0,Math.PI/2);cyl(.04,3,0,.02,z,0,Math.PI/2)});
 cyl(.05,gw*2,bx,NET_H,0,Math.PI/2,0);cyl(.04,gw*2,bx,.02,0,Math.PI/2,0);
 return net;
}
function netApply(n){
 const s=n.side,two=2*n.sig*n.sig;
 for(let k=0;k<n.panels.length;k++){const p=n.panels[k],pos=p.pos,b=p.base;
  for(let i=0;i<p.N;i++){const dy=b[i*3+1]-n.cy,dz=b[i*3+2]-n.cz,d=n.amp*Math.exp(-(dy*dy+dz*dz)/two)*p.wt[i];pos.array[i*3]=b[i*3]+s*d}
  pos.needsUpdate=true}
}
function netHit(n,speed,y,zWorld){
 const A=Math.min(.9,.05+speed*.03),zl=zWorld/FIELD_SCALE;
 if(!n.active||A>=Math.abs(n.amp)*.6){n.cy=y;n.cz=zl;n.sig=1.0+Math.min(.9,speed*.03)}
 n.av=Math.max(n.av,A*20);n.active=true;n.cd=.2;
}
function netSurf(n,y,zWorld){
 if(!n.active)return 0;const dy=y-n.cy,dz=zWorld/FIELD_SCALE-n.cz;
 return n.amp*FIELD_SCALE*Math.exp(-(dy*dy+dz*dz)/(2*n.sig*n.sig));
}
function netReset(n){n.amp=n.av=0;n.cd=0;if(n.active){n.active=false;netApply(n)}}
function netStep(dt){
 dt=Math.min(dt,.05);
 goalNets.forEach(n=>{
  if(n.cd>0)n.cd-=dt;
  if(!n.active)return;
  const sub=2,h=dt/sub;
  for(let i=0;i<sub;i++){n.av+=(-300*n.amp-10*n.av)*h;n.amp+=n.av*h}
  if(Math.abs(n.amp)<.002&&Math.abs(n.av)<.03){n.amp=n.av=0;n.active=false}
  netApply(n);
 });
}

ln(0,-HH,FW,.2);ln(0,HH,FW,.2);ln(-HW,0,.2,FH);ln(HW,0,.2,FH);ln(0,0,.2,FH);
flat(new THREE.RingGeometry(7,7.2,48),lm,0,.02,0);
[-1,1].forEach(s=>{ln(s*(HW-9),0,.2,22);ln(s*(HW-4.5),-11,9,.2);ln(s*(HW-4.5),11,9,.2);ln(s*(HW-18),0,.2,46);ln(s*(HW-9),-23,18,.2);ln(s*(HW-9),23,18,.2);flat(new THREE.RingGeometry(7.9,8.1,40,1,s>0?Math.PI/2:-Math.PI/2,Math.PI),lm,s*(HW-18),.02,0);
 [-GW,GW].forEach(z=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,2.6,16),lm);p.position.set(s*HW,1.3,z);S.add(p)});
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,GW*2+.3,16),lm);b.rotation.x=Math.PI/2;b.position.set(s*HW,2.6,0);S.add(b);
 const netMat=new THREE.LineBasicMaterial({color:0xf2fbff,transparent:true,opacity:.82});
 const netGroup=new THREE.Group();netGroup.position.set(s*(HW+1.5),0,0);S.add(netGroup);
 goalNets.push(makeNet(netGroup,s,GW));netGroup.userData.baseX=s*(HW+1.5);
 
 for(let i=0;i<23;i++){const bx=-55+i*5;
  // Tunnel ro‘parasida o‘yinchilar chiqishi uchun reklama bannerida keng ochiq yo‘lak.
  if(s===1&&Math.abs(bx)<10)continue;
  const m=new THREE.Mesh(new THREE.BoxGeometry(5,1,.2),mat(0x0b1322));m.position.set(bx,.5,s*(HH+1.5));S.add(m);const bp=new THREE.Mesh(new THREE.PlaneGeometry(4.8,.8),new THREE.MeshBasicMaterial({map:boardTexs[i%3]}));bp.position.set(bx,.5,s*(HH+1.5)-s*.11);bp.rotation.y=s>0?Math.PI:0;S.add(bp)}});
const fieldGroup=new THREE.Group();S.add(fieldGroup);S.children.slice(fieldStart,S.children.length-1).forEach(o=>fieldGroup.attach(o));
function setFieldSize(n){FIELD_SCALE=({2:.44,3:.544,5:.672,11:1})[n]||.544;FW=112.5*FIELD_SCALE;FH=70*FIELD_SCALE;HW=FW/2;HH=FH/2;GW=5*FIELD_SCALE;fieldGroup.scale.set(FIELD_SCALE,1,FIELD_SCALE);ensureStadium()}
function ballMat(){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
 x.fillStyle='#f4f7ff';x.fillRect(0,0,512,256);
 const pent=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;x[i?'lineTo':'moveTo'](cx+r*Math.cos(a),cy+r*Math.sin(a))}x.closePath();x.fill()};
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){const cx=i*86+(j%2)*43,cy=48+j*80;pent(cx,cy,26,'#0b1020');x.strokeStyle='#00c8e6';x.lineWidth=3;x.beginPath();x.arc(cx,cy,38,0,7);x.stroke()}
 x.strokeStyle='#ff2bd6';x.lineWidth=5;x.beginPath();x.moveTo(0,128);x.lineTo(512,128);x.stroke();
 return new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:.5})}
const ball={x:0,y:.4,z:0,vx:0,vy:0,vz:0,m:new THREE.Mesh(new THREE.SphereGeometry(.4,24,16),ballMat())};S.add(ball.m);ball.m.scale.setScalar(.5);
const sh=flat(new THREE.CircleGeometry(.4,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4}),0,.03,0);
const TC=[0x2d7bff,0xff3b3b];
const TK=[0xffd400,0x19c37d],SK=[0xf1c9a5,0xd9a273,0xa8734a,0x7a4f32],HR=[0x1a1208,0x3b2412,0x8a5a2b,0xe0b040];
const gB=new THREE.BoxGeometry(1,1,1),gC=new THREE.CylinderGeometry(1,1,1,10),gS=new THREE.SphereGeometry(1,12,10);
const MC={};function pc(par,g,c,sx,sy,sz,x,y,z){const o=new THREE.Mesh(g,MC[c]||(MC[c]=mat(c)));o.scale.set(sx,sy,sz);o.position.set(x,y,z);par.add(o);return o}
const SHM=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.28,depthWrite:false});
const gT=new THREE.CylinderGeometry(1,.78,1,14),gL=new THREE.CylinderGeometry(1,.8,1,10),NM={};
function numMat(n,col){const k=n+'_'+col;if(NM[k])return NM[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#'+('000000'+col.toString(16)).slice(-6);x.font='bold 46px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),32,36);return NM[k]=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,side:THREE.DoubleSide})}
function human(sh,so,so2,skin,hair,o){const g=new THREE.Group(),u=g.userData;g.rotation.order='YXZ';const sdw=new THREE.Mesh(new THREE.CircleGeometry(.55,14),SHM);sdw.rotation.x=-Math.PI/2;sdw.position.y=.025;g.add(sdw);u.shadow=sdw;
 const gk=o&&o.gk;
 pc(g,gT,sh,.37,.78,.2,0,1.2,0);pc(g,gC,so,.3,.28,.2,0,.8,0);pc(g,gC,skin,.075,.12,.075,0,1.58,0);pc(g,gC,0xffffff,.13,.03,.1,0,1.575,.02);
 if(o&&o.num){const m=new THREE.Mesh(new THREE.PlaneGeometry(.34,.34),numMat(o.num,o.numCol||0xffffff));m.position.set(0,1.27,-.205);m.rotation.y=Math.PI;g.add(m)}
 const h=new THREE.Group();h.position.y=1.82;g.add(h);u.head=h;
 pc(h,gS,skin,.25,.28,.25,0,0,0);const hst=o?o.style:0;
 if(hst===0)pc(h,gS,hair,.265,.2,.265,0,.1,-.05);else if(hst===1)pc(h,gS,hair,.255,.13,.255,0,.14,-.03);
 else if(hst===2){pc(h,gS,hair,.265,.2,.265,0,.1,-.05);pc(h,gB,hair,.44,.38,.1,0,-.02,-.21)}else if(hst===3)pc(h,gS,hair,.32,.27,.32,0,.09,-.03);
 if(o&&o.beard){pc(h,gB,hair,.2,.1,.08,0,-.15,.21);pc(h,gB,hair,.1,.02,.03,0,-.07,.25)}
 if(o&&o.band)pc(h,gC,o.bandCol,.265,.05,.265,0,.08,0);
 [-1,1].forEach(s=>{pc(h,gS,0xffffff,.05,.055,.04,s*.09,.04,.225);pc(h,gS,0x2b1a0e,.027,.027,.02,s*.09,.04,.262);pc(h,gB,hair,.07,.015,.02,s*.09,.1,.235);pc(h,gS,skin,.035,.06,.03,s*.25,0,0)});
 pc(h,gB,skin,.05,.07,.06,0,-.03,.26);pc(h,gB,0x8a2a2a,.1,.02,.02,0,-.11,.235);
 [-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*.46,1.52,0);g.add(a);
  pc(a,gT,sh,.1,.23,.1,0,-.115,0);pc(a,gL,skin,.068,.38,.068,0,-.41,0);pc(a,gS,gk?0x39d353:skin,gk?.1:.072,gk?.1:.072,gk?.1:.072,0,-.64,0);u[s<0?'aL':'aR']=a;
  const l=new THREE.Group();l.position.set(s*.17,.68,0);g.add(l);
  pc(l,gL,skin,.11,.2,.11,0,-.1,0);pc(l,gL,so2,.085,.36,.085,0,-.39,0);pc(l,gB,(o&&o.boot)||0x111111,.15,.09,.3,0,-.63,.06);u[s<0?'lL':'lR']=l});
 g.scale.setScalar(HUMAN_SCALE);return g}

// Shannon FBX appearance replacement (static model; original game movement remains)

// ===== Shannon FBX o'yinchi (modellar va animatsiyalar shu faylning ichiga joylangan) =====
const HUMAN_SCALE=1.25,REF_SCALE=1.25,MENU_SCALE=1.15; // HUMAN_SCALE: o'yinchilar va menyudagi odamlar o'lchami; REF_SCALE: hakamlar o'lchami (o'yinchilardan kichikroq)
let shannonTemplate=null,shErr=0,shPassKind='';const SHCL={};
function shB64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
const SHLOD={};
function shLodGeo(d){const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(shB64(d.p)),3));
 g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(shB64(d.nr)),3,true));
 g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(shB64(d.uv)),2));
 g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(shB64(d.si)),4));
 g.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(shB64(d.sw)),4,true));
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(shB64(d.i)),1));return g}
function setCharLOD(lv){lodNow=lv;const up=m=>{if(m)m.traverse(n=>{if(n.isSkinnedMesh){const e=SHLOD[n.name];if(e&&e[lv])n.geometry=e[lv]}})};up(shannonTemplate);
 const all=[].concat(P,[RF],ARs);all.forEach(o=>{if(o&&o.g)up(o.g.userData.shModel)})}
function shBest(g){return g.animations.reduce((a,b)=>b.tracks.length>a.tracks.length?b:a)}
function shSub(c,n,t0,t1){return THREE.AnimationUtils.subclip(c,n,Math.round(t0*30),Math.round(t1*30),30)}
(function(){
 const A=window.SHA;if(!A||!THREE.FBXLoader||!THREE.SkeletonUtils){console.warn('Shannon: kutubxona yoki fayllar topilmadi, eski o‘yinchilar qoldi');return}
 const PC=new Map(),ld=new THREE.FBXLoader(),ld1=n=>{if(!A[n])return null;const w=console.warn;console.warn=function(){if(String(arguments[0]).indexOf('skinning weights')<0)w.apply(console,arguments)};try{const s0=A[n];if(PC.has(s0))return PC.get(s0);const r=ld.parse(shB64(s0),'');PC.set(s0,r);return r}catch(e){console.warn('Shannon FBX xatosi:',n,e);return null}finally{console.warn=w}};
 try{
  const ch=ld1('char');if(!ch)return;
  const nm=(k,n)=>{const g=ld1(k);if(!g)return;const c=shBest(g).clone();c.name=n;SHCL[k]=c};
  nm('idle','shIdle');nm('slow','shSlow');nm('fast','shFast');nm('tackle','shTackle');nm('idle1','shIdle1');nm('defeated','shDefeated');{const g=ld1('situp');if(g)SHCL.situp=shSub(shBest(g),'shSitup',0,3.2)}nm('gkcatch','shCatch');nm('throw','shThrow');nm('hand','shHand');nm('yell','shYell');nm('vic1','shVic1');nm('vic2','shVic2');nm('jogstrike','shJogStrike');nm('trip','shTrip');nm('tackle2','shTackle2');nm('spin','shSpin');nm('spass','shSPass');nm('rally','shRally');nm('hjump','shHJump');nm('head1','shHead1');nm('head2','shHead2');nm('scoop','shScoop');nm('gkthrow','shGkThrow');nm('fcatch','shFCatch');nm('fist','shFist');nm('excited','shExcited');{const g=ld1('recv');if(g)SHCL.recv=shSub(shBest(g),'shRecv',0,1.3)}nm('walk','shWalk');nm('strafeR','shStrafeR');nm('strafeL','shStrafeL');nm('back','shBack');nm('gkpass','shGkPass');nm('gkidle','shGkIdle');nm('dropkick','shDropKick');nm('catch1','shCatch1');nm('catch3','shCatch3');nm('block','shBlock');{const g=ld1('defender');if(g)SHCL.defender=shSub(shBest(g),'shDefender',.95,3.6)}nm('diveR','shDiveR');nm('diveL','shDiveL');
  const kick=ld1('kick'),acro=ld1('acro');
  if(kick)SHCL.kick=shSub(shBest(kick),'shKick',.567,1.133);
  if(acro)SHCL.acro=shSub(shBest(acro),'shAcro',.467,2.76);
  if(!SHCL.idle||!SHCL.slow){console.warn('Shannon: idle/yugurish animatsiyasi yo‘q, eski o‘yinchilar qoldi');return}
  if(!SHCL.fast)SHCL.fast=SHCL.slow;
  const box=new THREE.Box3().setFromObject(ch),size=box.getSize(new THREE.Vector3());
  ch.scale.setScalar(1.75/Math.max(size.y,.001));
  const wrap=new THREE.Group();wrap.add(ch);wrap.updateMatrixWorld(true);
  const b2=new THREE.Box3().setFromObject(wrap);ch.position.y-=b2.min.y;
  const tl=new THREE.TextureLoader(),tb=tl.load('data:image/jpeg;base64,'+A.bodyTex),th=tl.load('data:image/png;base64,'+A.hairTex);
  if(R.outputEncoding===THREE.sRGBEncoding){tb.encoding=th.encoding=THREE.sRGBEncoding}
  tb.anisotropy=th.anisotropy=LITE?1:4;
  try{const LD=A.lod;if(LD){ch.traverse(n=>{if(!n.isSkinnedMesh)return;const e={orig:n.geometry};['hi','lo'].forEach(lv=>{const d=LD[lv]&&LD[lv][n.name];if(d)e[lv]=shLodGeo(d)});SHLOD[n.name]=e;if(LITE&&e.hi)n.geometry=e.hi;if(LITE&&/Eyelash/.test(n.name))n.visible=false})}}catch(e){console.warn('LOD xato',e)}
  ch.traverse(n=>{if(!n.isMesh)return;n.frustumCulled=false;const hair=/Hair|Eyelash/.test(n.name),map=hair?th:tb;
   const o={map:map,emissiveMap:map,emissive:0x303030,roughness:.85,metalness:0,skinning:true};if(hair){o.alphaTest=.4;o.side=THREE.DoubleSide}
   n.material=new THREE.MeshStandardMaterial(o)});
  shannonTemplate=wrap;
 }catch(e){console.warn('Shannon yuklanmadi, eski o‘yinchilar qoldi',e)}
})();
const SH_LOOP=['idle','idle1','slow','fast','defeated','walk','strafeL','strafeR','back','gkidle','yell','vic1','vic2','rally','excited','fist'],SH_BUSY=['kick','gkcatch','dropkick','gkpass','catch1','catch3','block','spass','jogstrike','spin','recv','scoop','fcatch','gkthrow','hjump','head1','head2'];
function applyShannon(p){
 const u=p.g.userData;if(!shannonTemplate||u.shannonApplied)return;
 u.shannonApplied=true;
 let sh,so,so2;if(p.isRef){sh=0xb6ff00;so=so2=0x111111}else if(p.isAssistant){sh=so2=0xff8c00;so=0x171717}else if(p.kit){sh=p.kit[0];so=p.kit[1];so2=p.kit[2]}else{sh=p.role?TC[p.t]:TK[p.t];so=p.t?0x222222:0xffffff;so2=TC[p.t]}
 const m=THREE.SkeletonUtils.clone(shannonTemplate);
 m.traverse(n=>{if(!n.isMesh)return;n.frustumCulled=false;
  if(/Shirt|Shorts|Socks/.test(n.name)){n.material=n.material.clone();const c=/Shirt/.test(n.name)?sh:/Shorts/.test(n.name)?so:so2;n.material.color.setHex(c);n.material.emissive.setHex(c).multiplyScalar(.22)}});
 const fl=u.assistantFlag,keep=new Set();if(fl)fl.traverse(n=>keep.add(n));p.g.traverse(n=>{if(n.isMesh&&n!==u.shadow&&!keep.has(n))n.visible=false});
 p.g.add(m);u.shModel=m;u.mix=new THREE.AnimationMixer(m);u.act={};u.fast=false;u.run=false;u.cur='';u.curT=0;u.curDur=0;if(p.isAssistant)shFlagSetup(u,m);
 Object.keys(SHCL).forEach(k=>{Object.defineProperty(u.act,k,{configurable:true,enumerable:true,get:function(){const a=u.mix.clipAction(SHCL[k]);if(SH_LOOP.indexOf(k)<0){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}Object.defineProperty(u.act,k,{value:a,writable:true,configurable:true,enumerable:true});return a},set:function(v){Object.defineProperty(u.act,k,{value:v,writable:true,configurable:true,enumerable:true})}})});
 shPlay(u,'idle',1,0);
}
function shPlay(u,name,ts,fade){
 const a=u.act[name]||u.act.idle,prev=u.act[u.cur];if(!a)return;
 if(a===prev&&a.isRunning()&&SH_LOOP.indexOf(name)>=0){a.setEffectiveTimeScale(ts);return}
 a.reset();a.enabled=true;a.setEffectiveWeight(1);a.setEffectiveTimeScale(ts);if(fade>0)a.fadeIn(fade);a.play();
 if(name==='idle')a.time=Math.random()*a.getClip().duration;
 if(prev&&prev!==a)prev.fadeOut(fade>0?fade:.01);
 u.cur=name;u.curT=0;u.curDur=a.getClip().duration/Math.max(ts,.01);
}
function shRel(b,m){const q=new THREE.Quaternion();for(let n=b;n&&n!==m;n=n.parent)q.premultiply(n.quaternion);return q}
function shFlagSetup(u,m){
 const arm=m.getObjectByName('mixamorig5RightArm'),fore=m.getObjectByName('mixamorig5RightForeArm');if(!arm||!fore)return;
 m.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(m.matrixWorld).invert(),a=new THREE.Vector3(),b=new THREE.Vector3();
 arm.getWorldPosition(a);fore.getWorldPosition(b);a.applyMatrix4(inv);b.applyMatrix4(inv);
 u.fl={m:m,arm:arm,fore:fore,dir:b.sub(a).normalize(),qBind:shRel(arm,m),foreLocal:fore.quaternion.clone()};
}
function shFlagUp(u){
 const f=u.fl,par=new THREE.Quaternion();for(let n=f.arm.parent;n&&n!==f.m;n=n.parent)par.premultiply(n.quaternion);
 const dq=new THREE.Quaternion().setFromUnitVectors(f.dir,new THREE.Vector3(0,1,0)),target=dq.multiply(f.qBind);
 f.arm.quaternion.copy(par.invert().multiply(target));f.fore.quaternion.copy(f.foreLocal);
}
function shSpeed(o,u,dt){
 if(!(o.isRef||o.isAssistant||o.menu))return Math.hypot(o.vx,o.vz);
 const ms=(u.lx==null||!(dt>0))?0:Math.hypot(o.x-u.lx,o.z-u.lz)/dt;u.lx=o.x;u.lz=o.z;u.ss=u.ss==null?ms:u.ss*.8+ms*.2;return u.ss;
}
const SH_CATCH_TS=1.5,SH_FALL_TS=1.6,SH_SITUP_TS=1.6,SH_ACRO_TS=1.35,SH_ACRO_STRIKE=.31,SH_ACRO_DUR=1.72,SH_DIVE_TS=1.9,SH_KICK_TS=1.35,SH_TACKLE_TS=1.75;
function shGoal(q){const gx=teamDir(q.t)*HW-q.x,gz=-q.z,l=Math.hypot(gx,gz)||1;return[gx/l,gz/l]}
function shGk(u,key,moment,eta,ts){const a=u.act[key];if(!a)return;shPlay(u,key,ts,.08);const t0=Math.max(0,moment-eta*ts);a.time=t0;u.curDur=(a.getClip().duration-t0)/ts}
function shAnim(o,u,dt){
 const mdt=st==='paused'?0:dt,s=shSpeed(o,u,dt),pc=u.pc==null?o.cool:u.pc,pd=u.pd==null?o.dv:u.pd,psl=u.psl||0,pf=u.pf||0,pct=u.pct||0;u.pc=o.cool;u.pd=o.dv;u.psl=o.sl||0;u.pf=o.fall||0;u.pct=o.catchT||0;
 if(u.cd>0)u.cd-=mdt;else if(o.catchPlan!==undefined&&!(o.catchT>0))o.catchPlan=undefined;
 if(o.acro){
  const a=o.acro;a.t+=mdt;
  if(!a.fired&&a.t>=SH_ACRO_STRIKE){a.fired=true;
   if(st==='play'&&!PEN&&!CUT&&dist(o,ball)<3.4&&ball.y<4){const g=shGoal(o);kick(o,g[0],g[1],17+13*a.c,4+5*a.c)}}
  if(a.t>=SH_ACRO_DUR)o.acro=null;
 }
 const A=u.act,thr=!!(A.throw&&SP&&SP.type==='aut'&&SP.p===o),
  hand=!!(A.hand&&((o.isRef&&CUT&&CUT.ph==='show')||(o.isAssistant&&o.flagRaised))),
  fallNow=!!(A.defender&&u.cur!=='situp'&&o.fall>0&&!o.acro&&o.dv<0&&!(o.sl>0)&&!o.isRef&&!o.isAssistant&&!o.menu),
  lost=!!(A.defeated&&((st==='end'&&((o.t===0&&score[0]<score[1])||(o.t===1&&score[1]<score[0])))||(st==='play'&&pause>0&&o.t===1-lastT)));
 if(o.dv>=0&&pd<0){const left=(-o.fx*o.dd)>0;shPlay(u,left?'diveL':'diveR',SH_DIVE_TS,.1)}
 else if(!o.acro&&o.sl>0&&psl<=0&&A.tackle){const t2=A.tackle2&&Math.random()<.5;shPlay(u,t2?'tackle2':'tackle',t2?2.2:SH_TACKLE_TS,.08)}
 else if(!o.acro&&!o.hd&&o.dv<0&&!(o.sl>0)&&o.cool>pc+.05&&o.cool>.3&&SH_BUSY.indexOf(u.cur)<0&&A.kick){
  const bs=Math.hypot(ball.vx,ball.vz);
  if(o.role!==0&&ball.vy<1.5&&bs<13&&A.spass){shPlay(u,'spass',1.2,.06);A.spass.time=.2;u.curDur=(A.spass.getClip().duration-.2)/1.2}
  else if(o.role!==0&&s>2.5&&ball.vy<3&&A.jogstrike){shPlay(u,'jogstrike',1.2,.06);A.jogstrike.time=.15;u.curDur=(A.jogstrike.getClip().duration-.15)/1.2}
  else shPlay(u,'kick',SH_KICK_TS,.06)}
 if(o.kp&&!u.kpOn){u.kpOn=true;if(o.kp.anim==='gkthrow'&&A.gkthrow){shPlay(u,'gkthrow',1.3,.06);A.gkthrow.time=1;u.curDur=(A.gkthrow.getClip().duration-1)/1.3}else if(o.kp.drop&&A.dropkick){shPlay(u,'dropkick',1.4,.06);A.dropkick.time=1.65;u.curDur=(A.dropkick.getClip().duration-1.65)/1.4}else if(A.gkpass){shPlay(u,'gkpass',1.3,.06);A.gkpass.time=1.05;u.curDur=(A.gkpass.getClip().duration-1.05)/1.3}}
 else if(!o.kp)u.kpOn=false;
 // darvozabon: kelayotgan to'pga vaqtida tayyorlanadi (80% ushlashga, qolganida tanasi bilan to'sadi)
 if(o.role===0&&st==='play'&&!CUT&&!PEN&&o.dv<0&&!(u.cd>0)&&!(o.catchT>0)&&!o.acro){
  const dx=o.x-ball.x,dz=o.z-ball.z,d=Math.hypot(dx,dz)||1,vt=(ball.vx*dx+ball.vz*dz)/d;
  if(vt>5&&d<20){const eta=d/vt,yA=ball.y+ball.vy*eta-11*eta*eta;
   if(eta>.05&&eta<.6&&yA>.1&&yA<2.9){u.cd=1.5;const plan=Math.random()<.8;o.catchPlan=plan;
    if(plan){if(yA>1.8&&A.fcatch&&Math.random()<.5)shGk(u,'fcatch',1.5,eta,1.3);else if(yA>1.8&&A.gkcatch)shGk(u,'gkcatch',1.55,eta,1.4);else if(yA<.5&&vt<=12&&A.scoop)shGk(u,'scoop',.75,eta,1.2);else if(yA<.95&&vt>8&&A.block&&Math.random()<.72){o.blockPlan=true;shGk(u,'block',1.25,eta,1.4)}else if(yA>.9&&A.catch3)shGk(u,'catch3',.35,eta,1.1);else if(A.catch1)shGk(u,'catch1',.95,eta,1.1)}}}
 }
 if(o.catchT>0&&pct<=0&&!(o.dv>=0)&&SH_BUSY.indexOf(u.cur)<0){const k=o.catchKind;if(k==='hi'&&A.gkcatch)shGk(u,'gkcatch',1.55,.05,1.4);else if(k==='mid'&&A.catch3)shGk(u,'catch3',.35,.05,1.1);else if(k==='low'&&A.scoop)shGk(u,'scoop',.75,.05,1.2);else if(A.catch1)shGk(u,'catch1',.95,.05,1.1)}
 if(thr&&!u.thr){u.thr=true;shPlay(u,'throw',1,.15);A.throw.time=1;A.throw.paused=true}
 else if(!thr&&u.thr){u.thr=false;if(u.cur==='throw'){A.throw.paused=false;A.throw.setEffectiveTimeScale(1.4);u.curT=0;u.curDur=(A.throw.getClip().duration-1)/1.4}}
 if(hand&&u.cur!=='hand'){shPlay(u,'hand',1,.25);A.hand.time=2;A.hand.paused=true}
 if(fallNow&&pf<=0)shPlay(u,(A.trip&&Math.random()<.35)?'trip':'defender',SH_FALL_TS,.1);
 else if(!fallNow&&(u.cur==='defender'||u.cur==='trip')&&A.situp){shPlay(u,'situp',SH_SITUP_TS,.15);o.fall=u.curDur}
 if(o.hd){const h=o.hd;h.t+=mdt;if(!h.fired&&h.t>=h.delay){h.fired=true;if(st==='play'&&!PEN&&!CUT&&dist(o,ball)<3.2&&ball.y<4)kick(o,h.dx,h.dz,h.pw,h.lift)}if(h.t>=h.dur)o.hd=null}
 if(u.sc>0)u.sc-=mdt;
 if(st==='play'&&!CUT&&!PEN&&o.role!==0&&!o.isRef&&!o.isAssistant&&!o.menu&&!o.acro&&!o.hd&&o.dv<0&&!(o.sl>0)&&!(o.fall>0)&&SH_BUSY.indexOf(u.cur)<0){
  const dB=dist(o,ball),bsp=Math.hypot(ball.vx,ball.vz);
  if(A.recv&&!(u.sc>0)&&s<3&&dB<1.3&&ball.y<.9&&bsp>7&&lastTch===o.t&&(ball.vx*(o.x-ball.x)+ball.vz*(o.z-ball.z))>0){u.sc=2.5;shPlay(u,'recv',1.4,.1)}
  else if(A.spin&&!(u.sc>0)&&dB<1.3&&s>3.5&&P.some(q=>q.t!==o.t&&dist(o,q)<2.6&&((q.x-o.x)*o.fx+(q.z-o.z)*o.fz)>0)&&Math.random()<.025){u.sc=6;shPlay(u,'spin',1.3,.1)}
 }
 const cel=!!((st==='play'&&pause>0&&o.t===lastT)||(st==='end'&&((o.t===0&&score[0]>score[1])||(o.t===1&&score[1]>score[0]))));if(!cel)u.celKey=null;
 u.curT+=mdt;
 const busy=o.acro||o.dv>=0||(o.sl>0&&(u.cur==='tackle'||u.cur==='tackle2'))||(SH_BUSY.indexOf(u.cur)>=0&&u.curT<u.curDur)||(u.cur==='throw'&&(u.thr||u.curT<u.curDur))||hand||fallNow||(u.cur==='situp'&&u.curT<u.curDur);
 if(!busy){
  if(!u.run&&s>.7)u.run=true;else if(u.run&&s<.3)u.run=false;
  if(!u.fast&&s>5.4)u.fast=true;else if(u.fast&&s<4.4)u.fast=false;
  const idk=(o.role===0&&A.gkidle)?'gkidle':(u.idleKey||(u.idleKey=(A.idle1&&Math.random()<.5)?'idle1':'idle'));
  const fwd=o.vx*o.fx+o.vz*o.fz,lat=o.vx*o.fz-o.vz*o.fx,clp=(v,a,b)=>Math.min(b,Math.max(a,v));
  if(lost&&!u.run)shPlay(u,'defeated',1,.3);
  else if(cel&&!u.run&&A.vic1){if(!u.celKey){const ks=['vic1','vic2','fist','excited','rally'].filter(k=>A[k]);u.celKey=ks[Math.floor(Math.random()*ks.length)]}shPlay(u,u.celKey,1,.3)}
  else if(o.reactT>0&&A.yell&&!u.run)shPlay(u,'yell',1,.25);
  else if(o.fall>0||o.sl>0||!u.run)shPlay(u,idk,1,.2);
  else if(st==='intro'&&A.walk)shPlay(u,'walk',clp(s/2.24,.5,1.9),.15);
  else if(Math.abs(lat)>Math.abs(fwd)*1.2&&s<3.6&&A.strafeL&&A.strafeR)shPlay(u,lat>0?'strafeL':'strafeR',clp(s/.76,.6,2.2),.15);
  else if(fwd<-s*.5&&s<3.6&&A.back)shPlay(u,'back',clp(s/2.1,.5,1.6),.15);
  else if(s<3.2&&A.walk)shPlay(u,'walk',clp(s/2.24,.5,1.5),.15);
  else if(u.fast)shPlay(u,'fast',clp(s/(5.7*HUMAN_SCALE),.7,1.5),.15);
  else shPlay(u,'slow',clp(s/(3.1*HUMAN_SCALE),.4,1.5),.15);
 }
 u.mix.update(mdt);
 if(o.isAssistant&&o.flagRaised&&u.fl&&!A.hand)shFlagUp(u);
 if(o.acro){const g=shGoal(o);o.g.rotation.set(0,Math.atan2(-g[0],-g[1]),0);o.g.position.y=0}
 else if(o.dv>=0||fallNow||(u.cur==='situp'&&o.fall>0)||(o.sl>0&&(u.cur==='tackle'||u.cur==='tackle2'))){o.g.rotation.set(0,Math.atan2(o.fx,o.fz),0);o.g.position.y=0}
}
const shVA=new THREE.Vector3(),shVB=new THREE.Vector3();
function shBallToHands(o,u){
 if(!(o.role===0&&(o.catchT>0||o.kp)))return;
 const m=u.shModel,L=m&&m.getObjectByName('mixamorig5LeftHand'),Rh=m&&m.getObjectByName('mixamorig5RightHand');if(!L||!Rh)return;
 m.updateWorldMatrix(true,true);L.getWorldPosition(shVA);Rh.getWorldPosition(shVB);
 const hx=(shVA.x+shVB.x)/2,hy=(shVA.y+shVB.y)/2,hz=(shVA.z+shVB.z)/2;let bx=hx,by=hy,bz=hz;
 if(o.kp){const k=o.kp,f=Math.min(1,k.t/k.delay),fx=o.x+o.fx*.8,fz=o.z+o.fz*.8;bx=hx+(fx-hx)*f;bz=hz+(fz-hz)*f;by=hy+(.3-hy)*f+(k.drop?.9*Math.sin(Math.PI*f):0)}
 ball.x=bx;ball.z=bz;ball.y=by+.2;ball.vx=ball.vy=ball.vz=0;
}
const shKickOrig=kick;
kick=function(p,dx,dz,pw,lift){
 if(p.role===0&&p.holding&&!p.kp&&p.g.userData.act&&p.g.userData.act.gkpass){{const central=Math.abs(dz)<Math.abs(dx)*.35,an=lift<2.5?'gkpass':(central||!p.g.userData.act.gkthrow?'dropkick':'gkthrow');p.kp={dx:dx,dz:dz,pw:pw,lift:lift,t:0,delay:an==='dropkick'?.34:(an==='gkthrow'?.35:.3),drop:an==='dropkick',anim:an}}p.catchT=0;return}
 p.holding=false;p.blockPlan=false;shKickOrig(p,dx,dz,pw,lift);
};
function shMenuField(){FIELD_SCALE=.8;FW=90;FH=56;HW=45;HH=28;GW=4;fieldGroup.scale.set(.8,1,.8);ensureStadium()}
let shR=null;
function shKeepOut(dt){
 if(st!=='play')return;
 const FS=FIELD_SCALE,depth=18*FS,hw=23*FS;
 if(SP&&SP.type==='cor'&&SP.gk)shR={sx:Math.sign(SP.p.x)||1,taker:SP.p,mates:SP.mates||[],t:0};
 else if(shR){shR.t+=dt;const inside=Math.abs(ball.x)>HW-depth&&Math.sign(ball.x)===shR.sx&&Math.abs(ball.z)<hw;if(!inside||shR.t>5)shR=null}
 if(shR)P.forEach(q=>{if(q===shR.taker||shR.mates.indexOf(q)>=0)return;if(Math.abs(q.x)>HW-depth&&Math.sign(q.x)===shR.sx&&Math.abs(q.z)<hw){const dF=Math.abs(q.x)-(HW-depth),dS=hw-Math.abs(q.z);if(dF<=dS)q.x=shR.sx*(HW-depth);else q.z=(q.z<0?-1:1)*hw;q.vx=q.vz=0}});
 if(SP&&SP.type==='cor'&&!SP.gk)P.forEach(q=>{if(q===SP.p||q.role===0)return;const dx=q.x-ball.x,dz=q.z-ball.z,d=Math.hypot(dx,dz);if(d<4.2){const a=d>.01?Math.atan2(dz,dx):0;q.x=cl(ball.x+Math.cos(a)*4.2,-HW+1,HW-1);q.z=cl(ball.z+Math.sin(a)*4.2,-HH+1,HH-1);q.vx=q.vz=0}});
}
const shUpdOrig=update;
update=function(dt){if(pause>0&&st==='play')P.forEach(p=>{p.vx=p.vz=0});shUpdOrig(dt);shKeepOut(dt);if(pause>0&&st==='play')P.forEach(p=>{p.vx=p.vz=0})};
let shFrame=0;
const shSyncOrig=sync;
sync=function(dt){shFrame++;shSyncOrig(dt);const pw=document.getElementById('pw');if(pw)pw.style.display=(st==='play'&&charge>0.02)?'block':'none'};
const shPoseOrig=pose;
pose=function(o,dt){
 shPoseOrig(o,dt);
 const u=o.g.userData;
 if((o.isRef||o.isAssistant)&&!u.refScaled){o.g.scale.setScalar(REF_SCALE);u.refScaled=1}
 if(o.menu&&!u.refScaled){o.g.scale.setScalar(MENU_SCALE);u.refScaled=1}
 if(!u.shannonApplied&&shannonTemplate&&(o.isRef||o.isAssistant||o.menu||P.indexOf(o)>=0)){try{applyShannon(o)}catch(e){u.shannonApplied=true;if(!shErr){shErr=1;console.warn('Shannon qo‘llanmadi',e)}}}
 if(!u.mix)return;
 if((o.isRef||o.isAssistant)&&u.lastF===shFrame)return;u.lastF=shFrame;
 try{shAnim(o,u,dt);shBallToHands(o,u)}catch(e){if(!shErr){shErr=1;console.warn('Shannon animatsiya xatosi',e)}}
};
// Akrobatik zarba: orqasi darvozaga qaragan o'yinchi tepish bosganda (yerdagi yoki havodagi/yuqoridan kelgan to'pga)
const shShootOrig=shootBall;
shootBall=function(p){
 try{const q0=kp(p);if(SP&&SP.p===q0&&SP.type==='cor')SP.c=Math.min(charge,1)}catch(e){}
 try{
  const q=kp(p);
  if(q&&q.g.userData.mix&&q.g.userData.act.acro&&q.t===0&&q.role!==0&&!q.acro&&st==='play'&&!PEN&&!CUT&&!SP&&!(q.fall>0)&&!(q.sl>0)){
   const air=ball.y>1,reach=air?3:1.8,high=air?3.8:1.6;
   if(dist(q,ball)<=reach&&ball.y<=high){
    const g=shGoal(q);
    if(q.fx*g[0]+q.fz*g[1]<-.2){if(ball.y<1){ball.vy=6.4;ball.vx=ball.vz=0}q.acro={t:0,fired:false,c:Math.min(charge,1)};q.fall=SH_ACRO_DUR;q.vx=q.vz=0;charge=0;shPlay(q.g.userData,'acro',SH_ACRO_TS,.1);return}
   }
  }
 {
   const q2=kp(p);
   if(q2&&q2.g.userData.mix&&q2.t===0&&q2.role!==0&&!q2.acro&&!q2.hd&&st==='play'&&!PEN&&!CUT&&!SP&&!(q2.fall>0)&&!(q2.sl>0)&&ball.y>1.15&&ball.y<3.4&&dist(q2,ball)<=2.6){
    const u2=q2.g.userData,A2=u2.act,c=Math.min(charge,1),g=shGoal(q2),fw=q2.fx*g[0]+q2.fz*g[1],dx=fw>.2?g[0]:q2.fx,dz=fw>.2?g[1]:q2.fz,key=ball.y>2?'hjump':(Math.random()<.5?'head1':'head2');
    if(A2[key]){const cfg=({hjump:[.55,1.3,.46],head1:[.35,1.2,.29],head2:[.85,1.2,.33]})[key];shPlay(u2,key,cfg[1],.08);A2[key].time=cfg[0];u2.curDur=(A2[key].getClip().duration-cfg[0])/cfg[1];q2.hd={t:0,fired:false,delay:cfg[2],dur:u2.curDur,dx:dx,dz:dz,pw:11+15*c,lift:key==='hjump'?1.2:2.2};charge=0;return}
   }
  }
 }catch(e){if(!shErr){shErr=1;console.warn('Shannon akrobatik zarba xatosi',e)}}
 shShootOrig(p);
};
// Paslar: tugmani bosib turilsa kuch to'planadi, qo'yib yuborilganda o'yinchi qarab turgan tomonga ketadi (zarba kabi)
function shAimedPass(p0,type,c){
 const p=kp(p0);if(!p||dist(p,ball)>1.8||ball.y>1.6)return;
 const dx=p.fx,dz=p.fz;
 if(type==='lob')kick(p,dx,dz,9+17*c,7.5);
 else if(type==='fwd')kick(p,dx,dz,11+13*c,.8);
 else kick(p,dx,dz,9+13*c,.8);
}
let introRow={z:0,w:20},IT0=6.5,IT1=11,IT2=18.5;
function shBuildIntro(){
 const t0=P.filter(p=>p.t===0).sort((a,b)=>(a.role===0?0:1)-(b.role===0?0:1)),t1=P.filter(p=>p.t===1).sort((a,b)=>(a.role===0?0:1)-(b.role===0?0:1));
 const order=[].concat(t0,[ARs[0],RF,ARs[1]],t1.slice().reverse()),N=order.length,sp=Math.min(1.35,(HW*1.75)/N),rz=0,mid=(N-1)/2;
 const fin=new Map([[RF,[0,0]],[ARs[0],[-5,-(HH-1.2)]],[ARs[1],[5,HH-1.2]]]);
 const c=1.7,z0=HH+4.6,sq=new Map();
 sq.set(RF,[0,z0]);sq.set(ARs[0],[-c,z0+1.2]);sq.set(ARs[1],[c,z0+1.2]);
 t0.forEach((o,i)=>sq.set(o,[-c,z0+2.4+i*1.0]));t1.forEach((o,i)=>sq.set(o,[c,z0+2.4+i*1.0]));
 introRow={z:rz,w:(N-1)*sp+4};introT=0;introTargets=[];let maxD=0,maxT=0;const WV=4.1,ex=HH+.8;
 order.forEach((o,i)=>{
  const rx=(i-mid)*sp,q=sq.get(o),f=fin.get(o)||[o.hx,o.hz];
  o.x=q[0];o.z=q[1];o.vx=o.vz=0;o.fx=0;o.fz=-1;if(o.g)o.g.visible=true;
  maxD=Math.max(maxD,Math.hypot(f[0]-rx,f[1]-rz));
  {const L1=Math.max(0,q[1]-ex),L2=Math.hypot(rx-q[0],rz-ex);maxT=Math.max(maxT,(L1+L2)/WV);introTargets.push({p:o,rowX:rx,rowZ:rz,finalX:f[0],finalZ:f[1],qx:q[0],qz:q[1],ex:ex,L1:L1,L2:L2,WV:WV})}
 });
 IT0=maxT+.8;IT1=IT0+4.5;IT2=IT1+Math.min(14,Math.max(6,maxD/3.6+.6));
}
const shSkipOrig=skipIntro;
skipIntro=function(){introTargets.forEach(o=>{if(o.p.g)o.p.g.visible=true});shSkipOrig()};
function shBallInertia(dt){
 if(!CUT)return;
 ball.vy-=22*dt;ball.x+=ball.vx*dt;ball.y=Math.max(.4,ball.y+ball.vy*dt);ball.z+=ball.vz*dt;
 const dr=Math.exp(-1.7*dt);ball.vx*=dr;ball.vz*=dr;
 if(ball.y<=.4){ball.y=.4;ball.vy=0;const g=Math.exp(-2.8*dt);ball.vx*=g;ball.vz*=g}
 ball.x=Math.max(-HW-9,Math.min(HW+9,ball.x));ball.z=Math.max(-HH-9,Math.min(HH+9,ball.z));
}
const shCutOrig=cutTick;
cutTick=function(dt){shBallInertia(dt);shCutOrig(dt)};
const shStartOrig=startGame;
startGame=function(){setFieldSize(nT);return shStartOrig.apply(this,arguments)};
const shBtnOrig=btn;
btn=function(b,down){
 if(b==='pass'||b==='fwd'||b==='lob'){
  const ok=st==='play'&&!PEN&&!CUT&&!SP&&lastTch!==1;
  if(down){if(ok){if(!charging){charging=true;charge=0;shPassKind=b}return}}
  else if(shPassKind===b){shPassKind='';charging=false;const c=Math.min(charge,1);charge=0;if(ok)shAimedPass(act,b,c);return}
 }
 if(b==='shoot'&&down)shPassKind='';
 shBtnOrig(b,down);
};


function mk(t,x,z,role){const g=human(role?TC[t]:TK[t],t?0x222222:0xffffff,TC[t],SK[Math.random()*4|0],HR[Math.random()*4|0]);S.add(g);return{g,t,role,off:(t?-x:x)+6,hx:x,hz:z,x,z,vx:0,vz:0,fx:t?-1:1,fz:0,cool:0,ph:Math.random()*6,dv:-1,hold:0,sv:0,th:false,err:0,dd:1,dzt:0}}
const RF={g:human(0xb6ff00,0x111111,0x111111,0xd9a273,0x1a1208),x:-4,z:8,vx:0,vz:0,fx:0,fz:-1,ph:0,isRef:1};S.add(RF.g);
function pose(o,dt){const u=o.g.userData,s=Math.hypot(o.vx,o.vz),a=Math.min(s/7,1);o.ph+=s*dt*1.6;const w=Math.sin(o.ph)*a*.9;
 u.lL.rotation.x=w;u.lR.rotation.x=-w;u.aL.rotation.x=-w*.8;u.aR.rotation.x=w*.8;let y=0;if(st==='intro'&&introT>=IT0&&introT<IT1){u.aL.rotation.x=-.95;u.aR.rotation.x=-.25;}
 if(o.cool>.15)u.lR.rotation.x=-1.2;
 if(pause>0){if(o.isRef)u.aR.rotation.x=-2.8;else if(o.t===lastT){u.aL.rotation.x=u.aR.rotation.x=-2.8;y=Math.abs(Math.sin(tt*9))*.35}}
 if(SP&&SP.p===o&&SP.type==='aut')u.aL.rotation.x=u.aR.rotation.x=-3.3;if(o.isRef&&CUT&&CUT.card)u.aR.rotation.x=-2.9;if(o.isAssistant&&o.flagRaised)u.aR.rotation.x=-2.95;u.head.rotation.x=o.look||0;let tz=0,pt=0;
 if(o.dv>=0){const v=o.dv,k=v<.45?v/.45:v<1.1?1:Math.max(0,1-(v-1.1)/.4);tz=1.4*k*o.dd*Math.sign(o.fx||1);if(v<.45){y=Math.sin(v/.45*Math.PI)*.7;u.aL.rotation.x=u.aR.rotation.x=-2.8}else if(v<1.1){y=.1;u.aL.rotation.x=u.aR.rotation.x=-2.8}}
 if(o.sv>0){u.aL.rotation.x=u.aR.rotation.x=-2.6;y=Math.max(y,Math.sin(o.sv*9)*.25)}
 if(o.sl>0){const k=o.sl>.55?1:o.sl/.55;pt=-1.2*k;y=Math.max(y,.2*k);u.lL.rotation.x=u.lR.rotation.x=-1.3*k;u.aL.rotation.x=u.aR.rotation.x=1.3*k}
 if(o.reactT>0){o.reactT-=dt;const rr=o.react||0;if(rr===0){u.aL.rotation.x=-2.5;u.aR.rotation.x=-2.5}else if(rr===1){u.aR.rotation.x=-2.9;u.aL.rotation.x=.9}else if(rr===2){u.aL.rotation.x=-2.7;u.aR.rotation.x=.7}else if(rr===3){u.aL.rotation.x=.5;u.aR.rotation.x=.5}else if(rr===4){u.aR.rotation.x=-1.8;u.aL.rotation.x=-1.2}else{u.aL.rotation.x=-2.8;u.aR.rotation.x=1.2}o.headTurn=Math.sin(tt*8)*.12;u.head.rotation.y=o.headTurn||0}else{u.head.rotation.y=0}if(o.look)pt=Math.max(pt,.25);if(CUT&&CUT.ph==='walk'&&CUT.p===o)pt=0;if(o.fall>0){const f=o.fall,k=f>1.2?Math.min(1,(1.9-f)/.35):f>.45?1:f/.45;pt=-1.35*k;y=Math.max(y,.12*k);u.lL.rotation.x=-.5*k;u.lR.rotation.x=.4*k;u.aL.rotation.x=-1*k;u.aR.rotation.x=-.6*k}
 o.g.position.set(o.x,y,o.z);o.g.rotation.set(pt,Math.atan2(o.fx,o.fz),tz);if(u.shadow){u.shadow.rotation.x=-Math.PI/2-pt;u.shadow.position.y=.025-y}}
function makeAssistant(side){
 const g=human(0xff8c00,0x171717,0xff8c00,0xd9a273,0x1a1208,{style:1});
 const o={g,x:0,z:side*(HH+1.3),vx:0,vz:0,fx:0,fz:-side,ph:0,isAssistant:true,side,flagRaised:false};
 g.scale.setScalar(.88);S.add(g);
 const flag=new THREE.Group();
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.82,8),new THREE.MeshStandardMaterial({color:0xf4f4f4,roughness:.6}));
 pole.position.set(0,-.39,0);flag.add(pole);
 for(let row=0;row<3;row++)for(let col=0;col<4;col++){
  const tile=new THREE.Mesh(new THREE.BoxGeometry(.15,.14,.045),new THREE.MeshStandardMaterial({color:(row+col)%2?0xffe600:0xff8c00,roughness:.7}));
  tile.position.set(.1+col*.15,-.73+row*.14,.025);flag.add(tile);
 }
 flag.position.set(0,-.58,.035);g.userData.aR.add(flag);g.userData.assistantFlag=flag;flag.visible=false;
 return o;
}
const ARs=[makeAssistant(-1),makeAssistant(1)];
let OFF=null,OUTWAIT=null;
let P=[],lastT=-1,tt=0,lastTch=-1,lock=-1,lockT=0,netd=0,SP=null,sprint=false,pressT=0,gkOutT=0,swLock=0,outCd=0,offsidePlayers=new Set(),offsideLineX=0;const FM={2:[[-42.3,0,0],[-14,0,2]],3:[[-42.3,0,0],[-25,-6,1],[-10,8,3]],5:[[-42.3,0,0],[-26,-14,1],[-26,14,1],[-9,-9,3],[-9,9,3]],11:[[-42.3,0,0],[-31,-18,1],[-31,-6,1],[-31,6,1],[-31,18,1],[-18,-20,2],[-18,-7,2],[-18,7,2],[-18,20,2],[-7,-7,3],[-7,7,3]]};
function hs(str){let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return h}
function faceFor(p){const h=hs(p.playerName||'x'),SKT=[0xf6d3b5,0xf1c9a5,0xd9a273,0xc08a5a,0xa8734a,0x7a4f32,0x5a3a26],HRT=[0x1a1208,0x2b1a0e,0x3b2412,0x6b4423,0xc9a24a,0x9a4a20,0x777777];
 const o={style:(h>>>4)%5,beard:(h>>>9)%4===0,band:(h>>>12)%6===0,bandCol:[0xffe600,0xff2bd6,0x00e5ff,0xffffff][(h>>>15)%4],num:Math.min(P.filter(q=>q.t===p.t).indexOf(p)+1,11),numCol:p.role?0xffffff:0x111111,gk:p.role===0,boot:[0x111111,0xffffff,0xff7a00,0x00c2ff][(h>>>20)%4]};
 S.remove(p.g);p.g=human(p.role?TC[p.t]:TK[p.t],p.t?0x222222:0xffffff,TC[p.t],SKT[h%7],HRT[(h>>>3)%7],o);S.add(p.g);p.g.scale.setScalar((.95+((h>>>18)%11)/100)*HUMAN_SCALE);applyShannon(p)}
function build(n){setFieldSize(n);P.forEach(p=>S.remove(p.g));P=[];[0,1].forEach(t=>{const side=t?-1:1;FM[n].forEach(f=>P.push(mk(t,f[0]*side*FIELD_SCALE*1.25,f[1]*FIELD_SCALE*1.25,f[2])))});P.forEach(p=>{const club=p.t===0?teamName:opponentName;const names=squads[club]||['Captain','Forward','Midfielder','Defender','Goalkeeper'];const ix=P.filter(q=>q.t===p.t).indexOf(p);p.playerName=names[Math.min(ix,names.length-1)]||club+' player';faceFor(p)});act=P.find(p=>p.t===0&&p.role)||P[0]}
const ar=flat(new THREE.RingGeometry(.8,1,24),new THREE.MeshBasicMaterial({color:0xffe600}),0,.05,0);
const dirArrow=new THREE.Group();
const dirMat=new THREE.MeshBasicMaterial({color:0xffe45c,transparent:true,opacity:.92,depthWrite:false});
const dirStem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.72,8),dirMat);
dirStem.rotation.x=Math.PI/2;dirStem.position.z=.28;
const dirHead=new THREE.Mesh(new THREE.ConeGeometry(.16,.34,10),dirMat);
dirHead.rotation.x=Math.PI/2;dirHead.position.z=.78;
dirArrow.add(dirStem,dirHead);dirArrow.visible=false;S.add(dirArrow);
let st='menu',score=[0,0],time=120,totalTime=120,half=1,halfElapsed=0,halftimePaths=[],aiSpd=5.6,act=null,nT=3,pause=0,charge=0,charging=false,ac,introT=0,introTargets=[];
let soundOn=true,cameraZoom=0,layoutSwapped=false;const teamDir=t=>(t===0?1:-1)*(half===2?-1:1);
let tournamentOn=false,teamName='Real Madrid',roundNo=1,tourMatch=0,opponentName='Barcelona';const tourOpponents=['Barcelona','Manchester City','Bayern Munich'];
const squads={
'Real Madrid':['Thibaut Courtois','Kylian Mbappé','Vinícius Júnior','Jude Bellingham','Federico Valverde','Rodrygo','Eduardo Camavinga','Aurélien Tchouaméni','Antonio Rüdiger','Éder Militão','Dean Huijsen'],
'Barcelona':['Joan García','Lamine Yamal','Pedri','Raphinha','Frenkie de Jong','Gavi','Pau Cubarsí','Alejandro Balde','Jules Koundé','Dani Olmo','Robert Lewandowski'],
'Manchester City':['Gianluigi Donnarumma','Erling Haaland','Phil Foden','Rayan Cherki','Jérémy Doku','Rodri','Bernardo Silva','Tijjani Reijnders','Rúben Dias','Joško Gvardiol','Rayan Aït-Nouri'],
'Manchester United':['Senne Lammens','Bruno Fernandes','Bryan Mbeumo','Matheus Cunha','Amad Diallo','Casemiro','Mason Mount','Matthijs de Ligt','Lisandro Martínez','Luke Shaw','Benjamin Šeško'],
'Liverpool':['Alisson Becker','Mohamed Salah','Virgil van Dijk','Florian Wirtz','Alexander Isak','Cody Gakpo','Dominik Szoboszlai','Ryan Gravenberch','Ibrahima Konaté','Jeremie Frimpong','Hugo Ekitike'],
'Arsenal':['David Raya','Bukayo Saka','Declan Rice','Martin Ødegaard','Viktor Gyökeres','Gabriel Martinelli','Kai Havertz','Mikel Merino','William Saliba','Gabriel Magalhães','Ben White'],
'Chelsea':['Robert Sánchez','Cole Palmer','Enzo Fernández','Moisés Caicedo','Reece James','Pedro Neto','João Pedro','Nicolas Jackson','Levi Colwill','Marc Cucurella','Malo Gusto'],
'Bayern Munich':['Manuel Neuer','Harry Kane','Jamal Musiala','Michael Olise','Luis Díaz','Joshua Kimmich','Leon Goretzka','Serge Gnabry','Dayot Upamecano','Kim Min-jae','Alphonso Davies'],
'Borussia Dortmund':['Gregor Kobel','Serhou Guirassy','Julian Brandt','Karim Adeyemi','Nico Schlotterbeck','Felix Nmecha','Marcel Sabitzer','Maximilian Beier','Waldemar Anton','Niklas Süle','Julien Duranville'],
'Paris Saint-Germain':['Matvey Safonov','Ousmane Dembélé','Khvicha Kvaratskhelia','Désiré Doué','Vitinha','João Neves','Warren Zaïre-Emery','Bradley Barcola','Achraf Hakimi','Marquinhos','Nuno Mendes'],
'Juventus':['Michele Di Gregorio','Dušan Vlahović','Kenan Yıldız','Teun Koopmeiners','Manuel Locatelli','Weston McKennie','Francisco Conceição','Andrea Cambiaso','Gleison Bremer','Pierre Kalulu','Lloyd Kelly'],
'Inter':['Yann Sommer','Lautaro Martínez','Marcus Thuram','Nicolò Barella','Hakan Çalhanoğlu','Federico Dimarco','Denzel Dumfries','Henrikh Mkhitaryan','Alessandro Bastoni','Benjamin Pavard','Francesco Acerbi'],
'AC Milan':['Mike Maignan','Rafael Leão','Christian Pulisic','Santiago Giménez','Tijjani Reijnders','Youssouf Fofana','Ruben Loftus-Cheek','Samuel Chukwueze','Fikayo Tomori','Theo Hernández','Malick Thiaw'],
'Napoli':['Alex Meret','Romelu Lukaku','Scott McTominay','Khvicha Kvaratskhelia','Stanislav Lobotka','Matteo Politano','Frank Anguissa','Giovanni Di Lorenzo','Alessandro Buongiorno','Amir Rrahmani','Leonardo Spinazzola'],
'Atletico Madrid':['Jan Oblak','Julián Álvarez','Antoine Griezmann','Alexander Sørloth','Koke','Marcos Llorente','Rodrigo De Paul','Pablo Barrios','José Giménez','Robin Le Normand','Nahuel Molina']
};
const keys={},joy={x:0,y:0},cam={tx:0,tz:0};
function beep(f,d){if(!ac||!soundOn)return;try{const t0=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
 if(f>=1100){o.type='sine';o.frequency.value=f;const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=28;lg.gain.value=60;l.connect(lg);lg.connect(o.frequency);l.start(t0);l.stop(t0+d);g.gain.setValueAtTime(.09,t0)}
 else{o.type='square';o.frequency.value=f;g.gain.value=.05}
 o.connect(g);g.connect(ac.destination);o.start(t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.stop(t0+d)}catch(e){}}
function thump(v){if(!ac||!soundOn)return;try{const t0=ac.currentTime,n=ac.sampleRate*.12|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=260+v*14;const g=ac.createGain();g.gain.value=Math.min(.9,.25+v/40);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t0)}catch(e){}}
let amb=null;function ambStart(){if(!ac||amb)return;try{const n=ac.sampleRate*2|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=500;f.Q.value=.4;const g=ac.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();amb=g}catch(e){}}
const FXN=800,fxP=new Float32Array(FXN*3),fxC=new Float32Array(FXN*3),fxV=new Float32Array(FXN*3),fxL=new Float32Array(FXN);let fxI=0,fireT=0,shake=0;
for(let i=0;i<FXN;i++)fxP[i*3+1]=-100;
const fxG=new THREE.BufferGeometry();fxG.setAttribute('position',new THREE.BufferAttribute(fxP,3));fxG.setAttribute('color',new THREE.BufferAttribute(fxC,3));
const fxM=new THREE.Points(fxG,new THREE.PointsMaterial({size:.5,vertexColors:true,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending}));fxM.frustumCulled=false;S.add(fxM);
function fxEmit(x,y,z,vx,vy,vz,life,c){const i=fxI++%FXN;fxP[i*3]=x;fxP[i*3+1]=y;fxP[i*3+2]=z;fxV[i*3]=vx;fxV[i*3+1]=vy;fxV[i*3+2]=vz;fxL[i]=life;fxC[i*3]=(c>>16&255)/255;fxC[i*3+1]=(c>>8&255)/255;fxC[i*3+2]=(c&255)/255}
function fxBurst(x,y,z,n,sp,c,life,up){for(let k=0;k<n;k++){const a=Math.random()*6.283,b=Math.random()*3.14,r=sp*(.4+Math.random()*.6);fxEmit(x,y,z,Math.cos(a)*Math.sin(b)*r,Math.abs(Math.cos(b))*r*(up?1:.2)+(up?1.5:0),Math.sin(a)*Math.sin(b)*r,life*(.6+Math.random()*.6),c)}}
function fxGoal(t){const sd=teamDir(t),pal=[0xff2bd6,0x00e5ff,0xffe600,0xffffff,0x19c37d];for(let k=0;k<170;k++)fxEmit(sd*HW,1.2+Math.random()*2.5,(Math.random()-.5)*GW*2,-sd*Math.random()*7,6+Math.random()*9,(Math.random()-.5)*12,2.4,pal[k%5]);fireT=4.5;shake=1;const f=$('flash');f.style.opacity=.5;setTimeout(()=>{f.style.opacity=0},70)}
function popMsg(){const m=$('msg');m.style.animation='none';void m.offsetWidth;m.style.animation='pop .55s ease-out'}
function fxStep(dt){
 for(let i=0;i<FXN;i++){if(fxL[i]<=0){fxP[i*3+1]=-100;continue}fxL[i]-=dt;const k=1-1.1*dt;fxV[i*3]*=k;fxV[i*3+2]*=k;fxV[i*3+1]-=8*dt;fxP[i*3]+=fxV[i*3]*dt;fxP[i*3+1]+=fxV[i*3+1]*dt;fxP[i*3+2]+=fxV[i*3+2]*dt;if(fxP[i*3+1]<.05){fxP[i*3+1]=.05;fxV[i*3+1]*=-.3}}
 fxG.attributes.position.needsUpdate=fxG.attributes.color.needsUpdate=true;
 if(fireT>0){fireT-=dt;if(Math.random()<dt*3.2){const x=(Math.random()-.5)*FW*.8,z=-HH-12-Math.random()*8,c=[0xff2bd6,0x00e5ff,0xffe600,0xffffff,0x19c37d][Math.random()*5|0];fxBurst(x,16+Math.random()*10,z,60,10,c,1.6,0)}}
 if(amb)amb.gain.value=st==='play'?.025+Math.min(.05,Math.hypot(ball.vx,ball.vz)*.0016)+(crowdT>0?.05:0):0}
const trN=14,trP=new Float32Array(trN*3),trG=new THREE.BufferGeometry();trG.setAttribute('position',new THREE.BufferAttribute(trP,3));const trL=new THREE.Line(trG,new THREE.LineBasicMaterial({color:0x66f6ff,transparent:true,opacity:.75}));trL.frustumCulled=false;S.add(trL);let trT=0;
function trailStep(dt){const sp=Math.hypot(ball.vx,ball.vy,ball.vz);if(sp>11&&!netd){trT+=dt;if(trT>.012){trT=0;trP.copyWithin(3,0,trN*3-3);trP[0]=ball.x;trP[1]=ball.y;trP[2]=ball.z}trL.visible=true}else{trL.visible=false;for(let i=0;i<trN;i++){trP[i*3]=ball.x;trP[i*3+1]=ball.y;trP[i*3+2]=ball.z}}trG.attributes.position.needsUpdate=true}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
addEventListener('keydown',e=>{if(e.repeat)return;if(st==='intro'&&e.code==='Space'){skipIntro();e.preventDefault();return}if(st==='halftime'&&e.code==='Space'){skipHalftime();e.preventDefault();return}if(st==='replay'&&e.code==='Space'){skipAny();e.preventDefault();return}keys[e.code]=1;const m={Space:'shoot',KeyE:'pass',KeyR:'fwd',KeyQ:'lob',ShiftLeft:'run',ShiftRight:'run'}[e.code];if(m){btn(m,true);e.preventDefault()}if(e.code==='KeyP'||e.code==='Escape')togglePause()});
addEventListener('keyup',e=>{keys[e.code]=0;const m={Space:'shoot',ShiftLeft:'run',ShiftRight:'run'}[e.code];if(m)btn(m,false)});
function inp(){let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x,z=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joy.y;const l=Math.hypot(x,z);return l>1?[x/l,z/l]:[x,z]}
const js=$('js'),jk=$('jk');
function jm(e){const r=js.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;jk.style.transform='translate('+x*38+'px,'+y*38+'px)'}
js.onpointerdown=e=>{js.setPointerCapture(e.pointerId);jm(e)};js.onpointermove=e=>{if(e.buttons||e.pressure)jm(e)};
js.onpointerup=js.onpointercancel=()=>{joy.x=joy.y=0;jk.style.transform=''};
$('b1').onpointerdown=()=>{charging=true};$('b1').onpointerup=()=>{if(charging){charging=false;if(st==='play')shootBall(act)}};
$('b2').onpointerdown=()=>{if(st==='play')passBall(act)};$('b3').onpointerdown=()=>{if(st==='play')passBall(act,1)};
function markOffside(kicker){if(nT<5){offsidePlayers.clear();return}
 offsidePlayers.clear();const sign=teamDir(kicker.t);
 const defenders=P.filter(q=>q.t!==kicker.t).map(q=>sign*q.x).sort((a,b)=>b-a);
 const secondLast=defenders.length>1?defenders[1]:sign*HW;
 const ballLine=sign*ball.x;offsideLineX=Math.max(ballLine,secondLast);
 P.forEach(q=>{if(q.t===kicker.t&&q!==kicker&&q.role!==0&&sign*q.x>offsideLineX+.35&&sign*q.x>0)offsidePlayers.add(q)});
}
function callOffside(p){
 if(!offsidePlayers.has(p))return false;
 const awarded=1-p.t;offsidePlayers.clear();SP=null;charging=false;charge=0;netd=0;
 ball.x=cl(p.x,-HW+3,HW-3);ball.z=cl(p.z,-HH+3,HH-3);ball.y=.4;ball.vx=ball.vy=ball.vz=0;
 freeKick(awarded,ball.x,ball.z);outCd=1.2;
 const assistant=p.z>=0?ARs[1]:ARs[0];assistant.x=cl(p.x,-HW+2,HW-2);assistant.z=assistant.side*(HH+1.3);assistant.vx=assistant.vz=0;assistant.fx=0;assistant.fz=-assistant.side;assistant.flagRaised=true;assistant.g.userData.assistantFlag.visible=true;
 P.forEach(o=>{o.vx=o.vz=0});OFF={ref:assistant,timer:0};$('msg').textContent='OFSAYD!';beep(170,.45);return true;
}
function kick(p,dx,dz,pw,lift){p.catchT=0;p.catchPlan=undefined;if(pw<=21)markOffside(p);else offsidePlayers.clear();lastTch=p.t;if(p.t===lock)lockT=0;if(SP&&SP.p===p){SP=null;outCd=.6}const l=Math.hypot(dx,dz)||1;ball.vx=dx/l*pw;ball.vz=dz/l*pw;ball.vy=lift;p.cool=.35;thump(pw);fxBurst(ball.x,.3,ball.z,Math.min(24,6+pw*.6)|0,2+pw*.12,0xffffff,.45,1);if(pw>16)shake=Math.max(shake,Math.min(.5,pw/50))}
function shootBall(p){p=kp(p);if(SP&&SP.p===p){spAct(p,'shoot');return}if(dist(p,ball)>1.8||ball.y>1.6){charge=0;return}const c=Math.min(charge,1);/* Zarba futbolchi qarab turgan aniq mo‘ljal yo‘nalishida ketadi; darvoza tomonga avtomatik og‘dirilmaydi. */const dx=p.fx, dz=p.fz; kick(p,dx,dz,12+16*c,c>.25?6+9*c:1.5+4*c);charge=0}
function passBall(p,lob,mode){p=kp(p);if(SP&&SP.p===p){spAct(p,lob?'lob':mode||'near');return}if(dist(p,ball)>1.8||ball.y>1.6)return;let best=null,bs=1e9;const fs2=teamDir(p.t);P.forEach(q=>{if(q===p||q.t!==p.t||(q.role===0&&p.role!==0))return;const d=dist(p,q),dot=((q.x-p.x)*p.fx+(q.z-p.z)*p.fz)/(d||1),sc=mode==='fwd'?(q.x-p.x)*-fs2+(d<4?99:0):d-dot*8;if(sc<bs){bs=sc;best=q}});if(mode==='fwd'&&best&&(best.x-p.x)*fs2<2)best=null;if(best){const d=dist(p,best);if(lob)kick(p,best.x+best.vx*.5-p.x,best.z+best.vz*.5-p.z,cl(d/.68,8,26),7.5);else kick(p,best.x+best.vx*.3-p.x,best.z+best.vz*.3-p.z,p.role===0?Math.min(6+d*.45,13):Math.min(8+d*.7,20),.8)}else if(mode==='fwd')kick(p,fs2,-p.z*.2,18,.8)}
function goal(t){if(SO){netd=teamDir(t);if(PEN)PEN.goal=true;crowdT=3;roar();fxGoal(t);return}PEN=null;score[t]++;lastT=t;netd=teamDir(t);pause=3.2;crowdT=4;roar();fxGoal(t);$('msg').textContent='⚽ GOL!';popMsg();beep(1200,.5);setTimeout(()=>{beep(660,.3);beep(880,.4)},250)}
function ballBounce(nx,ny,nz,restitution=.62){
 const dot=ball.vx*nx+ball.vy*ny+ball.vz*nz;
 if(dot<0){const k=(1+restitution)*dot;ball.vx-=k*nx;ball.vy-=k*ny;ball.vz-=k*nz;}
}
function collideGoalFrame(){
 let struck=false;
 for(const side of [-1,1]){
  const postX=side*HW;
  for(const postZ of [-GW,GW]){
   let dx=ball.x-postX,dz=ball.z-postZ,d=Math.hypot(dx,dz);
   if(ball.y>.15&&ball.y<3.05&&d<.46){
    if(d<.001){dx=-Math.sign(ball.vx||side);dz=-Math.sign(ball.vz||postZ);d=Math.hypot(dx,dz)||1;}
    const nx=dx/d,nz=dz/d,push=.46-d;
    ball.x+=nx*push;ball.z+=nz*push;ballBounce(nx,0,nz,.68);struck=true;
   }
  }
  if(Math.abs(ball.z)<GW+.46){
   let dx=ball.x-postX,dy=ball.y-2.6,d=Math.hypot(dx,dy);
   if(d<.46){
    if(d<.001){dx=-Math.sign(ball.vx||side);dy=-Math.sign(ball.vy||-1);d=Math.hypot(dx,dy)||1;}
    const nx=dx/d,ny=dy/d,push=.46-d;
    ball.x+=nx*push;ball.y+=ny*push;ballBounce(nx,ny,0,.64);struck=true;
   }
  }
 }
 if(struck){shake=Math.max(shake,.12);fxBurst(ball.x,Math.max(.4,ball.y),ball.z,7,2,0xffffff,.22,.3)}
}
function stepBall(dt){if(SP&&SP.type==='aut'){ball.x=SP.p.x+SP.p.fx*.35;ball.z=SP.p.z+SP.p.fz*.35;ball.y=2.35;ball.vx=ball.vy=ball.vz=0;return}
 ball.vy-=22*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
 if(!netd)collideGoalFrame();
 if(ball.y<.4){ball.y=.4;ball.vy=ball.vy<-2?-ball.vy*.5:0;const f=Math.pow(.4,dt);ball.vx*=f;ball.vz*=f}
 if(netd){const xs=ball.x*netd,net=goalNets.find(q=>q.side===netd),ND=3*FIELD_SCALE;
 if(net){const rest=HW+ND-.2,lim=rest+netSurf(net,ball.y,ball.z);
  if(xs>lim-.02){const vin=ball.vx*netd;if(vin>1.2&&!(net.cd>0))netHit(net,vin,ball.y,ball.z);ball.x=netd*lim;if(vin>0)ball.vx=-netd*Math.min(vin*.06,.7);ball.vy*=Math.pow(.02,dt);ball.vz*=Math.pow(.05,dt)}}
 if(xs<HW+.3){ball.x=netd*(HW+.3);ball.vx=Math.abs(ball.vx)*.18*netd}
 if(Math.abs(ball.z)>GW-.2){const vz=Math.abs(ball.vz);ball.z=Math.sign(ball.z)*(GW-.2);ball.vz=-Math.sign(ball.z)*vz*.1;ball.vx*=.7;if(net&&vz>2&&!(net.cd>0))netHit(net,vz*.6,ball.y,ball.z)}
 if(ball.y>2.5){const vy=Math.abs(ball.vy);ball.y=2.5;ball.vy=-vy*.1;if(net&&vy>2&&!(net.cd>0))netHit(net,vy*.6,ball.y,ball.z)}
}else if(outCd<=0&&Math.abs(ball.z)>HH+.3)out('aut');
 if(!netd&&Math.abs(ball.x)>HW){
  if(Math.abs(ball.z)<GW&&ball.y<2.6){if(Math.abs(ball.x)>HW+.3&&pause<=0){const rightGoalScorer=teamDir(0)>0?0:1;goal(ball.x>0?rightGoalScorer:1-rightGoalScorer);}if(Math.abs(ball.x)>HW+3*FIELD_SCALE){ball.x=Math.sign(ball.x)*(HW+3*FIELD_SCALE);ball.vx*=-.1}}
  else if(outCd<=0)out('end')}
}
function move(p,tx,tz,spd,dt){const k=Math.min(1,dt*8);p.vx+=(tx*spd-p.vx)*k;p.vz+=(tz*spd-p.vz)*k;p.x=cl(p.x+p.vx*dt,-HW-1,HW+1);p.z=cl(p.z+p.vz*dt,-HH,HH);const s=Math.hypot(p.vx,p.vz);if(s>.5){p.fx=p.vx/s;p.fz=p.vz/s}}
function goTo(p,x,z,spd,dt){const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||1,k=d<.5?0:Math.min(1,d/2);move(p,dx/d*k,dz/d*k,spd,dt)}
function touch(p,dt){if(p.cool>0){p.cool-=dt;return}
 if(dist(p,ball)<1.1&&offsidePlayers.has(p)&&ball.y<1.5){callOffside(p);return}
 if(dist(p,ball)<1.1&&ball.y<1&&!(lockT>0&&p.t!==lock)&&!(SP&&p!==SP.p)){lastTch=p.t;ball.vx=p.vx+(p.x+p.fx*.9-ball.x)*10;ball.vz=p.vz+(p.z+p.fz*.9-ball.z)*10}}
const ZN={1:[.07,.46],2:[.30,.70],3:[.54,.95]};
function prog(x,t){return (x+teamDir(t)*HW)*teamDir(t)/FW}
function zx(f,t){return (-teamDir(t)*HW)+teamDir(t)*f*FW}
function inZone(p){const z=ZN[p.role],f=prog(ball.x,p.t);return f>=z[0]-.07&&f<=z[1]+.07}
function ai(p,dt,ch){
 const own=-teamDir(p.t)*HW,foe=-own,sg=Math.sign(foe),d=dist(p,ball),has=d<1.4&&ball.y<1.3&&p.cool<=0&&!SP;
 if(lockT>0&&lock!==p.t&&p.role){if(d<5.5)goTo(p,ball.x+(p.x-ball.x)/(d||1)*6.2,ball.z+(p.z-ball.z)/(d||1)*6.2,aiSpd+1.5,dt);else move(p,0,0,0,dt);return}
 if(p.role===0){gk(p,dt);return}
 const FS=FIELD_SCALE,zn=ZN[p.role],w=p.wp||(p.wp={a:Math.random()*6.28,b:Math.random()*6.28,f:.35+Math.random()*.55,k:.86+Math.random()*.26});
 const lo=zx(zn[0],p.t),hi=zx(zn[1]+.04,p.t),xmin=Math.min(lo,hi),xmax=Math.max(lo,hi),cx=v=>cl(v,xmin,xmax);
 const att=lastTch===p.t,fb=cl(prog(ball.x,p.t),0,1),spd=aiSpd*w.k;
 if(has){
  const f=prog(p.x,p.t),near=Math.abs(p.x-foe)<22*FS;
  if(p.role>=2&&near){kick(p,foe-p.x,(Math.random()-.5)*(2+(8-aiSpd)*2.2)-p.z,21,1+Math.random()*3);return}
  if(p.role>=2&&f>.48&&f<.88&&Math.abs(p.z)<GW*5&&Math.random()<.075){shootBall(p);return}
  if(f>zn[1]-.03||(Math.random()<.05&&P.some(q=>q.t!==p.t&&dist(q,p)<2.6))){passBall(p,0,'fwd');return}
  goTo(p,cx(foe),p.z*.7+Math.sin(tt*w.f+w.a)*3*FS,spd*.95,dt);return}
 if(p===ch){
  // To‘pga bitta aniq ta’qibchi boradi; sinusli yonlama yurish to‘xtatiladi.
  const lead=Math.min(.42,Math.hypot(ball.vx,ball.vz)*.025);
  const tx=cl(ball.x+ball.vx*lead,-HW+1,HW-1),tz=cl(ball.z+ball.vz*lead,-HH+1,HH-1);
  goTo(p,tx,tz,spd*1.12,dt);return
 }
 let tf=zn[0]+(zn[1]-zn[0])*fb+(att?.05:-.04);tf=cl(tf,zn[0],zn[1]);
 const tx=zx(tf,p.t)+Math.sin(tt*w.f+w.a)*.8*FS,tz=cl(p.hz+(ball.z-p.hz)*(p.role===2?.42:.30)+Math.sin(tt*w.f*.8+w.b)*1.0*FS,-HH+2,HH-2);
 goTo(p,cx(tx),tz,spd*(.65+Math.min(.35,dist(p,{x:tx,z:tz})/14)),dt)}
function kp(p){const k=P.find(q=>q.t===0&&q.role===0);return p===act&&k&&((dist(k,ball)<.82&&ball.y<.72)||k.holding)&&dist(p,ball)>1.8?k:p}
function contact(p,R,sg){
 if((lockT>0&&p.t!==lock)||p.cool>0||ball.y>2.7||Math.hypot(ball.x-p.x,ball.z-p.z)>R)return;
 const sp=Math.hypot(ball.vx,ball.vy,ball.vz);
 if(ball.y<.85&&sp<10){lastTch=p.t;ball.vx=p.vx+(p.x+p.fx*.9-ball.x)*10;ball.vz=p.vz+(p.z+p.fz*.9-ball.z)*10;return}
 if(ball.vx*sg>=0&&sp<4)return;
 lastTch=p.t;p.cool=.4;p.sv=.35;{const pl=p.catchPlan!==undefined?p.catchPlan:Math.random()<.8;p.catchPlan=undefined;if(pl&&!PEN&&ball.y<2.5&&sp<34){p.holding=true;p.catchT=p===act?5:(p.blockPlan?2.6:1.5);p.catchKind=ball.y>1.7?'hi':ball.y>.9?'mid':'low';p.cool=0;ball.vx=ball.vy=ball.vz=0;lock=p.t;lockT=Math.max(lockT,p.catchT+.4);beep(300,.1);return}}const sd=ball.z>p.z?1:-1;
 if(Math.random()<.3){const og=-sg,sdn=ball.z>=0?1:-1,tc=Math.max(.15,(HW+.4-Math.abs(ball.x))/7);ball.vx=og*7;ball.vz=sdn*Math.min(22,Math.max(6,(5.3-Math.abs(ball.z))/tc+1));ball.vy=3}else{ball.vx=sg*(8+Math.random()*5);ball.vz=sd*(3+Math.random()*5);ball.vy=ball.y<.85?2:5}beep(300,.1);thump(14);fxBurst(ball.x,ball.y,ball.z,14,5,0xffe600,.5,1)}
function gkGroundPass(p,attack){
 const mates=P.filter(q=>q.t===p.t&&q!==p&&q.role!==0);
 let best=null,bestScore=1e9;
 for(const q of mates){const dx=(q.x-p.x)*attack,dz=q.z-p.z,d=Math.hypot(dx,dz);if(dx<-.5)continue;const score=d+Math.abs(dz)*.45;if(score<bestScore){best=q;bestScore=score}}
 if(best){const dx=best.x+best.vx*.25-p.x,dz=best.z+best.vz*.25-p.z; p.fx=attack;p.fz=0;kick(p,dx,dz,cl(Math.hypot(dx,dz)*1.05+2,7,16),.65)}
 else{p.fx=attack;p.fz=0;kick(p,attack,0,11,.55)}
}
function gk(p,dt){
 const attack=teamDir(p.t),sg=attack,kv=p.t?aiSpd+1.5:7.4,sp=Math.hypot(ball.vx,ball.vz);
 if(p.cool>0)p.cool-=dt;p.sv=Math.max(0,p.sv-dt);p.saveCd=Math.max(0,(p.saveCd||0)-dt);
 if(p.catchT>0||p.kp){if(p.catchT>0)p.catchT-=dt;if(p.dv>=0){p.dv+=dt;if(p.dv>1.5)p.dv=-1}p.vx=p.vz=0;ball.vx=ball.vy=ball.vz=0;if(p.kp){const k=p.kp;k.t+=dt;if(k.t>=k.delay){p.kp=null;p.holding=false;p.blockPlan=false;shKickOrig(p,k.dx,k.dz,k.pw,k.lift)}}else{ball.x=p.x+p.fx*.5;ball.z=p.z;ball.y=p===act?.62:1.05;if(p.catchT<=0){p.catchT=0;{const ms=P.filter(q=>q.t===p.t&&q.role&&(q.x-p.x)*attack>-3).sort((a,b)=>dist(a,p)-dist(b,p)),q=ms[0];if(q&&dist(p,q)<24)kick(p,q.x-p.x,q.z-p.z,Math.min(6+dist(p,q)*.45,13),.8);else if(q&&dist(p,q)<44)kick(p,q.x-p.x,q.z-p.z,Math.min(dist(p,q)*.6,24),5.5);else kick(p,attack,-p.z*.12,20,6)}}}return}
 if(p.dv>=0){p.dv+=dt;if(p.dv<.45){const dz=p.dzt-p.z;if(Math.abs(dz)>.15)p.z+=Math.sign(dz)*Math.min(Math.abs(dz),9*dt)}p.vx=p.vz=0;contact(p,p.dv<.55?2.1:p.dv<1?1.45:0,sg);if(p.dv>1.5)p.dv=-1;return}
 // AI darvozabon to‘pning darvozaga yetib boradigan nuqtasini hisoblab, zarba bo‘lsa sakrab tashlanadi.
 if(p!==act){p.userCtl=false;
  const ownGoal=p.hx,goalDist=Math.abs(ball.x-ownGoal),toward=(p.t===0?ball.vx<-.8:ball.vx>.8);
  const eta=toward?Math.abs((ownGoal-ball.x)/(ball.vx||1)):99;
  const predictedZ=ball.z+ball.vz*Math.max(0,Math.min(eta,1.4));
  const saveZ=cl(predictedZ,-GW+0.35,GW-0.35),offset=saveZ-p.z;
  if(p.saveCd<=0&&toward&&sp>11&&eta>.02&&eta<1.15&&goalDist<17&&Math.abs(saveZ)<GW+.75&&ball.y>.12&&(ball.y+ball.vy*eta-11*eta*eta)<1.9){
   p.dzt=cl(saveZ,-4.2,4.2);p.dd=Math.sign(offset||((ball.z-p.z)||1));p.dv=0;p.saveCd=1.25;p.sv=.45;
  }
  const homeZ=cl(ball.z*.72,-4.2,4.2),dx=p.hx-p.x,dz=homeZ-p.z,d=Math.hypot(dx,dz);
  p.x=cl(p.x,p.hx-1.8*FIELD_SCALE,p.hx+1.8*FIELD_SCALE);p.z=cl(p.z,-GW*2.1,GW*2.1);
  if(d>.12){const step=Math.min(d,kv*dt);p.x+=dx/d*step;p.z+=dz/d*step;p.vx=dx/d*kv;p.vz=dz/d*kv;}
  else{p.x=p.hx;p.z=homeZ;p.vx=p.vz=0;}
  p.fx=attack;p.fz=0;
  contact(p,1.35,sg);return;
 }
 // Darvozabon faqat to‘p oyog‘iga kelganda boshqaruvga o‘tadi; aks holda AI darvozani qo‘riqlaydi.
 if(!p.userCtl&&(dist(p,ball)>.82||ball.y>.72)){p.hold=0;const ownGoal=p.hx,homeZ=cl(ball.z*.45,-3.8,3.8),dx=ownGoal-p.x,dz=homeZ-p.z,d=Math.hypot(dx,dz);
  p.x=cl(p.x,p.hx-1.8*FIELD_SCALE,p.hx+1.8*FIELD_SCALE);p.z=cl(p.z,-GW*2.1,GW*2.1);if(d>.12){const step=Math.min(d,kv*dt);p.x+=dx/d*step;p.z+=dz/d*step;p.vx=dx/d*kv;p.vz=dz/d*kv}else{p.vx=p.vz=0}p.fx=attack;p.fz=0;return}
 p.userCtl=true;const [gx,gz]=inp();move(p,gx,gz,kv,dt);contact(p,1.45,sg);
 const opponentNear=P.some(q=>q.t!==p.t&&dist(q,p)<3.2);
 if(dist(p,ball)<1.15&&ball.y<.85&&opponentNear&&p.cool<=0){const away=attack; p.fx=away;p.fz=0;kick(p,away,cl((ball.z-p.z)*1.3,-7,7),15,2);p.hold=0;p.cool=1.1;}
 else if(dist(p,ball)<1.15&&ball.y<.85&&sp<10){p.hold+=dt;if(p.hold>.9){kick(p,attack*12,cl((ball.z-p.z)*1.2,-8,8),18,3);p.hold=0}}else p.hold=0;
}
function throwBall(p,mode){
 const fs2=teamDir(p.t);let best=null,bs=1e9;
 P.forEach(q=>{if(q===p||q.t!==p.t||q.role===0)return;const d=dist(p,q),dot=((q.x-p.x)*p.fx+(q.z-p.z)*p.fz)/(d||1),sc=mode==='fwd'?-(q.x-p.x)*fs2:d-dot*6;if(sc<bs){bs=sc;best=q}});
 const lift=mode==='lob'?7:mode==='shoot'?5:3.5;
 if(best&&mode!=='shoot'){const d=dist(p,best);kick(p,best.x+best.vx*.4-p.x,best.z+best.vz*.4-p.z,cl(mode==='lob'?d/.64:d*1.1+3,7,22),lift)}
 else kick(p,p.fx,p.fz,17,lift)}
function spAct(p,m){if(SP.type==='aut')throwBall(p,m);else if(!SP.run){SP.run=true;SP.mode=m}}
function spTick(dt){if(!SP)return;const p=SP.p;SP.timer+=dt;
 if(SP.type==='aut'){if(SP.timer>(p.t?2.2:7))throwBall(p,'near');return}
 if(!SP.run&&SP.timer>(SP.gk?.18:(p.t?2.4:7))){SP.run=true;SP.mode=p.t?(Math.random()<.65?'lob':'near'):'lob'}
 if(SP.run&&dist(p,ball)<.9){const m=SP.mode,hu=p.t===0&&SP.type==='cor',ax=SP.fx,az=SP.fz,cc=SP.c||0;SP=null;if(hu){kick(p,ax,az,({shoot:12+16*cc,lob:21,fwd:19,near:15})[m]||15,({shoot:cc>.25?6+9*cc:1.5+4*cc,lob:7.5,fwd:.9,near:.9})[m]||.9)}else if(m==='shoot')shootBall(p);else passBall(p,m==='lob'?1:0,m)}}
function spMove(p,dt){
 if(SP.type==='cor'&&!SP.run&&p.t===0){const [ax,az]=inp();if(Math.hypot(ax,az)>.2){const a0=Math.atan2(SP.fz,SP.fx);let d=Math.atan2(az,ax)-a0;d=Math.atan2(Math.sin(d),Math.cos(d));const na=a0+Math.max(-1.3*dt,Math.min(1.3*dt,d));SP.fx=Math.cos(na);SP.fz=Math.sin(na)}}
 if(SP.type==='cor'&&SP.run){const dx=ball.x-p.x,dz=ball.z-p.z,d=Math.hypot(dx,dz)||1;p.vx=dx/d*7.5;p.vz=dz/d*7.5;p.x+=p.vx*dt;p.z+=p.vz*dt;p.fx=dx/d;p.fz=dz/d;return}
 p.vx=p.vz=0}
function carrier(p){return P.filter(q=>q.t!==p.t).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]}
function humanMove(p,dt){const[x,z]=inp();
 if(p.sl>0){const k=p.sl>.55?1:0;move(p,p.sdx*k,p.sdz*k,13,dt);return}
 if(pressT>0&&Math.hypot(x,z)<.3){pressT-=dt;const c=carrier(p);if(c)goTo(p,c.x+c.vx*.25,c.z+c.vz*.25,9,dt);else goTo(p,ball.x,ball.z,9,dt);return}
 if(sprint&&Math.hypot(p.vx,p.vz)>6&&Math.random()<dt*16)fxBurst(p.x,.1,p.z,1,1.4,0xaab890,.35,1);move(p,x,z,sprint?10.4:7.8,dt)}
function slide(p){if(p.sl>0)return;p.sdx=p.fx;p.sdz=p.fz;p.sl=.95;p.tch=0;p.fl=0;beep(180,.15)}
function slideStep(p,dt){if(p.sl>0)p.sl-=dt;if(!(p.sl>.55))return;fxBurst(p.x,.15,p.z,2,2.2,0xc8b48a,.5,1);
 if(dist(p,ball)<1.4&&ball.y<1)p.tch=1;slideFoul(p);if(dist(p,ball)<1.4&&ball.y<1&&lastTch!==p.t){lastTch=p.t;P.forEach(q=>{if(q.t!==p.t&&dist(q,p)<3)q.cool=.6});ball.vx=p.sdx*8;ball.vz=p.sdz*8;ball.vy=1;p.sl=.55;beep(260,.1)}}
function switchP(){const L=P.filter(p=>p.t===0).sort((a,b)=>dist(a,ball)-dist(b,ball));const ix=L.indexOf(act),n=L[(ix+1)%L.length]||L.find(p=>p!==act);if(n){act=n;swLock=2}}
function btn(b,down){
 if(st!=='play')return;
 if(PEN){if(b==='shoot'&&down&&PEN.t===0&&PEN.ph==='aim')penShoot();return}if(CUT)return;const def=lastTch===1;
 if(b==='run'){sprint=down;return}
 if(b==='shoot'){
  if(down){if(def)slide(act);else charging=true}
  else if(charging){charging=false;if(def)charge=0;else shootBall(act)}
  return}
 if(!down)return;
 if(def){if(b==='pass')gkOutT=2.2;else if(b==='fwd')pressT=2.2;else if(b==='lob')switchP()}
 else if(b==='pass')passBall(act,0,'near');else if(b==='fwd')passBall(act,0,'fwd');else if(b==='lob')passBall(act,1)}
const LB=[['b0','Yugurish','Yugurish'],['b1','Zarba','Podkat'],['b2','Pas','Darvozabon'],['b3','Yuqoridan pas','Almashtir'],['b4','Oldinga pas','Pressing']];
let lastDef=null;function labels(){const d=lastTch===1;if(d===lastDef)return;lastDef=d;LB.forEach(l=>{$(l[0]).textContent=d?l[2]:l[1]})}
[['b0','run'],['b1','shoot'],['b2','pass'],['b3','lob'],['b4','fwd']].forEach(([i,b])=>{const e=$(i);e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);btn(b,true)};e.onpointerup=e.onpointercancel=()=>btn(b,false)});
function pauseGame(){if(st!=='play')return;st='paused';charging=false;sprint=false;$('pt').textContent='Pauza';$('res2').textContent=score[0]+' : '+score[1];$('rs1').style.display='';$('pm').style.display='flex'}
function togglePause(){if(st==='paused'){$('pm').style.display='none';st='play'}else pauseGame()}
$('pz').onclick=pauseGame;$('rs1').onclick=()=>{$('pm').style.display='none';st='play'};$('rs2').onclick=()=>startGame();
$('rs3').onclick=()=>{st='menu';$('pm').style.display='none';$('pz').style.display='none';$('hud').classList.remove('live');$('teamsLine').style.display='none';$('go').style.display='';$('setup').style.display='none';$('menu').style.display='flex'};
const tcEl=$('tc');if('ontouchstart' in window||navigator.maxTouchPoints>0||matchMedia('(any-pointer:coarse)').matches)tcEl.classList.add('on');
function tgl(){const v=getComputedStyle(tcEl).display==='none';tcEl.classList.toggle('on',v);tcEl.classList.toggle('off',!v)}

function fs(){
 if(!matchMedia('(pointer:coarse)').matches && !(navigator.maxTouchPoints>0))return;
 try{
  const d=document.documentElement;
  const enter=d.requestFullscreen?d.requestFullscreen():Promise.resolve();
  Promise.resolve(enter).then(()=>{
   if(screen.orientation&&screen.orientation.lock)return screen.orientation.lock('landscape');
  }).catch(()=>{
   try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}
  });
 }catch(e){}
}
const mA={g:human(0x2d7bff,0xffffff,0x2d7bff,0xd9a273,0x1a1208),x:9.5,z:.7,vx:7,vz:0,fx:-1,fz:0,ph:0},mB={g:human(0x2d7bff,0xffffff,0x2d7bff,0xf1c9a5,0x3b2412),x:14,z:-1.6,vx:7,vz:0,fx:-1,fz:0,ph:2},mK={g:human(0xffd400,0x222222,0x2d7bff,0xa8734a,0x1a1208),x:43.6,z:.3,vx:0,vz:0,fx:-1,fz:0,ph:0};mA.menu=mB.menu=mK.menu=1;mA.kit=mB.kit=[0x2d7bff,0xffffff,0x2d7bff];mK.kit=[0xffd400,0x222222,0x2d7bff];
[mA,mB,mK].forEach(o=>{S.add(o.g);o.g.visible=false});
// Forma tanlash menyusi uchun: o'yindagi haqiqiy (Shannon) futbolchilar, har ikki jamoadan bittadan
const kA={g:human(0xffffff,0x222222,0xaaaaaa,0xd9a273,0x1a1208,{style:0}),x:0,z:0,vx:0,vz:0,fx:.42,fz:1,ph:0,menu:1,hex:'',kit:[0xffffff,0x222222,0xaaaaaa]},kB={g:human(0x183a8a,0x222222,0x5d6fdf,0xf1c9a5,0x3b2412,{style:1}),x:0,z:0,vx:0,vz:0,fx:-.42,fz:1,ph:1.6,menu:1,hex:'',kit:[0x183a8a,0x222222,0x4d6fdf]};
[kA,kB].forEach(o=>{S.add(o.g);o.g.visible=false});
const kitFlowEl=document.getElementById('newFlow');
function kitMode(){return kitFlowEl.classList.contains('show')&&kitFlowEl.classList.contains('kitStage')}
function kitRecolor(o,hex){const n=parseInt(hex.slice(1),16);o.kit=[n,0x222222,n^0x555555];const u=o.g.userData;
 if(u.shModel)u.shModel.traverse(m=>{if(!m.isMesh||!/Shirt|Shorts|Socks/.test(m.name))return;const c=/Shirt/.test(m.name)?o.kit[0]:/Shorts/.test(m.name)?o.kit[1]:o.kit[2];m.material.color.setHex(c);m.material.emissive.setHex(c).multiplyScalar(.22)})}
function kitScene(dt){
 mA.g.visible=mB.g.visible=mK.g.visible=false;kA.g.visible=kB.g.visible=true;
 ball.m.position.set(0,-20,0);sh.position.set(0,-20,0);
 [[kA,0,'shirtA'],[kB,1,'shirtB']].forEach(a=>{const o=a[0];if(o.hex!==kitColors[a[1]]){o.hex=kitColors[a[1]];kitRecolor(o,o.hex)}});
 const W=innerWidth,H=innerHeight,D=7.5,th=Math.tan(C.fov*Math.PI/360),camY=1.3;
 C.position.set(0,camY,D);C.lookAt(0,camY,0);C.updateMatrixWorld();
 [[kA,'shirtA'],[kB,'shirtB']].forEach(a=>{const o=a[0],r=document.getElementById(a[1]).getBoundingClientRect();
  if(r.width<4||r.height<4){o.g.visible=false;return}
  const cx=(r.left+r.right)/2,wx=((cx/W)*2-1)*D*th*C.aspect,wy=camY-((r.bottom/H)*2-1)*D*th,hW=r.height/H*2*D*th;
  o.x=wx;o.z=0;pose(o,dt);o.g.position.y=wy;o.g.scale.setScalar(hW/1.75*.8)});
}
function vis(v){P.forEach(p=>{p.g.visible=v});RF.g.visible=v;ARs.forEach(a=>{a.g.visible=v});mA.g.visible=mB.g.visible=mK.g.visible=!v;kA.g.visible=kB.g.visible=false;ball.m.scale.setScalar(v?.5:.4);if(!v)ar.visible=false}
function menuScene(dt){tt+=dt;if(FIELD_SCALE!==.8)shMenuField();vis(false);
 if(kitMode()){kitScene(dt);return}
 mA.x=24.5;mB.x=29.5;mA.ph=1.3;mB.ph=2.7;pose(mA,0);pose(mB,0);pose(mK,0);
 ball.m.position.set(mA.x-.95,.3,mA.z);sh.position.set(mA.x-.95,.03,mA.z);sh.scale.setScalar(1);
 C.position.set(17,1.9,.9);C.lookAt(42,1.5,0)}
function out(kind,skipDelay=false){if(PEN){PEN.out=true;ball.vx=ball.vy=ball.vz=0;return}
 let t,fx,fz,x,z,m,type='gk',gkF=false;
 const sz=ball.z>0?1:-1;
 if(kind==='aut'){t=lastTch<0?0:1-lastTch;x=cl(ball.x,-HW+2,HW-2);z=sz*HH;fx=0;fz=-sz;m='AUT';type='aut'}
 else{const es=Math.sign(ball.x);const rightDefender=teamDir(0)>0?1:0;const def=es>0?rightDefender:1-rightDefender;
  if(lastTch===def){const l=Math.hypot(.95,.31);t=1-def;x=es*(HW-.5);z=sz*(HH-.5);fx=-es*.95/l;fz=-sz*.31/l;m='BURCHAK';type='cor'}
  else{t=def;x=es*(HW-5);z=ball.z>0?3:-3;fx=-es;fz=0;m='AUT';gkF=true}}
 if(!skipDelay&&!SO){OUTWAIT={timer:0,kind};$('msg').textContent='TO‘P MAYDONDAN CHIQDI';beep(520,.25);return}
 ball.x=x;ball.z=z;ball.y=type==='aut'?2.35:.4;ball.vx=ball.vy=ball.vz=0;
 const c=P.filter(p=>p.t===t&&(gkF?p.role===0:p.role!==0)).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]||P.find(p=>p.t===t);
 SP=null;
 if(c){c.vx=c.vz=0;c.fx=fx;c.fz=fz;c.dv=-1;c.sl=0;
  if(type==='cor'){c.x=x-fx*3.4;c.z=z-fz*3.4;const sg=teamDir(t);const attackers=P.filter(o=>o.t===t&&o.role&&o!==c);attackers.forEach((o,i)=>{o.x=sg*(HW-7-(i%2)*2.2);o.z=(i-(attackers.length-1)/2)*2.7;o.vx=o.vz=0});const defenders=P.filter(o=>o.t!==t&&o.role).sort((a,b)=>Math.abs((HW-Math.abs(a.x)))-(Math.abs(HW-Math.abs(b.x))));defenders.forEach((o,i)=>{o.x=sg*(HW-(i<2?8:16));o.z=(i<2?(i===0?-4:4):(i-2)*3);o.vx=o.vz=0})}else if(type==='aut'){c.x=x;c.z=sz*(HH+.2)}else{c.x=x-fx*3.4;c.z=z;const mates=P.filter(o=>o.t===t&&o.role&&o!==c).sort((a,b)=>dist(a,c)-dist(b,c)).slice(0,2);mates.forEach((o,i)=>{o.x=c.x+fx*1.2;o.z=z+(i?6.5:-6.5);o.vx=o.vz=0});c.gkMates=mates}
  SP={type:type==='gk'?'cor':type,p:c,run:false,mode:null,timer:0,fx,fz,gk:type==='gk',mates:c.gkMates};
  if(t===0&&(c.role||type==='gk')){act=c;swLock=3}}
 lock=t;lockT=99;lastTch=t;outCd=.8;
 $('msg').textContent=m;beep(1200,.3);setTimeout(()=>{if($('msg').textContent!=='GOL!')$('msg').textContent=''},1000)}
// ===== STADION: baland tribunalar + uzun tunnel (maydon o'lchamiga qarab qayta quriladi) =====
const SPN=[],pal=[0xff3b3b,0x2d7bff,0xffe600,0xffffff,0x19c37d,0xff8c00,0xb04bff],skc=[0xf1c9a5,0xd9a273,0xa8734a,0x7a4f32],col=new THREE.Color();
const stM=[new THREE.MeshStandardMaterial({color:0x2a3358,roughness:1}),new THREE.MeshStandardMaterial({color:0x36406b,roughness:1})];
const concM=new THREE.MeshStandardMaterial({color:0x3a4153,roughness:1}),asphM=new THREE.MeshStandardMaterial({color:0x1d2530,roughness:.9});
const roofMat=new THREE.MeshStandardMaterial({color:0x182b49,metalness:.62,roughness:.34,side:THREE.DoubleSide});
const underMat=new THREE.MeshStandardMaterial({color:0x8da7c5,metalness:.35,roughness:.48,side:THREE.DoubleSide});
const steelMat=new THREE.MeshStandardMaterial({color:0x9eb5ce,metalness:.8,roughness:.28});
const lampMat=new THREE.MeshBasicMaterial({color:0xfff4d6});
const tunWallM=new THREE.MeshStandardMaterial({color:0x1b2438,roughness:.8});
const tunRibM=new THREE.MeshStandardMaterial({color:0x2a3552,roughness:.7});
const tunFloorM=new THREE.MeshStandardMaterial({color:0x232b38,roughness:.38,metalness:.25});
const tunLightM=new THREE.MeshBasicMaterial({color:0xe3f3ff}),tunGlowM=new THREE.MeshBasicMaterial({color:0x00d9ff}),tunBlackM=new THREE.MeshBasicMaterial({color:0x010305});
function signTex(txt){const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,512,0);g.addColorStop(0,'#06142a');g.addColorStop(.5,'#0b2a52');g.addColorStop(1,'#06142a');x.fillStyle=g;x.fillRect(0,0,512,96);x.strokeStyle='#00d9ff';x.lineWidth=4;x.strokeRect(3,3,506,90);x.fillStyle='#fff';x.font='bold 54px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,52);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const rt=new THREE.Object3D(),bo=new THREE.Object3D(),he=new THREE.Object3D(),sL=new THREE.Object3D(),sR=new THREE.Object3D(),aL2=new THREE.Object3D(),aR2=new THREE.Object3D();
rt.add(bo,he,sL,sR);sL.add(aL2);sR.add(aR2);bo.position.y=.55;he.position.y=1.05;sL.position.set(-.33,.85,0);sR.position.set(.33,.85,0);aL2.position.y=-.275;aR2.position.y=-.275;
let crowdT=0,crowdOn=false,stadiumG=null,stadKey='',iB=null,iH=null,iA=null,crowdFr=0;
function ensureStadium(){const k=HW+'_'+HH;if(k===stadKey)return;stadKey=k;buildStadium()}
function buildStadium(){
 if(stadiumG){S.remove(stadiumG);stadiumG.traverse(o=>{if(o.geometry)o.geometry.dispose()});[iB,iH,iA].forEach(m=>{if(m&&m.dispose)m.dispose()})}
 const G=stadiumG=new THREE.Group();S.add(G);SPN.length=0;
 const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);G.add(o);return o};
 const RD=1.05,RH=.8,RL=20,RE=16,G0=5.5,E0=7.5,SPX=LITE?2.7:1.6;
 const TW=Math.min(7,15*FIELD_SCALE-.8),TL=30,TH=3.9,GAP=TW/2+3.2,zM=HH+3.4;
 const wL=FW+2*(E0+RE*RD)+2,wE=FH+2*G0,topL=.9+(RL-1)*RH,topE=.9+(RE-1)*RH;
 const seat=(x,y,z,rot)=>{if(Math.random()<.06)return;SPN.push([x+(Math.random()-.5)*.35,y,z,rot,0])};
 const fill=(x0,x1,y,z,rot)=>{for(let x=x0+SPX/2;x<x1;x+=SPX)seat(x,y,z,rot)};
 // --- tribunalar: qatorlar burchaklarda L shaklida ulanadi (haqiqiy stadion kabi) ---
 const X0=HW+E0,Z0=HH+G0,ZB=Z0+RL*RD,XB=X0+RE*RD,xr=r=>X0+Math.min(r,RE)*RD,wallH=topL+3.2;
 for(let side=-1;side<=1;side+=2){
  for(let r=0;r<RL;r++){
   const h=.9+r*RH,zc=side*(Z0+r*RD+RD/2),m=stM[r%2],rot=side<0?0:Math.PI,L=xr(r);
   if(side<0){box(2*L,h,RD,m,0,h/2,zc);fill(-L+.8,L-.8,h,zc,rot)}
   else{
    const w=L-GAP;box(w,h,RD,m,-(GAP+w/2),h/2,zc);box(w,h,RD,m,GAP+w/2,h/2,zc);
    fill(-L+.8,-GAP-.5,h,zc,rot);fill(GAP+.5,L-.8,h,zc,rot);
    const zc2=zM+TL+2+r*RD+RD/2;box(GAP*2,h,RD,m,0,h/2,zc2);fill(-GAP+.5,GAP-.5,h,zc2,rot);
   }
  }
 }
 // orqa devorlar (burchaklarda yopiq)
 const lw=XB-GAP;
 box(2*XB,wallH,.8,concM,0,wallH/2,-(ZB+.4));
 box(lw,wallH,.8,concM,-(GAP+lw/2),wallH/2,ZB+.4);box(lw,wallH,.8,concM,GAP+lw/2,wallH/2,ZB+.4);
 box(GAP*2,wallH,.8,concM,0,wallH/2,zM+TL+2+RL*RD+.4);
 // --- ikki chetdagi (darvoza orti) tribunalar: burchakkacha uzayadi ---
 for(let sd=-1;sd<=1;sd+=2){
  for(let r=0;r<RE;r++){
   const h=.9+r*RH,xc=sd*(X0+r*RD+RD/2),m=stM[r%2],zl=Z0+(r+1)*RD;
   box(RD,h,2*zl,m,xc,h/2,0);
   for(let z=-zl+.8;z<zl-.8;z+=SPX)seat(xc,h,z+SPX/2,-sd*Math.PI/2);
  }
  box(.8,wallH,2*(ZB+.8),concM,sd*(XB+.4),wallH/2,0);
 }
 // --- yagona uzluksiz tom: burchaklarda ulanib buriladi (+z tomonda tom yo'q: ko'rinishni to'smasligi uchun) ---
 {
  const roofY=topL+3.6,roofD=RL*RD+4,rz=-(Z0+roofD/2-1.5),rw=2*XB+4;
  box(rw,.5,roofD,roofMat,0,roofY,rz);box(rw-2,.08,roofD-.6,underMat,0,roofY-.28,rz);
  box(rw,.3,.4,steelMat,0,roofY-.35,rz-roofD/2+.3);box(rw,.3,.4,steelMat,0,roofY-.35,rz+roofD/2-.3);
  for(let x=-XB+4;x<XB;x+=14)box(.5,roofY,.5,steelMat,x,roofY/2,-(ZB+1.2));
  const xa=X0-1.5,xb=XB+2,za=-(Z0-1.5),zb=ZB+2,ew=xb-xa,ed=zb-za,ez=(za+zb)/2;
  for(let sd=-1;sd<=1;sd+=2){
   const ex=sd*(xa+xb)/2;
   box(ew,.5,ed,roofMat,ex,roofY,ez);box(ew-.6,.08,ed-.6,underMat,ex,roofY-.28,ez);
   box(.4,.3,ed,steelMat,sd*(xa+.2),roofY-.35,ez);box(ew,.3,.4,steelMat,ex,roofY-.35,zb-.3);
   for(let z=za+6;z<zb;z+=14)box(.5,roofY,.5,steelMat,sd*(XB+1.2),roofY/2,z);
   box(.6,roofY,.6,steelMat,sd*(XB+1.2),roofY/2,zb-.5);
  }
 }
 // --- projektor minoralari ---
 [-1,1].forEach(sx=>[-1,1].forEach(sz=>{
  const x=sx*(HW+E0+RE*RD+7),z=sz*(HH+G0+RL*RD+7);
  box(.9,36,.9,steelMat,x,18,z);
  const lamp=box(8,4,.6,lampMat,x,36.5,z);lamp.rotation.y=Math.atan2(-x,-z)+Math.PI;
 }));
 // --- TUNNEL: maydon chetidan boshlanib, tribuna ostidan uzun ichkariga kiradi ---
 {
  const zc=zM+TL/2;
  box(TW+2.4,.04,zM-HH+.8,asphM,0,.02,(HH+zM)/2+.2);
  box(TW+1,.2,TL,tunFloorM,0,.1,zc);
  box(.5,TH,TL,tunWallM,-(TW/2+.25),TH/2,zc);box(.5,TH,TL,tunWallM,TW/2+.25,TH/2,zc);
  box(TW+1,.5,TL,tunWallM,0,TH+.25,zc);
  box(TW,TH,.5,tunBlackM,0,TH/2,zM+TL+.25);
  for(let z=zM+2;z<zM+TL-1;z+=4.2){box(.18,TH,.4,tunRibM,-(TW/2-.05),TH/2,z);box(.18,TH,.4,tunRibM,TW/2-.05,TH/2,z);box(TW,.2,.4,tunRibM,0,TH-.1,z)}
  for(let z=zM+1.2;z<zM+TL-1;z+=3){box(.5,.08,1.6,tunLightM,-1.6,TH-.04,z);box(.5,.08,1.6,tunLightM,1.6,TH-.04,z)}
  box(.14,.05,TL,tunGlowM,-(TW/2-.35),.23,zc);box(.14,.05,TL,tunGlowM,TW/2-.35,.23,zc);
  box(TW+1.8,1.1,.7,concM,0,TH+.8,zM-.1);box(.7,TH+.4,.7,concM,-(TW/2+.55),(TH+.4)/2,zM-.1);box(.7,TH+.4,.7,concM,TW/2+.55,(TH+.4)/2,zM-.1);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(5.4,TW-.6),.82),new THREE.MeshBasicMaterial({map:signTex('FLYBALL')}));sg.position.set(0,TH+.8,zM-.47);sg.rotation.y=Math.PI;G.add(sg);
  [[zM+7],[zM+21]].forEach(a=>{const pl=new THREE.PointLight(0xb4d8ff,1.15,24,1.5);pl.position.set(0,TH-.6,a[0]);G.add(pl)});
 }
 // --- tomoshabinlar ---
 const NS=SPN.length,mk2=(g,n)=>{const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),n);m.frustumCulled=false;G.add(m);return m};
 iB=mk2(new THREE.BoxGeometry(.42,.6,.28),NS);iH=mk2(LITE?new THREE.SphereGeometry(.15,6,4):new THREE.SphereGeometry(.15,8,6),NS);iA=mk2(new THREE.BoxGeometry(.12,.48,.12),NS*2);
 SPN.forEach((s,i)=>{s[4]=Math.random()*6.28;const c=pal[Math.random()*7|0];iB.setColorAt(i,col.setHex(c));iH.setColorAt(i,col.setHex(skc[Math.random()*4|0]));iA.setColorAt(i*2,col.setHex(c));iA.setColorAt(i*2+1,col.setHex(c))});
 if(LITE)shMergeStatic(G);
 crowdOn=false;crowdUpdate(true);
}
function shMergeStatic(G){
 const groups=new Map(),rm=[];
 G.children.forEach(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||o.geometry.type!=='BoxGeometry'||Array.isArray(o.material))return;let a=groups.get(o.material);if(!a)groups.set(o.material,a=[]);a.push(o);rm.push(o)});
 groups.forEach((list,m)=>{let nv=0,ni=0;list.forEach(o=>{nv+=o.geometry.attributes.position.count;ni+=o.geometry.index.count});
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=new Uint32Array(ni);let vo=0,io=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
  list.forEach(o=>{o.updateMatrix();const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv;nm.getNormalMatrix(o.matrix);
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(o.matrix);const k=(vo+i)*3;pos[k]=v.x;pos[k+1]=v.y;pos[k+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();nor[k]=v.x;nor[k+1]=v.y;nor[k+2]=v.z;uv[(vo+i)*2]=ua.getX(i);uv[(vo+i)*2+1]=ua.getY(i)}
   for(let i=0;i<g.index.count;i++)idx[io+i]=g.index.getX(i)+vo;vo+=pa.count;io+=g.index.count});
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(pos,3));mg.setAttribute('normal',new THREE.BufferAttribute(nor,3));mg.setAttribute('uv',new THREE.BufferAttribute(uv,2));mg.setIndex(new THREE.BufferAttribute(idx,1));
  const mm=new THREE.Mesh(mg,m);G.add(mm)});
 rm.forEach(o=>{G.remove(o);o.geometry.dispose()});
}
function crowdUpdate(force){
 const a=crowdT>0;if(!a&&!crowdOn&&!force)return;
 if(a&&!force&&(crowdFr++&1))return;
 crowdOn=a;if(!iB)return;if(LITE&&iA)iA.count=a?SPN.length*2:0;
 SPN.forEach((s,i)=>{const w=a?Math.sin(tt*8+s[4]):0;
  rt.position.set(s[0],s[1]+(a?.45+Math.abs(w)*.3:0),s[2]);rt.rotation.y=s[3];
  sL.rotation.x=sR.rotation.x=a?-2.9+w*.25:.15;rt.updateMatrixWorld(true);
  iB.setMatrixAt(i,bo.matrixWorld);iH.setMatrixAt(i,he.matrixWorld);iA.setMatrixAt(i*2,aL2.matrixWorld);iA.setMatrixAt(i*2+1,aR2.matrixWorld)});
 iB.instanceMatrix.needsUpdate=iH.instanceMatrix.needsUpdate=iA.instanceMatrix.needsUpdate=true}
ensureStadium();
function roar(){if(!ac)return;try{
 const t0=ac.currentTime,n=ac.sampleRate*3,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const src=ac.createBufferSource();src.buffer=buf;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.7;const g=ac.createGain();
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.35,t0+.4);g.gain.linearRampToValueAtTime(.3,t0+2);g.gain.linearRampToValueAtTime(0,t0+3.2);
 src.connect(bp);bp.connect(g);g.connect(ac.destination);src.start(t0);
 for(let k=0;k<7;k++){const o=ac.createOscillator(),f=ac.createBiquadFilter(),gg=ac.createGain();o.type='sawtooth';
  o.frequency.setValueAtTime(140+k*18,t0);o.frequency.linearRampToValueAtTime(190+k*20,t0+1.2);o.frequency.linearRampToValueAtTime(150+k*18,t0+3);
  f.type='bandpass';f.frequency.value=650;f.Q.value=2;gg.gain.setValueAtTime(0,t0);gg.gain.linearRampToValueAtTime(.05,t0+.5);gg.gain.linearRampToValueAtTime(.05,t0+2.3);gg.gain.linearRampToValueAtTime(0,t0+3.2);
  o.connect(f);f.connect(gg);gg.connect(ac.destination);o.start(t0);o.stop(t0+3.3)}}catch(e){}}
const arrow=new THREE.Group();
{const m=new THREE.MeshBasicMaterial({color:0xffe600}),s1=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,3,8),m),hd=new THREE.Mesh(new THREE.ConeGeometry(.22,.6,10),m);s1.rotation.x=hd.rotation.x=Math.PI/2;s1.position.z=1.5;hd.position.z=3.3;arrow.add(s1,hd)}
const aimRing=new THREE.Mesh(new THREE.RingGeometry(.28,.38,24),new THREE.MeshBasicMaterial({color:0xff2bd6,side:THREE.DoubleSide}));aimRing.rotation.y=Math.PI/2;arrow.visible=aimRing.visible=false;S.add(arrow,aimRing);
[-1,1].forEach(s=>flat(new THREE.CircleGeometry(.25,12),lm,s*(HW-7),.03,0));
const cY=new THREE.Mesh(new THREE.PlaneGeometry(.22,.32),new THREE.MeshBasicMaterial({color:0xffe600,side:THREE.DoubleSide})),cR=new THREE.Mesh(new THREE.PlaneGeometry(.22,.32),new THREE.MeshBasicMaterial({color:0xff1f1f,side:THREE.DoubleSide}));
[cY,cR].forEach(c=>{c.position.set(0,-.8,.05);c.visible=false;RF.g.userData.aR.add(c)});
let CUT=null,PEN=null,SO=null,reactionIndex=0;
function slideFoul(p){
 if(p.fl||CUT||PEN||SO)return;
 const q=P.find(o=>o.t!==p.t&&!(o.fall>0)&&dist(p,o)<1.2);if(!q)return;
 p.fl=1;q.fall=1.7;
 if(p.tch||(dist(p,ball)<1.7&&ball.y<1))return;
 foul(p,q,dist(p,ball)>7?2:1)}
function foul(p,q,sev){
 p.yc=(p.yc||0)+1;
 let cards=[];
 const roll=Math.random();
 if(sev===2&&p.yc>=2&&roll<.45)cards=['R'];
 else if(sev===2&&roll<.72)cards=['Y'];
 else if(p.yc>=3&&roll<.48)cards=['Y'];
 else if(roll<.32)cards=['Y'];
 if(cards.includes('R')&&P.filter(o=>o.t===p.t&&o.role).length<2)cards=['Y'];
 const own=-teamDir(p.t)*HW,pen=Math.sign(q.x)===Math.sign(own)&&Math.abs(q.x)>HW-18*FIELD_SCALE&&Math.abs(q.z)<23*FIELD_SCALE;
 CUT={p,q,cards,ci:0,ph:'whistle',timer:0,pen,sx:q.x,sz:q.z,ref:null,card:null};
 P.forEach(o=>{o.vx=o.vz=0;o.sl=0});if(Math.hypot(ball.vx,ball.vz)<1.2){ball.vx=ball.vy=ball.vz=0}charging=false;sprint=false;SP=null;lock=-1;lockT=0;
 q.fall=1.9;$('msg').textContent='FAUL';beep(1200,.7)}
function showCard(){const k=CUT.cards[CUT.ci];CUT.card=k;cY.visible=k==='Y';cR.visible=k==='R';const nm=CUT.p.playerName||'O‘yinchi';$('cardName').textContent=nm;$('cardType').textContent=k==='Y'?'SARIQ KARTOCHKA':'QIZIL KARTOCHKA';$('cardIcon').textContent=k==='Y'?'🟨':'🟥';$('cardFace').textContent=nm.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase();$('cardNotice').style.display='flex';CUT.p.react=reactionIndex++%6;CUT.p.reactT=2.8;CUT.p.look=.35;$('msg').textContent=k==='Y'?'SARIQ KARTOCHKA':'QIZIL KARTOCHKA';beep(k==='Y'?600:300,.4)}
function cutTick(dt){const c=CUT,p=c.p;c.timer+=dt;
 P.forEach(o=>{if(o.fall>0)o.fall-=dt;if(!(c.ph==='walk'&&o===p))move(o,0,0,0,dt)});
 if(c.ph==='whistle'){if(c.timer>1.1){c.ph='run';c.timer=0;$('msg').textContent=''}}
 else if(c.ph==='run'){c.ref=[p.x-Math.sign(p.x||1)*2.4,p.z-Math.sign(p.z||1)*1.2];
  const d=Math.hypot(RF.x-c.ref[0],RF.z-c.ref[1]),fx=RF.x-p.x,fz=RF.z-p.z,l=Math.hypot(fx,fz)||1;p.fx=fx/l;p.fz=fz/l;
  if(d<.8||c.timer>5){c.timer=0;c.ci=0;if(c.cards.length){c.ph='show';showCard()}else{c.ph='noCard';$('msg').textContent='Hakam ogohlantirdi — kartochkasiz jarima'}}}
 else if(c.ph==='noCard'&&c.timer>1.5){c.ph='end';c.timer=0;$('msg').textContent=''}
 else if(c.ph==='show'){
  p.look=.45;
  if(c.card==='R'&&c.timer<4.5){
   const crowd=P.filter(o=>o!==p&&o.g.visible);
   crowd.forEach((o,i)=>{
    const a=(i/Math.max(1,crowd.length))*Math.PI*2,rad=2.1+(i%3)*.52;
    const tx=RF.x+Math.cos(a)*rad,tz=RF.z+Math.sin(a)*rad,dx=tx-o.x,dz=tz-o.z,d=Math.hypot(dx,dz);
    o.react=o.t===p.t?1:3;o.reactT=.22;o.look=.3;
    if(d>.5){o.fx=dx/d;o.fz=dz/d;move(o,dx/d,dz/d,Math.min(4.4,d*1.6),dt)}else{o.vx=o.vz=0}
   });
  }
  if(c.timer>(c.card==='R'?4.5:2.6)){c.ci++;c.timer=0;if(c.ci<c.cards.length)showCard();else{cY.visible=cR.visible=false;c.card=null;$('cardNotice').style.display='none';p.reactT=0;p.look=0;$('msg').textContent='';if(c.cards.includes('R')){c.ph='walk';c.timer=0;p.look=.9}else{c.ph='end';c.timer=0}}}}
 else if(c.ph==='walk'){p.look=-.95;const tx=0,tz=HH+4,dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz)||1;p.fx=dx/l;p.fz=dz/l;p.x+=p.fx*3.1*dt;p.z+=p.fz*3.1*dt;p.vx=p.fx*3.1;p.vz=p.fz*3.1;
  if(Math.hypot(dx,dz)<1.15){p.look=0;p.g.visible=false;const i=P.indexOf(p);if(i>=0)P.splice(i,1);if(act===p)act=P.filter(o=>o.t===0&&o.role).sort((a,b)=>dist(a,ball)-dist(b,ball))[0];c.ph='end';c.timer=0}}
 else if(c.ph==='end'&&c.timer>1){CUT=null;$('cardNotice').style.display='none';const q=c.q;if(c.pen)startPen(q.t,q);else freeKick(q.t,c.sx,c.sz)}}
function freeKick(t,x,z){x=cl(x,-HW+1,HW-1);z=cl(z,-HH+1,HH-1);
 ball.x=x;ball.z=z;ball.y=.4;ball.vx=ball.vy=ball.vz=0;
 const c=P.filter(p=>p.t===t&&p.role).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]||P.find(p=>p.t===t),f=teamDir(t);
 SP=null;P.forEach(o=>{o.fall=0;o.sl=0});
 if(c){const gx0=f*HW-x,gz0=-z,gl=Math.hypot(gx0,gz0)||1,ux=gx0/gl,uz=gz0/gl;c.vx=c.vz=0;c.fx=ux;c.fz=uz;c.x=cl(x-ux*3.4,-HW+1,HW-1);c.z=cl(z-uz*3.4,-HH+1,HH-1);SP={type:'cor',p:c,run:false,mode:null,timer:0,fx:ux,fz:uz};if(t===0){act=c;swLock=3}}
 P.filter(o=>o.t!==t&&o.role!==0).forEach(o=>{
  const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);
  if(d<5.2){const a=Math.atan2(dz,dx);o.x=cl(x+Math.cos(a)*5.2,-HW+1,HW-1);o.z=cl(z+Math.sin(a)*5.2,-HH+1,HH-1);o.vx=o.vz=0}
 });
 lock=t;lockT=99;lastTch=t;outCd=.8;$('msg').textContent='JARIMA';beep(1200,.3);setTimeout(()=>{if($('msg').textContent==='JARIMA')$('msg').textContent=''},1000)}
function startPen(t,tk){
 const side=teamDir(t),gx=side*HW,sx=side*(HW-7);
 PEN={t,side,gx,sx,ph:t===0?'aim':'wait',ax:0,ay:-.1,timer:0,goal:false,dived:false,out:false,tapT:0,dtz:0,res:false};
 netd=0;SP=null;lock=-1;lockT=0;pause=0;charging=false;sprint=false;
 P.forEach(o=>{o.vx=o.vz=0;o.fall=0;o.sl=0;o.dv=-1;o.cool=0;o.catchT=0;o.kp=null;o.holding=false;o.catchPlan=undefined;o.blockPlan=false});
 const outf=P.filter(p=>p.t===t&&p.role),tkr=tk&&tk.role&&P.includes(tk)?tk:outf[SO?SO.n[t]%outf.length:0];
 PEN.taker=tkr;PEN.gk=P.find(p=>p.t!==t&&p.role===0);const gk2=P.find(p=>p.t===t&&p.role===0);
 let i=0;P.forEach(o=>{if(o===tkr||o.role===0)return;o.x=sx-side*(8+(i%2)*1.5);o.z=((i*7)%13-6)*3;o.fx=side;o.fz=0;i++});
 tkr.x=sx-side*1.8;tkr.z=1.2;tkr.fx=side;tkr.fz=0;
 PEN.gk.x=gx-side;PEN.gk.z=0;PEN.gk.fx=-side;PEN.gk.fz=0;
 if(gk2){gk2.x=-gx+side;gk2.z=0;gk2.fx=side;gk2.fz=0}
 ball.x=sx;ball.y=.4;ball.z=0;ball.vx=ball.vy=ball.vz=0;lastTch=-1;
 if(t===0)act=tkr;
 $('hint').style.display='block';$('hint').textContent=t===0?'Strelkani joystick bilan yo‘naltiring, so‘ng Zarba bosing':'Darvozaning sakrash kerak tomonini bosing';
 if(!SO){$('msg').textContent='PENALTI';setTimeout(()=>{if($('msg').textContent==='PENALTI')$('msg').textContent=''},1200)}}
function penGk(k,dt){const sg=teamDir(k.t);k.fx=sg;k.fz=0;if(k.cool>0)k.cool-=dt;k.sv=Math.max(0,k.sv-dt);
 if(k.dv>=0){k.dv+=dt;if(k.dv<.45){const dz=k.dzt-k.z;if(Math.abs(dz)>.15)k.z+=Math.sign(dz)*Math.min(Math.abs(dz),9*dt)}k.vx=k.vz=0;contact(k,k.dv<.55?1.5:k.dv<1?1.2:0,sg);if(k.dv>1.5)k.dv=-1;return}
 k.vx=k.vz=0;contact(k,1.3,sg)}
function penDive(k,tz){if(Math.abs(tz-k.z)<1.2){k.sv=.45;return}k.dv=0;k.dd=Math.sign(tz-k.z);k.dzt=cl(tz,-2.4,2.4)}
function fire(tz,ty){const q=PEN,t=Math.abs(q.gx-q.sx)/24;
 ball.vx=q.side*24;ball.vz=tz/t;ball.vy=(ty-.4+11*t*t)/t;ball.y=.4;
 lastTch=q.t;q.ph='shot';q.timer=0;q.taker.cool=.35;q.taker.x=q.sx-q.side*.9;q.taker.z=0;beep(220,.1);$('hint').style.display='none'}
function penShoot(){const q=PEN,tz=q.side*q.ax*(GW+1.1),ty=cl(1.25+q.ay*1.5,.15,3.1),r=Math.random();penDive(q.gk,(r<.4?-1:r<.8?1:0)*2.4);fire(tz,ty)}
function penAI(){const q=PEN,r=Math.random(),zn=r<.42?-1:r<.84?1:0;let tz=zn===0?(Math.random()-.5)*1.2:zn*(1.8+Math.random()*1.9);const ty=.3+Math.random()*2.3;if(Math.random()<.1)tz=zn*5;
 if(q.dived)penDive(q.gk,q.dtz);fire(tz,ty)}
function soCheck(){const[a,b]=SO.sc,[na,nb]=SO.n,ra=Math.max(0,5-na),rb=Math.max(0,5-nb);
 if(na<=5&&nb<=5)return a>b+rb||b>a+ra;return na===nb&&a!==b}
function startShoot(){SO={sc:[0,0],n:[0,0],turn:0};$('msg').textContent='PENALTILAR';setTimeout(()=>{if($('msg').textContent==='PENALTILAR')$('msg').textContent=''},1500);startPen(0)}
function endShoot(){const w=SO.sc[0]>SO.sc[1];st='end';beep(1200,.8);$('pt').textContent=w?'Penaltilarda yutdingiz!':'Penaltilarda yutqazdingiz';$('res2').textContent=score[0]+' : '+score[1]+' (pen. '+SO.sc[0]+' : '+SO.sc[1]+')';$('rs1').style.display='none';$('pm').style.display='flex';$('pz').style.display='none';$('hint').style.display='none';if(tournamentOn){if(w){score[0]++;}else{score[1]++;}tournamentResult();$('rs1').style.display='none';}}
function penFrame(dt){const q=PEN;q.timer+=dt;
 if(SO)$('tm').textContent='Penalti '+SO.sc[0]+' : '+SO.sc[1];
 P.forEach(o=>{o.vx=o.vz=0;if(o.fall>0)o.fall-=dt});
 if(q.ph==='aim'||q.ph==='wait'){
  ball.x=q.sx;ball.z=0;ball.y=.4;ball.vx=ball.vy=ball.vz=0;
  if(q.t===0){const[x,z]=inp();q.ax=cl(q.ax+x*dt*1.4,-1.25,1.25);q.ay=cl(q.ay-z*dt*1.4,-.9,1.1)}
  else if((q.dived&&q.timer-q.tapT>.7)||q.timer>5.5){penAI();return}
  q.gk.x=q.gx-q.side;q.gk.z=0;penGk(q.gk,dt);return}
 stepBall(dt);if(!PEN)return;
 penGk(q.gk,dt);
 if(q.ph==='shot'){if(q.goal||q.out||q.timer>4||(q.timer>1.3&&Math.hypot(ball.vx,ball.vz)<1.2&&ball.y<.6)){q.ph='res';q.timer=0;q.res=q.goal;$('msg').textContent=q.goal?'GOL!':'QAYTARDI!'}}
 else if(q.ph==='res'&&q.timer>1.8){PEN=null;$('msg').textContent='';
  if(SO){SO.n[q.t]++;if(q.res)SO.sc[q.t]++;netd=0;if(soCheck()){endShoot();return}SO.turn=SO.n[0]>SO.n[1]?1:0;startPen(SO.turn)}
  else{ball.x=q.side*(HW+1);ball.z=8;ball.vx=ball.vy=ball.vz=0;lastTch=q.t;out('end',true)}}}
function penVis(){const on=!!(PEN&&PEN.ph==='aim'&&PEN.t===0);arrow.visible=aimRing.visible=on;
 if(on){const tz=PEN.side*PEN.ax*(GW+1.1),ty=cl(1.25+PEN.ay*1.5,.15,3.1);arrow.position.set(PEN.taker.x,.8,PEN.taker.z);arrow.lookAt(PEN.gx,ty,tz);aimRing.position.set(PEN.gx-PEN.side*.15,ty,tz)}}
R.domElement.addEventListener('pointerdown',e=>{const q=PEN;if(!q||q.t!==1||q.ph!=='wait'||q.dived)return;
 const rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),C);
 const o=rc.ray.origin,d=rc.ray.direction;if(Math.abs(d.x)<1e-4)return;const k=(q.gx-o.x)/d.x;if(k<0)return;
 q.dived=true;q.tapT=q.timer;q.dtz=cl(o.z+d.z*k,-4,4);$('hint').textContent='Tayyor...'});
function outOld(kind){
 let t,fx,fz,x,z,m,gkF=false;
 if(kind==='aut'){t=lastTch<0?0:1-lastTch;x=cl(ball.x,-HW+2,HW-2);z=Math.sign(ball.z)*(HH-.6);fx=0;fz=-Math.sign(ball.z);m='AUT'}
 else{const es=Math.sign(ball.x),def=es>0?1:0;fx=-es;fz=0;
  if(lastTch===def){t=1-def;x=es*(HW-.5);z=(ball.z>0?1:-1)*(HH-.5);m='BURCHAK'}
  else{t=def;x=es*(HW-5);z=ball.z>0?3:-3;m='AUT';gkF=true}}
 ball.x=x;ball.z=z;ball.y=.4;ball.vx=ball.vy=ball.vz=0;
 const c=P.filter(p=>p.t===t&&(gkF?p.role===0:p.role!==0)).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]||P.find(p=>p.t===t);
 if(c){c.x=cl(x-fx*.9,-HW-1,HW+1);c.z=cl(z-fz*.9,-HH,HH);c.vx=c.vz=0;c.fx=fx;c.fz=fz;c.dv=-1}
 lock=t;lockT=3;lastTch=t;
 $('msg').textContent=m;beep(1200,.3);setTimeout(()=>{if($('msg').textContent!=='GOL!')$('msg').textContent=''},1000)}
function reset(){offsidePlayers.clear();P.forEach(p=>{p.x=p.hx;p.z=p.hz;p.vx=p.vz=0;p.cool=0;p.dv=-1;p.sv=0;p.hold=0;p.th=false});ball.x=ball.z=0;ball.y=.4;ball.vx=ball.vy=ball.vz=0;netd=0;lock=-1;lockT=0;lastTch=-1;SP=null}
function fin(){if(score[0]===score[1]&&!SO){startShoot();return}st='end';beep(1200,.8);$('pt').textContent=score[0]>score[1]?'Yutdingiz!':score[0]<score[1]?'Yutqazdingiz':'Durrang';$('res2').textContent=score[0]+' : '+score[1];$('rs1').style.display='none';$('pm').style.display='flex';$('pz').style.display='none';if(tournamentOn){tournamentResult();$('rs1').style.display='none';}}
function skipIntro(){
 if(st!=='intro')return;
 $('intro').classList.remove('show');
 st='play';
 P.forEach(p=>{p.x=p.hx;p.z=p.hz;p.vx=p.vz=0;p.fx=teamDir(p.t);p.fz=0});
 if(act){act=P.find(p=>p.t===0&&p.role!==0)||act}
 $('msg').textContent='';
}
$('intro').addEventListener('pointerdown',skipIntro);
function updateIntro(dt){
 introT+=dt;const t=introT;
 const phase=t<IT0?0:t<IT1?1:t<IT2?2:3;
 const captions=['JAMOALAR TUNNELDAN CHIQMOQDA','DAVLAT MADHIYASI','FUTBOLCHILAR O‘Z JOYLARIGA BORMOQDA','O‘YIN BOSHLANMOQDA'];
 $('introSub').textContent=captions[phase];
 introTargets.forEach(o=>{
  const p=o.p;
  if(t<IT0){const s=t*o.WV;
   if(s<o.L1){p.x=o.qx;p.z=o.qz-s;p.vx=0;p.vz=-o.WV;p.fx=0;p.fz=-1}
   else if(s<o.L1+o.L2){const k=(s-o.L1)/o.L2,dx=o.rowX-o.qx,dz=o.rowZ-o.ex,l=Math.hypot(dx,dz)||1;p.x=o.qx+dx*k;p.z=o.ex+dz*k;p.vx=dx/l*o.WV;p.vz=dz/l*o.WV;p.fx=dx/l;p.fz=dz/l}
   else{p.x=o.rowX;p.z=o.rowZ;p.vx=p.vz=0;p.fx=0;p.fz=1}}
  else if(t<IT1){if(!o.snapped){o.snapped=true;p.x=o.rowX;p.z=o.rowZ}p.vx=p.vz=0;p.fx=0;p.fz=1}
  else{
   const dx=o.finalX-p.x,dz=o.finalZ-p.z,d=Math.hypot(dx,dz),speed=3.6;
   if(d>.12){const step=Math.min(d,speed*dt),nx=dx/d,nz=dz/d;p.vx=nx*speed;p.vz=nz*speed;p.x+=nx*step;p.z+=nz*step;p.fx=nx;p.fz=nz}
   else{p.vx=p.vz=0;p.x=o.finalX;p.z=o.finalZ;p.fx=teamDir(p.t);p.fz=0}
  }
  p.ph+=dt*2.1;
 });
 if(t>=IT2)skipIntro();
}
function startHalftime(){
 st='halftime';halfElapsed=0;halftimePaths=P.map((p,i)=>({p,seed:(i%4-1.5)*1.05}));
 $('halfScene').style.display='none';$('msg').textContent='1-TAYM TUGADI';
 charging=false;sprint=false;beep(190,.55);
}
function finishHalftime(){
 $('halfScene').style.display='none';$('intro').classList.remove('show');
 P.forEach(p=>{p.hx=-p.hx;p.x=p.hx;p.z=p.hz;p.fx=-p.fx;p.vx=p.vz=0;p.cool=0});
 ball.x=ball.z=0;ball.y=.4;ball.vx=ball.vy=ball.vz=0;netd=0;OFF=null;OUTWAIT=null;ARs.forEach(a=>{a.flagRaised=false;a.g.userData.assistantFlag.visible=false});pause=0;lock=-1;lockT=0;lastTch=-1;SP=null;PEN=null;CUT=null;
 half=2;time=totalTime/2;st='play';$('msg').textContent='2-TAYM BOSHLANDI';beep(1250,.45);setTimeout(()=>{if(st==='play'&&$('msg').textContent==='2-TAYM BOSHLANDI')$('msg').textContent=''},1400);
}
function skipHalftime(){if(st!=='halftime')return;finishHalftime()}
function updateHalftime(dt){
 halfElapsed+=dt;
 halftimePaths.forEach(({p,seed})=>{
  const tx=seed*.25,tz=HH+8+Math.abs(seed)*.25,dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz)||1;
  const sp=Math.min(5.4,l*1.4);p.vx=dx/l*sp;p.vz=dz/l*sp;p.x+=p.vx*dt;p.z+=p.vz*dt;
  p.fx=dx/l;p.fz=dz/l;p.ph+=dt*2.5;
 });
 if(halfElapsed>=5.5)finishHalftime();
}
$('halfScene').addEventListener('pointerdown',skipHalftime);
function officialsTick(dt){
 /* Yon hakamlar to‘p bilan birga shoshilmay, yon chiziq bo‘ylab yuradi. */
 ARs.forEach(a=>{
  const tx=cl(ball.x,-HW+1.1,HW-1.1),tz=a.side*(HH-1.15);
  const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz)||1;
  const maxSpeed=3.1,desired=Math.min(maxSpeed,d*1.5);
  const vx=dx/d*desired,vz=dz/d*desired,k=Math.min(1,dt*2.2);
  a.vx+=(vx-a.vx)*k;a.vz+=(vz-a.vz)*k;
  const v=Math.hypot(a.vx,a.vz);if(v>maxSpeed){a.vx*=maxSpeed/v;a.vz*=maxSpeed/v}
  a.x=cl(a.x+a.vx*dt,-HW+1.1,HW-1.1);a.z=tz;
  if(v>.12){a.fx=a.vx/v;a.fz=a.vz/v}
 });
 /* Asosiy hakam ham to‘pni quvib ketmaydi, o‘yin ortidan me’yorida yuradi. */
 const rx=cl(ball.x*.42,-HW*.55,HW*.55),rz=cl(ball.z*.42,-HH*.55,HH*.55);
 const dx=rx-RF.x,dz=rz-RF.z,d=Math.hypot(dx,dz);
 if(d>.8){const v=Math.min(d,3.0*dt);RF.x+=dx/d*v;RF.z+=dz/d*v;RF.fx=dx/d;RF.fz=dz/d}else{RF.vx=RF.vz=0}
}
function update(dt){
 if(st==='intro'){updateIntro(dt);return}if(st==='halftime'){updateHalftime(dt);return}if(st!=='play')return;
 if(CUT){cutTick(dt);return}if(PEN){penFrame(dt);return}
 if(OFF){OFF.timer+=dt;if(OFF.timer>=2.7){OFF.ref.flagRaised=false;OFF.ref.g.userData.assistantFlag.visible=false;OFF=null;}else return;}
 if(OUTWAIT){OUTWAIT.timer+=dt;
  // To‘p maydon tashqarisiga chiqqach ham inersiya bilan o‘z yo‘nalishida yuradi.
  ball.vy-=22*dt;ball.x+=ball.vx*dt;ball.y=Math.max(.4,ball.y+ball.vy*dt);ball.z+=ball.vz*dt;
  const drag=Math.exp(-1.7*dt);ball.vx*=drag;ball.vz*=drag;if(ball.y<=.4){ball.y=.4;ball.vy=0;ball.vx*=Math.exp(-2.8*dt);ball.vz*=Math.exp(-2.8*dt)}
  if(OUTWAIT.timer>=3.5){const restartKind=OUTWAIT.kind;OUTWAIT=null;out(restartKind||'end',true);}else return;}
 if(!SO)time-=dt;if(lockT>0)lockT-=dt;if(gkOutT>0)gkOutT-=dt;if(outCd>0)outCd-=dt;if(time<=0&&!SO){time=0;if(half===1){startHalftime();return}else{fin();return}}
 stepBall(dt);officialsTick(dt);
 if(pause>0){pause-=dt;if(pause<=0){pause=0;reset();const kt=1-lastT;const starter=P.filter(p=>p.t===kt&&p.role).sort((a,b)=>dist(a,ball)-dist(b,ball))[0];if(starter){starter.x=-teamDir(kt);starter.z=0;starter.vx=starter.vz=0;if(kt===0)act=starter}lock=kt;lockT=1.6;lastTch=kt;$('msg').textContent='';setupKickoff(kt)}}
 else{
  if(charging)charge=Math.min(1,charge+dt*1.8);spTick(dt);
  const ch=[0,1].map(t=>P.filter(p=>p.t===t&&p.role!==0).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]);
  const userKeeper=P.find(p=>p.t===0&&p.role===0);const keeperHasBall=!!(userKeeper&&dist(userKeeper,ball)<.82&&ball.y<.72);
  const c0=P.filter(p=>p.t===0&&p.role!==0).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]||P.find(p=>p.t===0);
  if(keeperHasBall){act=userKeeper;swLock=0}else if(swLock>0)swLock-=dt;else if(c0!==act&&dist(c0,ball)<dist(act,ball)-1.5)act=c0;
  P.forEach(p=>{p.aiSlideCd=Math.max(0,(p.aiSlideCd||0)-dt);if(p.fall>0){p.fall-=dt;move(p,0,0,0,dt)}else if(SP&&SP.p===p)spMove(p,dt);else if(p===act&&p.role===0&&(dist(p,ball)>.82||ball.y>.72))ai(p,dt,ch[p.t]);else if(p===act)humanMove(p,dt);else ai(p,dt,ch[p.t]);if(p.t===1&&p.role&&lastTch===0&&p.aiSlideCd<=0&&dist(p,ball)<2.35&&ball.y<1.1){slide(p);p.aiSlideCd=3.2}if((p.role||p===act)&&!(SP&&SP.p===p)&&!(p.fall>0))touch(p,dt);slideStep(p,dt)});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz);if(d<1.1&&d>0){const k=(1.1-d)/2/d;a.x+=dx*k;a.z+=dz*k;b.x-=dx*k;b.z-=dz*k}}
 }
 $('sc').textContent=score[0]+' : '+score[1];const s=Math.ceil(time);$('tm').textContent=(half===1?'1-TAYM • ':'2-TAYM • ')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('pb').style.width=(charging?charge*100:0)+'%';labels();
}
function sync(dt){pose(RF,dt);ARs.forEach(a=>pose(a,dt));$('tc').style.visibility=st==='menu'?'hidden':'visible';if(st==='menu'){menuScene(dt);return}vis(true);if(crowdT>0)crowdT-=dt;crowdUpdate(false);
 tt+=dt;
 fxStep(dt);trailStep(dt);netStep(dt);const cr=CUT&&CUT.ref,rx=cr?cr[0]:cl(ball.x-4,-HW+2,HW-2),rz=cr?cr[1]:cl(ball.z+(ball.z>0?-5:5),-HH+1,HH-1),dx=rx-RF.x,dz=rz-RF.z,dd=Math.hypot(dx,dz),sp=Math.min(cr?9:6,dd*1.5*(cr?3:1));
 if(st!=='intro'){RF.vx=dx/(dd||1)*sp;RF.vz=dz/(dd||1)*sp;RF.x+=RF.vx*dt;RF.z+=RF.vz*dt;
 const fo=CUT&&CUT.p?CUT.p:ball,bx=fo.x-RF.x,bz=fo.z-RF.z,bl=Math.hypot(bx,bz)||1;RF.fx=bx/bl;RF.fz=bz/bl;}
 P.forEach(p=>pose(p,dt));ARs.forEach(a=>pose(a,dt));
 if(st==='play'&&act&&act.g.visible){
  dirArrow.visible=true;dirArrow.position.set(act.x,.075,act.z);
  const sa=!!(SP&&SP.p===act&&SP.type==='cor');dirArrow.rotation.y=sa?Math.atan2(SP.fx,SP.fz):Math.atan2(act.fx,act.fz);dirArrow.scale.setScalar(sa?2.6:1);
 }else dirArrow.visible=false;
pose(RF,dt);
 ball.m.position.set(ball.x,ball.y-.2,ball.z);ball.m.rotation.x+=ball.vz*dt*2;ball.m.rotation.z-=ball.vx*dt*2;
 sh.position.set(ball.x,.03,ball.z);sh.scale.setScalar(Math.max(.4,1-ball.y*.15));
 ar.position.set(act.x,.05,act.z);ar.visible=st==='play';
 const k=Math.min(1,dt*3),z=(innerWidth<innerHeight?1.5:1)*(1-.45*cameraZoom/100);
 cam.tx+=(ball.x*.85-cam.tx)*k;cam.tz+=(ball.z*.4-cam.tz)*k;
 if(st==='halftime'){C.position.set(0,14,HH-18);C.lookAt(0,0,HH+4)}else if(st==='intro'){const phase=introT<IT0?0:introT<IT1?1:introT<IT2?2:3;if(phase===0){if(introT<Math.min(5.2,IT0*.5)){C.position.set(0,1.7,RF.z-8.5);C.lookAt(0,1.45,RF.z+7)}else{C.position.set(0,10,HH+12);C.lookAt(0,.6,Math.max(1,HH*.35))}}else if(phase===1){const tn=Math.tan(C.fov*Math.PI/360)*C.aspect,dd=Math.max(11,introRow.w/2/tn*1.08+2);C.position.set(0,2.6,Math.min(introRow.z+dd,HH+1.5));C.lookAt(0,1.3,introRow.z)}else if(phase===2){const shot=Math.floor((introT-IT1)/2.4)%4;const focus=shot===1?P.find(p=>p.t===1&&p.role)||P.find(p=>p.t===1):P.find(p=>p.t===0&&p.role)||P[0];if(shot===0){C.position.set(focus.x+5,3.5,focus.z+6)}else if(shot===1){C.position.set(focus.x-6,2.8,focus.z-4)}else if(shot===2){C.position.set(0,7,HH+10)}else{C.position.set(focus.x+1,8,focus.z+9)}C.lookAt(focus.x,1.2,focus.z)}else{C.position.set(0,25,HH*.9);C.lookAt(0,0,0)}}else if(OFF){const a=OFF.ref;C.position.set(a.x+1.6,2.3,a.z-a.side*5.2);C.lookAt(a.x,1.6,a.z)}else if(CUT&&(CUT.ph==='run'||CUT.ph==='show'||CUT.ph==='walk')){const focus=CUT.p;const fx=focus.x, fz=focus.z;C.position.set(fx+5.2,4.1,fz+7.2);C.lookAt(fx,1.15,fz)}else if(SP&&SP.type==='cor'&&SP.p.t===0&&Math.abs(SP.p.x)<HW*.34){const k=SP.p,fx=SP.fx,fz=SP.fz;C.position.set(k.x-fx*5.2,3.4,k.z-fz*5.2);C.lookAt(k.x+fx*5,.35,k.z+fz*5)}else{C.position.set(cam.tx,27*z,cam.tz+31*z);C.lookAt(cam.tx,0,cam.tz)}if(PEN){C.position.set(PEN.sx-PEN.side*12,3.4,0);C.lookAt(PEN.gx,1.4,0)}penVis();if(shake>0){C.position.x+=(Math.random()-.5)*shake;C.position.y+=(Math.random()-.5)*shake*.6;shake=Math.max(0,shake-dt*2.2)}
}
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{aiSpd=+b.dataset.s;document.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===b))});
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{nT=+b.dataset.n;document.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('on',x===b))});
function startGame(){fs();try{ac=ac||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}ambStart();score=[0,0];offsidePlayers.clear();OFF=null;OUTWAIT=null;goalNets.forEach(n=>{n.g.position.x=n.home;netReset(n)});ARs.forEach(a=>{a.flagRaised=false;a.g.userData.assistantFlag.visible=false});$('halfScene').style.display='none';half=1;totalTime=({2:120,3:180,5:300,11:480})[nT];time=totalTime/2;half=1;pause=0;charge=0;charging=false;if(!shKeepOpp)opponentName=tournamentOn?(tourOpponents[tourMatch]||'Turnir finali'):(teamName==='Real Madrid'?'Barcelona':'Real Madrid');build(nT);reset();beep(1200,.5);$('msg').textContent='';$('menu').style.display='none';$('pm').style.display='none';$('pz').style.display='block';$('hud').classList.add('live');$('teamsLine').textContent=teamName+'  vs  '+opponentName;$('teamsLine').style.display='block';$('roundLine').textContent=tournamentOn?('TURNIR • '+(tourMatch+1)+'-O‘YIN / 3'):'';SP=null;sprint=false;pressT=0;gkOutT=0;PEN=null;CUT=null;SO=null;cY.visible=cR.visible=false;$('hint').style.display='none';$('cardNotice').style.display='none';
 // Jamoalar avval tunnel oldida saf tortadi, keyin maydonga yurib chiqadi.
 introT=0;introTargets=[];
 shBuildIntro();
 $('intro').classList.add('show');st='intro'};$('go').onclick=()=>{$('menu').classList.add('setup-active');$('setup').style.display='flex';$('tournament').style.display='flex'};$('go2').onclick=startGame;
// Portret telefonda o‘yin maydoni CSS orqali gorizontal ko‘rinishga aylantiriladi.
$('exitBtn').onclick=()=>{$('exitConfirm').style.display='flex'};$('exitNo').onclick=()=>{$('exitConfirm').style.display='none'};$('exitYes').onclick=()=>{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});$('exitConfirm').style.display='none';try{window.close()}catch(e){}$('pt').textContent='Brauzer oynani avtomatik yopa olmasa, bu sahifani qo‘lda yoping.';$('pm').style.display='flex';$('rs1').style.display='none';$('rs2').style.display='none';$('rs3').style.display='';$('res2').textContent='';st='end'};$('rs3').onclick=()=>{$('pm').style.display='none';$('rs2').style.display='';$('rs1').style.display='';$('menu').classList.remove('setup-active');$('setup').style.display='none';$('menu').style.display='flex';$('hud').classList.remove('live');$('teamsLine').style.display='none';$('pz').style.display='none';st='menu'};
$('teamPick').onchange=e=>{teamName=e.target.value};$('tourBtn').onclick=()=>{tournamentOn=!tournamentOn;tourMatch=0;$('tourBtn').textContent='Turnir: '+(tournamentOn?'Yoqilgan':'O‘chiq');if(tournamentOn){teamName=$('teamPick').value;}};
function tournamentResult(){if(!tournamentOn)return;const won=score[0]>score[1];$('roundLine').textContent='TURNIR • '+Math.min(tourMatch+1,3)+'-O‘YIN / 3';if(won){tourMatch++;if(tourMatch>=tourOpponents.length){$('pt').textContent='TURNIR G‘OLIBI!';$('rs2').style.display='none';$('res2').textContent=teamName+' chempion bo‘ldi!'}else{$('pt').textContent='G‘ALABA! Keyingi raqib: '+tourOpponents[tourMatch];$('rs2').textContent='Keyingi o‘yin';$('rs2').style.display=''}}else{$('pt').textContent='Turnir yakunlandi';$('rs2').style.display='none';$('res2').textContent='Bu safar finalga chiqa olmadingiz.'}}
function openSettings(){ $('settings').style.display='flex';$('soundToggle').textContent=soundOn?'Yoqilgan':'O‘chirilgan';$('zoomValue').textContent=cameraZoom+'%';}
$('settingsMain').onclick=openSettings;$('settingsPause').onclick=openSettings;$('settingsClose').onclick=()=>{$('settings').style.display='none'};
$('soundToggle').onclick=()=>{soundOn=!soundOn;$('soundToggle').textContent=soundOn?'Yoqilgan':'O‘chirilgan';if(!soundOn&&amb)amb.gain.value=0};
function setZoom(v){cameraZoom=Math.max(0,Math.min(100,v));$('zoomValue').textContent=cameraZoom+'%'}
$('zoomDown').onclick=()=>setZoom(cameraZoom-10);$('zoomUp').onclick=()=>setZoom(cameraZoom+10);
$('layoutToggle').onclick=()=>{layoutSwapped=!layoutSwapped;$('tc').style.flexDirection=layoutSwapped?'row-reverse':'row';$('layoutToggle').textContent=layoutSwapped?'Asl holat':'Almashtirish'};
build(3);let last=performance.now();
let fpsA=0,fpsN=0,upBlock=0,lodNow=LITE?'hi':'orig';
function applyRes(){R.setPixelRatio(RES);rs()}
function fpsAdapt(raw){if(!LITE||st==='menu'||document.hidden||raw>.5||raw<=0){return}fpsA+=raw;fpsN++;if(fpsA<1.6)return;const fps=fpsN/fpsA;fpsA=fpsN=0;const now=performance.now();
 if(fps<27){upBlock=now+10000;if(RES>.6){RES=Math.max(.6,+(RES-.15).toFixed(2));applyRes()}else if(lodNow==='hi')setCharLOD('lo')}
 else if(fps>57&&RES<RESMAX&&now>upBlock){RES=Math.min(RESMAX,+(RES+.1).toFixed(2));applyRes()}}
(function lp(n){requestAnimationFrame(lp);const raw=(n-last)/1000,dt=Math.min(.05,raw);last=n;if(!FROZEN){update(dt);sync(dt)}R.render(S,C);fpsAdapt(raw)})(last);
const shHide=()=>{const l=document.getElementById('shLoad');if(l){l.style.transition='opacity .4s';l.style.opacity='0';setTimeout(()=>l.remove(),450)}};setTimeout(shHide,500);setTimeout(shHide,12000);

// ===== Yangi turnir menyusi: LaLiga / Jahon chempionati =====
const COUNTRY_LIST="AFG|Afghanistan|Afg\u2018oniston;ALB|Albania|Albaniya;ALG|Algeria|Jazoir;ASA|American Samoa|Amerika Samoasi;AND|Andorra|Andorra;ANG|Angola|Angola;AIA|Anguilla|Angilya;ATG|Antigua and Barbuda|Antigua va Barbuda;ARG|Argentina|Argentina;ARM|Armenia|Armaniston;ARU|Aruba|Aruba;AUS|Australia|Avstraliya;AUT|Austria|Avstriya;AZE|Azerbaijan|Ozarbayjon;BAH|Bahamas|Bagama orollari;BHR|Bahrain|Bahrayn;BAN|Bangladesh|Bangladesh;BRB|Barbados|Barbados;BLR|Belarus|Belarus;BEL|Belgium|Belgiya;BLZ|Belize|Beliz;BEN|Benin|Benin;BER|Bermuda|Bermuda;BHU|Bhutan|Butan;BOL|Bolivia|Boliviya;BIH|Bosnia and Herzegovina|Bosniya va Gersegovina;BOT|Botswana|Botsvana;BRA|Brazil|Braziliya;VGB|British Virgin Islands|Britaniya Virgin orollari;BRU|Brunei|Bruney;BUL|Bulgaria|Bolgariya;BFA|Burkina Faso|Burkina-Faso;BDI|Burundi|Burundi;CAM|Cambodia|Kambodja;CMR|Cameroon|Kamerun;CAN|Canada|Kanada;CPV|Cape Verde|Kabo-Verde;CAY|Cayman Islands|Kayman orollari;CTA|Central African Republic|Markaziy Afrika Respublikasi;CHA|Chad|Chad;CHI|Chile|Chili;CHN|China PR|Xitoy;TPE|Chinese Taipei|Xitoy Taybeyi;COL|Colombia|Kolumbiya;COM|Comoros|Komor orollari;CGO|Congo|Kongo;COD|DR Congo|Kongo DR;COK|Cook Islands|Kuk orollari;CRC|Costa Rica|Kosta-Rika;CRO|Croatia|Xorvatiya;CUB|Cuba|Kuba;CUW|Cura\u00e7ao|Kyurasao;CYP|Cyprus|Kipr;CZE|Czechia|Chexiya;DEN|Denmark|Daniya;DJI|Djibouti|Jibuti;DMA|Dominica|Dominika;DOM|Dominican Republic|Dominikan Respublikasi;ECU|Ecuador|Ekvador;EGY|Egypt|Misr;SLV|El Salvador|Salvador;ENG|England|Angliya;EQG|Equatorial Guinea|Ekvatorial Gvineya;ERI|Eritrea|Eritreya;EST|Estonia|Estoniya;SWZ|Eswatini|Esvatini;ETH|Ethiopia|Efiopiya;FRO|Faroe Islands|Farer orollari;FIJ|Fiji|Fidji;FIN|Finland|Finlyandiya;FRA|France|Fransiya;GAB|Gabon|Gabon;GAM|Gambia|Gambiya;GEO|Georgia|Gruziya;GER|Germany|Germaniya;GHA|Ghana|Gana;GIB|Gibraltar|Gibraltar;GRE|Greece|Gretsiya;GRN|Grenada|Grenada;GUM|Guam|Guam;GUA|Guatemala|Gvatemala;GUI|Guinea|Gvineya;GNB|Guinea-Bissau|Gvineya-Bisau;GUY|Guyana|Gayana;HAI|Haiti|Gaiti;HON|Honduras|Gonduras;HKG|Hong Kong|Gonkong;HUN|Hungary|Vengriya;ISL|Iceland|Islandiya;IND|India|Hindiston;IDN|Indonesia|Indoneziya;IRN|Iran|Eron;IRQ|Iraq|Iroq;ISR|Israel|Isroil;ITA|Italy|Italiya;CIV|Ivory Coast|Kot-d\u2018Ivuar;JAM|Jamaica|Yamayka;JPN|Japan|Yaponiya;JOR|Jordan|Iordaniya;KAZ|Kazakhstan|Qozog\u2018iston;KEN|Kenya|Keniya;KOS|Kosovo|Kosovo;KUW|Kuwait|Quvayt;KGZ|Kyrgyzstan|Qirg\u2018iziston;LAO|Laos|Laos;LVA|Latvia|Latviya;LBN|Lebanon|Livan;LES|Lesotho|Lesoto;LBR|Liberia|Liberiya;LBY|Libya|Liviya;LIE|Liechtenstein|Lixtenshteyn;LTU|Lithuania|Litva;LUX|Luxembourg|Lyuksemburg;MAC|Macau|Makao;MAD|Madagascar|Madagaskar;MWI|Malawi|Malavi;MAS|Malaysia|Malayziya;MDV|Maldives|Maldiv orollari;MLI|Mali|Mali;MLT|Malta|Malta;MTN|Mauritania|Mavritaniya;MRI|Mauritius|Mavrikiy;MEX|Mexico|Meksika;MDA|Moldova|Moldova;MNG|Mongolia|Mongoliya;MNE|Montenegro|Chernogoriya;MSR|Montserrat|Montserrat;MAR|Morocco|Marokash;MOZ|Mozambique|Mozambik;MYA|Myanmar|Myanma;NAM|Namibia|Namibiya;NEP|Nepal|Nepal;NED|Netherlands|Niderlandiya;NCL|New Caledonia|Yangi Kaledoniya;NZL|New Zealand|Yangi Zelandiya;NCA|Nicaragua|Nikaragua;NIG|Niger|Niger;NGA|Nigeria|Nigeriya;PRK|North Korea|Shimoliy Koreya;MKD|North Macedonia|Shimoliy Makedoniya;NIR|Northern Ireland|Shimoliy Irlandiya;NOR|Norway|Norvegiya;OMA|Oman|Ummon;PAK|Pakistan|Pokiston;PLE|Palestine|Falastin;PAN|Panama|Panama;PNG|Papua New Guinea|Papua-Yangi Gvineya;PAR|Paraguay|Paragvay;PER|Peru|Peru;PHI|Philippines|Filippin;POL|Poland|Polsha;POR|Portugal|Portugaliya;PUR|Puerto Rico|Puerto-Riko;QAT|Qatar|Qatar;IRL|Republic of Ireland|Irlandiya;ROU|Romania|Ruminiya;RUS|Russia|Rossiya;RWA|Rwanda|Ruanda;SKN|Saint Kitts and Nevis|Sent-Kits va Nevis;LCA|Saint Lucia|Sent-Lyusiya;VIN|Saint Vincent and the Grenadines|Sent-Vinsent va Grenadin;SAM|Samoa|Samoa;SMR|San Marino|San-Marino;STP|S\u00e3o Tom\u00e9 and Pr\u00edncipe|San-Tome va Prinsipi;KSA|Saudi Arabia|Saudiya Arabistoni;SCO|Scotland|Shotlandiya;SEN|Senegal|Senegal;SRB|Serbia|Serbiya;SEY|Seychelles|Seyshel orollari;SLE|Sierra Leone|Syerra-Leone;SIN|Singapore|Singapur;SVK|Slovakia|Slovakiya;SVN|Slovenia|Sloveniya;SOL|Solomon Islands|Solomon orollari;SOM|Somalia|Somali;RSA|South Africa|Janubiy Afrika;KOR|South Korea|Janubiy Koreya;SSD|South Sudan|Janubiy Sudan;ESP|Spain|Ispaniya;SRI|Sri Lanka|Shri-Lanka;SDN|Sudan|Sudan;SUR|Suriname|Surinam;SWE|Sweden|Shvetsiya;SUI|Switzerland|Shveytsariya;SYR|Syria|Suriya;TAH|Tahiti|Taiti;TJK|Tajikistan|Tojikiston;TAN|Tanzania|Tanzaniya;THA|Thailand|Tailand;TLS|Timor-Leste|Sharqiy Timor;TOG|Togo|Togo;TGA|Tonga|Tonga;TRI|Trinidad and Tobago|Trinidad va Tobago;TUN|Tunisia|Tunis;TUR|T\u00fcrkiye|Turkiya;TKM|Turkmenistan|Turkmaniston;TCA|Turks and Caicos Islands|Turks va Kaykos orollari;UGA|Uganda|Uganda;UKR|Ukraine|Ukraina;UAE|United Arab Emirates|Birlashgan Arab Amirliklari;USA|United States|AQSH;VIR|US Virgin Islands|AQSH Virgin orollari;URU|Uruguay|Urugvay;UZB|Uzbekistan|O\u2018zbekiston;VAN|Vanuatu|Vanuatu;VEN|Venezuela|Venesuela;VIE|Vietnam|Vyetnam;WAL|Wales|Uels;YEM|Yemen|Yaman;ZAM|Zambia|Zambiya;ZIM|Zimbabwe|Zimbabve".split(';').map(x=>{const a=x.split('|');return{code:a[0],en:a[1],name:a[2]}});
const FLOW_CLUBS=['Real Madrid','Barcelona','Atletico Madrid','Athletic Club','Villarreal','Real Betis','Celta Vigo','Real Sociedad','Sevilla','Valencia','Girona','Osasuna','Getafe','Espanyol','Mallorca','Rayo Vallecano','Alavés','Levante','Elche','Real Oviedo'];
const FLOW_COLORS=['#ffffff','#111111','#e52535','#1646b8','#f2cf22','#168b52','#ff7a00','#7b2cbf','#00bcd4','#ef4fa6','#8b5e3c','#9ca3af','#17324d','#b6ff00','#ff4d00','#4b5563','#f5f5dc','#8b0000'];
let shKeepOpp=false,flowMode='',flowTeamA='',flowTeamB='',kitSide=0,kitColors=['#ffffff','#183a8a'];
const flow=$('newFlow'),flowShow=(id)=>{['flowModes','flowTeams','flowKits'].forEach(x=>$(x).style.display=x===id?'flex':'none');flow.classList.toggle('kitStage',id==='flowKits')};
function flowOpen(){flow.classList.add('show');$('menu').style.display='none';flowMode='';flowTeamA='';flowTeamB='';flowShow('flowModes');$('flowTitle').textContent='FLYBALL';$('flowSub').textContent='O‘YIN TURINI TANLANG'}
const flowNorm=t=>String(t||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[‘’'`ʻʼ]/g,'');
function flowPick(name,btn){
 const isWorld=flowMode==='world',pool=isWorld?COUNTRY_LIST.map(c=>c.name):FLOW_CLUBS,rest=pool.filter(x=>x!==name);
 flowTeamA=name;flowTeamB=rest[Math.floor(Math.random()*rest.length)];
 $('selectedTeamLabel').textContent=name+' tanlandi';
 $('teamGrid').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===btn));
 // Tanlovdan so‘ng keyingi bosqich avtomatik ochiladi.
 flowKitScreen();
}
function flowRender(){
 const grid=$('teamGrid');grid.innerHTML='';const isWorld=flowMode==='world',q=flowNorm($('countrySearch').value.trim());
 const items=isWorld?COUNTRY_LIST.filter(c=>!q||flowNorm(c.name).includes(q)||flowNorm(c.en).includes(q)||flowNorm(c.code).includes(q)).map(c=>c.name):FLOW_CLUBS;
 items.forEach(n=>{const b=document.createElement('button');b.textContent=n;if(n===flowTeamA)b.classList.add('on');b.onclick=()=>flowPick(n,b);grid.appendChild(b)});
 if(!items.length){const p=document.createElement('p');p.textContent='Hech narsa topilmadi';p.style.color='#fff';grid.appendChild(p)}
}
function flowBuildTeams(){
 flowShow('flowTeams');const isWorld=flowMode==='world';
 $('countrySearch').style.display=isWorld?'block':'none';$('teamCount').textContent=isWorld?'DAVLATNI TANLANG':'LALIGA JAMOALARI';
 $('countrySearch').value='';flowRender();
}
function flowFilterCountries(){flowRender()}
function flowKitScreen(){
 flowShow('flowKits');$('kitNameA').textContent=flowTeamA;$('kitNameB').textContent=flowTeamB;$('shirtA').querySelector('.kitName').textContent=flowTeamA.toUpperCase().slice(0,14);$('shirtB').querySelector('.kitName').textContent=flowTeamB.toUpperCase().slice(0,14);
 $('shirtA').style.setProperty('--kit',kitColors[0]);$('shirtB').style.setProperty('--kit',kitColors[1]);
 renderPalette(0);renderPalette(1);
}
function renderPalette(side){const el=$('palette'+(side?'B':'A'));el.innerHTML='';FLOW_COLORS.forEach(col=>{const b=document.createElement('button');b.className='swatch';b.style.background=col;b.title=col;b.onclick=()=>{if(kitColors[1-side]===col){const t=$('flowToast');t.style.display='block';clearTimeout(window.__flowToastTimer);window.__flowToastTimer=setTimeout(()=>t.style.display='none',2000);return;}kitColors[side]=col;$(side?'shirtB':'shirtA').style.setProperty('--kit',col);};el.appendChild(b)});}
$('modeLiga').onclick=()=>{flowMode='liga';$('flowSub').textContent='LaLiga jamoasini tanlang';flowBuildTeams()};
$('modeWorld').onclick=()=>{if(nT!==11){const t=$('flowToast');t.textContent='Jahon chempionatida faqat 11:11 o‘ynaladi';t.style.display='block';clearTimeout(window.__flowToastTimer);window.__flowToastTimer=setTimeout(()=>{t.style.display='none';t.textContent='Bu rang faqat bitta jamoa uchun!'},2000)}flowMode='world';$('flowSub').textContent='Davlatingizni qidiring yoki ro‘yxatdan tanlang';flowBuildTeams();flowFilterCountries()};
$('countrySearch').addEventListener('input',flowFilterCountries);
$('flowBack').onclick=()=>flowShow('flowModes');
$('flowNext').onclick=()=>{if(!flowTeamA)return;flowKitScreen()};
$('kitBack').onclick=()=>flowBuildTeams();
$('colorA').onclick=()=>{kitSide=0;$('paletteA').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('colorB').onclick=()=>{kitSide=1;$('paletteB').scrollIntoView({block:'nearest',behavior:'smooth'})};
function applyTeamKit(t,col){const n=parseInt(col.slice(1),16);const trim=n^0x555555;P.filter(p=>p.t===t).forEach(p=>{p.kit=[n,0x222222,trim];faceFor(p)});}
const startGameOriginal=startGame;
$('flowStart').onclick=()=>{
 if(!flowTeamA||!flowTeamB||kitColors[0]===kitColors[1])return;
 // Liga faqat Liga klublari bilan, Jahon chempionati faqat davlatlar bilan.
 const validPool=flowMode==='world'?COUNTRY_LIST.map(c=>c.name):FLOW_CLUBS;
 if(!validPool.includes(flowTeamA)||!validPool.includes(flowTeamB))return;
 teamName=flowTeamA;opponentName=flowTeamB;if(flowMode==='world')nT=11;tournamentOn=false;shKeepOpp=true;
 startGameOriginal();
 applyTeamKit(0,kitColors[0]);applyTeamKit(1,kitColors[1]);
 flow.classList.remove('show');
};
$('go').onclick=()=>{$('menu').classList.add('setup-active');$('setup').style.display='flex'};$('go2').onclick=flowOpen;$('go2').textContent='DAVOM ETISH ▶';
{const b=document.createElement('button');b.textContent='← ORQAGA';b.onclick=()=>{flow.classList.remove('show');$('menu').style.display='flex'};$('flowModes').appendChild(b)}
$('rs3').addEventListener('click',()=>{flow.classList.remove('show');shKeepOpp=false});
const faceForOriginal=faceFor;
faceFor=function(p){
 const h=hs(p.playerName||'x'),SKT=[0xf6d3b5,0xf1c9a5,0xd9a273,0xc08a5a,0xa8734a,0x7a4f32,0x5a3a26],HRT=[0x1a1208,0x2b1a0e,0x3b2412,0x6b4423,0xc9a24a,0x9a4a20,0x777777];
 const kit=p.kit,shirt=kit?kit[0]:(p.role?TC[p.t]:TK[p.t]),shorts=kit?kit[1]:(p.t?0x222222:0xffffff),trim=kit?kit[2]:TC[p.t];
 const o={style:(h>>>4)%5,beard:(h>>>9)%4===0,band:(h>>>12)%6===0,bandCol:[0xffe600,0xff2bd6,0x00e5ff,0xffffff][(h>>>15)%4],num:p.num||Math.min(P.filter(q=>q.t===p.t).indexOf(p)+1,11),numCol:0xffffff,gk:p.role===0,boot:[0x111111,0xffffff,0xff7a00,0x00c2ff][(h>>>20)%4]};
 S.remove(p.g);p.g=human(p.role?shirt:shirt,shorts,trim,SKT[h%7],HRT[(h>>>3)%7],o);S.add(p.g);p.g.scale.setScalar((.95+((h>>>18)%11)/100)*HUMAN_SCALE);applyShannon(p);
 const tag=document.createElement('canvas');tag.width=256;tag.height=96;
 const cx=tag.getContext('2d');cx.clearRect(0,0,256,96);cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';
 cx.font='bold 25px Arial';cx.lineWidth=4;cx.strokeStyle='#101010';cx.fillStyle='#ffffff';
 const nmTxt=String(p.playerName||'PLAYER').toUpperCase().slice(0,18);
 cx.strokeText(nmTxt,128,22);cx.fillText(nmTxt,128,22);
 cx.font='bold 48px Arial';cx.lineWidth=5;const numTxt=String(p.num||'');
 cx.strokeText(numTxt,128,66);cx.fillText(numTxt,128,66);
 const tex=new THREE.CanvasTexture(tag);
 const label=new THREE.Mesh(new THREE.PlaneGeometry(.30,.17),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
 const mdl=p.g.userData.shModel,bone=mdl&&mdl.getObjectByName('mixamorig5Spine2');
 if(bone){bone.attach(label);label.position.set(0,0,-.145);label.rotation.set(0,Math.PI,0);}
 else{label.position.set(0,1.27,-.205);label.rotation.y=Math.PI;p.g.add(label);}
};
const buildOriginal=build;
const SQDB={"L": {"Real Madrid": "Courtois#1|Alexander-Arnold#12,Militão#3,Huijsen#24,Carreras#18|Valverde#8,Tchouaméni#14,Bellingham#5,Güler#15|Mbappé#10,Vinícius Jr#7", "Barcelona": "Joan García#13|Koundé#23,Cubarsí#5,Araujo#4,Balde#3|Pedri#8,De Jong#21,Yamal#10,Raphinha#11|Lewandowski#9,Ferran Torres#7", "Atletico Madrid": "Oblak#13|Molina#16,Giménez#2,Le Normand#24,Hancko#17|Llorente#14,Koke#6,Gallagher#4,Baena#10|Griezmann#7,J. Álvarez#19", "Athletic Club": "Unai Simón#1|De Marcos#18,Vivian#3,Laporte#14,Yuri#17|Galarreta#4,Sancet#8,Berenguer#7,N. Williams#10|Guruzeta#12,I. Williams#9", "Villarreal": "Luiz Júnior|Foyth,Logan Costa,Rafa Marín,Cardona|Comesaña,Gueye,Moleiro,Buchanan|Mikautadze,Gerard Moreno", "Real Betis": "Valles|Bellerín,Natan,Llorente,Perraud|Fornals,Lo Celso,Amrabat,Isco|Antony,Cucho Hernández", "Celta Vigo": "Radu|Mallo,Starfelt,Marcos Alonso,Carreira|Moriba,Beltrán,Hugo Álvarez,Aspas|Borja Iglesias,Swedberg", "Real Sociedad": "Remiro|Aramburu,Zubeldia,Caleta-Car,Aihen|Turrientes,Brais Méndez,Kubo,Sergio Gómez|Oyarzabal,Óskarsson", "Sevilla": "Vlachodimos|Carmona,Kike Salas,Marcão,Pedrosa|Gudelj,Saúl,Sow,Lukébakio|Isaac Romero,Akor Adams", "Valencia": "Dimitrievski|Correia,Tárrega,Cömert,J. Vázquez|Pepelu,Javi Guerra,Diego López,Rioja|Hugo Duro,Sadiq", "Girona": "Gazzaniga|Arnau Martínez,Krejčí,Juanpe,Blind|Yangel Herrera,Van de Beek,Ounahi,Tsygankov|Stuani,Bryan Gil", "Osasuna": "Herrera|Rosier,Catena,Boyomo,Bretones|Torró,Moncayola,Oroz,Moi Gómez|Budimir,Raúl García", "Getafe": "Soria|Iglesias,Djené,Duarte,Diego Rico|Milla,Arambarri,Uche,Liso|Mayoral,Satriano", "Espanyol": "Dmitrović|El Hilali,Cabrera,Calero,Romero|Expósito,Pol Lozano,Urko González,Dolan|Puado,Roberto", "Mallorca": "Leo Román|Mojica,Valjent,Raíllo,Maffeo|Samú Costa,Morlanes,Darder,Asano|Muriqi,Mateo Joseph", "Rayo Vallecano": "Batalla|Ratiu,Lejeune,Mumin,Chavarría|Pathé Ciss,Unai López,Isi Palazón,Álvaro García|De Frutos,Camello", "Alavés": "Sivera|Tenaglia,Parada,Abqar,Manu Sánchez|Blanco,Guridi,Aleix Garrido,Carlos Vicente|Toni Martínez,Kike García", "Levante": "Cuñat|Toljan,Elgezabal,Matturro,Manu Sánchez|Oriol Rey,Pablo Martínez,Carlos Álvarez,Brugué|Etta Eyong,Iván Romero", "Elche": "Iñaki Peña|Álvaro Núñez,Affengruber,Bigas,Pedrosa|Febas,Aguado,Diangana,Valera|Rafa Mir,Álvaro Rodríguez", "Real Oviedo": "Escandell|Dani Calvo,Costas,Carmo,Alhassane|Colombatto,Reina,Ilyas,Hassan|Fede Viñas,Chaira"}, "N": {"Argentina": "E. Martínez#23|Molina#26,Romero#13,Otamendi#19,Tagliafico#3|De Paul#7,Mac Allister#20,E. Fernández#24,Almada#16|Messi#10,J. Álvarez#9", "Brazil": "Alisson#1|Danilo#2,Marquinhos#4,G. Magalhães#3,Wendell#6|Casemiro#5,B. Guimarães#8,Paquetá#10,Raphinha#11|Vinícius Jr#7,Rodrygo#19", "France": "Maignan#16|Koundé#5,Saliba#17,Upamecano#4,T. Hernández#22|Tchouaméni#8,Kanté#13,Olise#11,Dembélé#7|Mbappé#10,Thuram#9", "England": "Pickford#1|Walker#2,Stones#5,Guéhi#6,Shaw#3|Rice#4,Bellingham#10,Foden#11,Saka#7|Kane#9,Palmer#20", "Spain": "U. Simón#23|Carvajal#2,Le Normand#3,Laporte#14,Cucurella#24|Rodri#16,Pedri#20,Fabián#8,Yamal#19|Oyarzabal#21,N. Williams#17", "Germany": "Baumann#12|Kimmich#6,Rüdiger#2,Tah#4,Raum#3|Gündoğan#21,Andrich#23,Musiala#10,Wirtz#17|Havertz#7,Füllkrug#9", "Portugal": "D. Costa#22|Cancelo#20,R. Dias#4,Inácio#25,N. Mendes#19|Vitinha#23,B. Fernandes#8,B. Silva#10,Neves#15|Ronaldo#7,Leão#17", "Netherlands": "Verbruggen#1|Dumfries#22,Van Dijk#4,De Vrij#6,Aké#5|De Jong#21,Reijnders#14,Simons#7,Gakpo#11|Depay#10,Weghorst#9", "Belgium": "Courtois#1|Castagne#21,Faes#3,Debast#4,Theate#5|Tielemans#8,Onana#6,De Bruyne#7,Doku#11|Lukaku#9,Trossard#10", "Croatia": "Livaković#1|Stanišić#2,Šutalo#6,Gvardiol#4,Sosa#19|Modrić#10,Brozović#11,Kovačić#8,Majer#7|Kramarić#9,Budimir#17", "Italy": "Donnarumma#1|Di Lorenzo#2,Bastoni#23,Calafiori#5,Dimarco#3|Barella#18,Tonali#8,Frattesi#16,Pellegrini#10|Retegui#9,Kean#7", "Uruguay": "Rochet#1|Nández#8,Giménez#2,Araújo#4,Olivera#16|Valverde#15,Bentancur#6,De la Cruz#10,Ugarte#5|Núñez#19,Suárez#9", "Colombia": "Vargas#1|Muñoz#2,D. Sánchez#23,Lucumí#3,Mojica#17|Ríos#6,Lerma#16,J. Rodríguez#10,Arias#11|L. Díaz#7,Córdoba#9", "Mexico": "Malagón#1|Gallardo#23,Montes#3,Vásquez#5,Sánchez#2|Álvarez#4,Romo#7,Pineda#10,Lainez#11|Giménez#9,Jiménez#19", "United States": "Turner#1|Dest#2,Richards#3,Ream#13,Robinson#5|McKennie#8,Adams#4,Reyna#7,Musah#6|Pulisic#10,Balogun#20", "Japan": "Suzuki#1|Sugawara#2,Itakura#3,Tomiyasu#22,Nakayama#5|Endo#6,Morita#7,Kubo#20,Mitoma#10|Ueda#18,Minamino#8", "South Korea": "Jo H. W.#21|Seol Y. W.#22,Kim M. J.#4,Kim J. S.#15,Lee T. S.#20|Hwang I. B.#6,Lee J. S.#10,Lee K. I.#18,Hwang H. C.#11|Son H. M.#7,Oh H. G.#9", "Morocco": "Bounou#1|Hakimi#2,Aguerd#5,Saïss#6,Mazraoui#3|Amrabat#4,Ounahi#8,Ziyech#7,Brahim Díaz#10|En-Nesyri#19,Boufal#17", "Senegal": "Mendy#16|Sabaly#15,Koulibaly#3,Diallo#22,Jakobs#14|Gueye#5,Kouyaté#8,Sarr#18,Mané#10|Jackson#9,Dia#7", "Uzbekistan": "Yusupov#1|Khusanov#4,Ashurmatov#3,Nasrullaev#2,Alikulov#5|Shukurov#6,Jaloliddinov#8,Fayzullaev#7,Masharipov#10|Shomurodov#14,Urunov#9", "Norway": "Nyland#1|Ryerson#2,Ajer#4,Østigård#5,Heggem#3|Berge#8,Ødegaard#10,Aursnes#6,Nusa#11|Haaland#9,Sørloth#19", "Denmark": "Schmeichel#1|Kristensen#13,Andersen#6,Vestergaard#3,Maehle#5|Højbjerg#23,Eriksen#10,Delaney#8,Skov Olsen#11|Højlund#9,Dolberg#12", "Switzerland": "Sommer#1|Widmer#3,Akanji#5,Elvedi#4,Rodríguez#13|Xhaka#10,Freuler#8,Vargas#17,Ndoye#19|Embolo#7,Amdouni#9", "Egypt": "El Shenawy#1|Hany#2,Hegazi#6,Abdelmonem#4,Fatouh#3|Elneny#17,Attia#8,Trezeguet#7,Mostafa Mohamed#9|Salah#10,Marmoush#22", "Nigeria": "Nwabali#1|Aina#2,Troost-Ekong#5,Bassey#3,Sanusi#12|Ndidi#4,Iwobi#17,Lookman#18,Chukwueze#21|Osimhen#9,Adams#20", "Canada": "Crépeau#1|Johnston#2,Cornelius#13,Miller#3,Davies#19|Eustáquio#7,Osorio#21,Buchanan#11,Larin#9|David#20,Ugbo#10", "Ecuador": "Galíndez#1|Preciado#17,Hincapié#3,Pacho#4,Estupiñán#7|Caicedo#23,Franco#8,Páez#10,Plata#19|Valencia#13,Rodríguez#9", "Algeria": "Mandrea#1|Atal#20,Mandi#2,Bensebaini#5,Aït-Nouri#21|Bennacer#22,Zerrouki#6,Mahrez#7,Boudaoui#14|Bounedjah#9,Amoura#17"}};
const SQCACHE={};
function shParse(str){if(!str)return null;const sec=str.split('|');if(sec.length<4)return null;return sec.map(x=>x.split(',').map(it=>{const i=it.lastIndexOf('#');return i>0?{n:it.slice(0,i).trim(),num:+it.slice(i+1)}:{n:it.trim(),num:0}}))}
function shPools(club){
 if(SQCACHE[club])return SQCACHE[club];
 const c=COUNTRY_LIST.find(x=>x.name===club),en=c?c.en:club;
 let pools=shParse(SQDB.L[club])||shParse(SQDB.N[en]);
 SQCACHE[club]=pools||null;return SQCACHE[club];
}
const SHAUTO={0:[1,12,13],1:[2,3,4,5,15,16],2:[6,8,7,10,14,17],3:[9,11,19,18]};
build=function(n){
 buildOriginal(n);
 const cnt={};
 P.forEach(p=>{
  const club=p.t===0?teamName:opponentName,pools=shPools(club),r=p.role,k=p.t+'_'+r;cnt[k]=(cnt[k]||0)+1;const i=cnt[k]-1;
  let nm,num;
  if(pools){const it=pools[r]&&pools[r][i];if(it){nm=it.n;num=it.num}}
  else{const old=squads[club];if(old){const ix=P.filter(q=>q.t===p.t).indexOf(p);nm=old[ix]}}
  if(!nm){const c=COUNTRY_LIST.find(x=>x.name===club);nm=(c?c.name:club).toUpperCase()}
  if(!num)num=(SHAUTO[r]||[i+2])[i]||(10+i);
  p.playerName=nm;p.num=num;faceFor(p);
 });
 act=P.find(p=>p.t===0&&p.role)||P[0];
};
const syncOriginal=sync;
sync=function(dt){syncOriginal(dt);const tag=$('ballOwner');if(st==='play'&&ball.y<2.5){const owner=P.filter(p=>dist(p,ball)<1.35).sort((a,b)=>dist(a,ball)-dist(b,ball))[0];if(owner){const v=new THREE.Vector3(owner.x,2.35,owner.z).project(C);if(v.z<1){tag.style.display='block';tag.style.left=((v.x+1)*innerWidth/2)+'px';tag.style.top=((1-v.y)*innerHeight/2)+'px';tag.textContent=owner.playerName||'';}else tag.style.display='none';}else tag.style.display='none';}else tag.style.display='none';};

// ===================== PRO QO'SHIMCHALAR: takroriy efir, o'yin boshlanishi, kadr almashuvi =====================
const wipeEl=$('wipe'),repTag=$('repTag'),repSub=$('repSub');
const TR={busy:false};
function transition(mid,done){
 if(TR.busy)return false;TR.busy=true;
 wipeEl.classList.remove('go');void wipeEl.offsetWidth;wipeEl.classList.add('go');
 setTimeout(()=>{try{if(mid)mid()}catch(e){console.warn(e)}},430);
 setTimeout(()=>{wipeEl.classList.remove('go');TR.busy=false;try{if(done)done()}catch(e){console.warn(e)}},900);
 return true}
let cineOn=false;
function cineClass(){const on=st==='intro'||st==='halftime'||st==='replay';if(on!==cineOn){cineOn=on;document.body.classList.toggle('cine',on)}}
function skipAny(){if(TR.busy)return;if(st==='intro')skipIntro();else if(st==='halftime')skipHalftime();else if(st==='replay')repNext()}
document.addEventListener('pointerdown',e=>{if(st==='intro'||st==='halftime'||st==='replay'){skipAny()}},true);

// ---------- O'yin boshlanishi (kickoff) ----------
let KO=null,firstKT=0;
function setupKickoff(kt){
 if(SO||!P.length)return;
 const outf=P.filter(p=>p.t===kt&&p.role);if(!outf.length)return;
 const dir=teamDir(kt),FS=FIELD_SCALE;
 const taker=outf.slice().sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0];
 const mate=outf.filter(p=>p!==taker).sort((a,b)=>dist(a,taker)-dist(b,taker))[0];
 ball.x=ball.z=0;ball.y=.4;ball.vx=ball.vy=ball.vz=0;
 taker.x=-dir*.9;taker.z=0;taker.vx=taker.vz=0;taker.fx=dir;taker.fz=0;taker.cool=0;
 if(mate){mate.x=-dir*2.6*FS;mate.z=(mate.hz>=0?1:-1)*4*FS;mate.vx=mate.vz=0;mate.fx=dir;mate.fz=0}
 if(kt===0)act=taker;else act=P.find(p=>p.t===0&&p.role)||act;
 pause=0;swLock=0;lock=kt;lockT=99;lastTch=kt;charge=0;charging=false;SP=null;
 KO={t:kt,taker:taker,mate:mate,timer:0,passed:false};
 REC.floor=REC.clock;
 const h=$('hint');if(kt===0){h.textContent='Boshlash uchun PAS tugmasini bosing';h.style.display='block'}else{h.textContent='Raqib o‘yinni boshlamoqda';h.style.display='block'}
 beep(900,.25)}
function koEnd(){KO=null;const h=$('hint');if(h)h.style.display='none'}
function koTick(dt){
 const K=KO;K.timer+=dt;
 ball.x=ball.z=0;ball.y=.4;ball.vx=ball.vy=ball.vz=0;
 P.forEach(p=>{p.vx=p.vz=0;p.dv=-1});
 const t=K.taker;
 if(K.t===0){
  if(charging)charge=Math.min(1,charge+dt*1.8);
  const[x,z]=inp(),l=Math.hypot(x,z);
  if(l>.25){t.fx+=(x/l-t.fx)*Math.min(1,dt*10);t.fz+=(z/l-t.fz)*Math.min(1,dt*10);const n=Math.hypot(t.fx,t.fz)||1;t.fx/=n;t.fz/=n}
  if(K.timer>10)koAuto()
 }else if(K.timer>1.6)koAuto();
}
function koAuto(){const K=KO,t=K.taker,m=K.mate;if(!K||K.passed)return;const dx=m?m.x-t.x:teamDir(t.t),dz=m?m.z-t.z:0;const d=Math.hypot(dx,dz)||1;kick(t,dx,dz,Math.min(7+d*.6,14),.8)}
const _kickKO=kick;
kick=function(p,dx,dz,pw,lift){
 if(KO&&!KO.passed&&st==='play'){if(p!==KO.taker||pw>21)return;KO.passed=true;const k=KO;koEnd();lock=k.t;lockT=.4;charge=0;charging=false}
 else if(pw>=19)noteShot(p,dx,dz,pw);
 return _kickKO.apply(this,arguments)};
const _shootKO=shootBall;
shootBall=function(p){if(KO&&!KO.passed){charge=0;return}return _shootKO.apply(this,arguments)};
const _skipIntroPro=skipIntro;
skipIntro=function(){if(st!=='intro'||TR.busy)return;transition(()=>{GOALEVT=null;SHOT=null;CHANCE=null;REP=null;KO=null;chanceCool=0;REC.n=0;REC.head=0;REC.ents=null;REC.clock=0;REC.floor=0;_skipIntroPro();firstKT=Math.random()<.5?0:1;setupKickoff(firstKT)},null)};
const _finHalfPro=finishHalftime;
finishHalftime=function(){if(st!=='halftime'||TR.busy)return;transition(()=>{_finHalfPro();setupKickoff(1-firstKT)},null)};

// ---------- Yozib borish (takroriy efir uchun) ----------
const REC={cap:300,clock:0,acc:0,floor:0,n:0,head:0,ents:null,nb:0,E:0,F:0,buf:null,tm:null};
const NETN=5;
function entList(){return [].concat(P,[RF],ARs)}
function bonesOf(o){const u=o.g.userData;if(u.shBones)return u.shBones;if(!u.shModel)return null;const b=[];u.shModel.traverse(n=>{if(n.isBone)b.push(n)});u.shBones=b;return b}
function recInit(list){
 let nb=0;for(const o of list){const b=bonesOf(o);if(b&&b.length){nb=b.length;break}}
 REC.ents=list;REC.nb=nb;REC.E=6+nb*4+3;REC.F=5+2*NETN+list.length*REC.E;
 REC.buf=new Float32Array(REC.F*REC.cap);REC.tm=new Float32Array(REC.cap);REC.n=0;REC.head=0}
function recFrame(dt){
 REC.clock+=dt;REC.acc+=dt;if(REC.acc<1/31)return;REC.acc=0;
 const list=entList();
 if(!REC.ents||REC.ents.length!==list.length||REC.ents[0]!==list[0]||(REC.nb===0&&list.some(o=>{const b=bonesOf(o);return b&&b.length})))recInit(list);
 const B=REC.buf,F=REC.F,E=REC.E,nb=REC.nb;let o=REC.head*F;
 B[o++]=ball.m.position.x;B[o++]=ball.m.position.y;B[o++]=ball.m.position.z;B[o++]=ball.m.rotation.x;B[o++]=ball.m.rotation.z;
 for(let i=0;i<2;i++){const n=goalNets[i];if(n){B[o++]=n.amp||0;B[o++]=n.cy||0;B[o++]=n.cz||0;B[o++]=n.sig||1;B[o++]=n.active?1:0}else{o+=NETN}}
 for(let k=0;k<list.length;k++){const e=list[k],g=e.g;
  B[o++]=g.position.x;B[o++]=g.position.y;B[o++]=g.position.z;B[o++]=g.rotation.x;B[o++]=g.rotation.y;B[o++]=g.rotation.z;
  const bs=bonesOf(e);
  if(bs&&bs.length===nb){for(let j=0;j<nb;j++){const q=bs[j].quaternion;B[o++]=q.x;B[o++]=q.y;B[o++]=q.z;B[o++]=q.w}const hp=bs[0].position;B[o++]=hp.x;B[o++]=hp.y;B[o++]=hp.z}
  else{for(let j=0;j<nb*4+3;j++)B[o++]=j%4===3?1:0}}
 REC.tm[REC.head]=REC.clock;REC.head=(REC.head+1)%REC.cap;if(REC.n<REC.cap)REC.n++}
function recIdx(k){return (REC.head-REC.n+k+REC.cap*2)%REC.cap}
function recFind(t){let lo=0,hi=REC.n-1;while(lo<hi){const m=(lo+hi+1)>>1;if(REC.tm[recIdx(m)]<=t)lo=m;else hi=m-1}return lo}
const _resetRec=reset;reset=function(){_resetRec.apply(this,arguments);REC.floor=REC.clock};
const _outRec=out;out=function(kind,skipDelay){const r=_outRec.apply(this,arguments);if(skipDelay)REC.floor=REC.clock;if(kind==='end'&&!skipDelay)noteWide();return r};

// ---------- Voqealar: gol va xavfli vaziyat ----------
let GOALEVT=null,SHOT=null,CHANCE=null,chanceCool=0,REP=null;
const _goalRep=goal;
goal=function(t){const was=SO;_goalRep.apply(this,arguments);if(!was&&!SO){GOALEVT={clock:REC.clock,t:t};CHANCE=null}};
function noteShot(p,dx,dz,pw){
 const g=teamDir(p.t)*HW,l=Math.hypot(dx,dz)||1;if(dx/l*teamDir(p.t)<.25)return;
 const zAt=ball.z+dz/dx*(g-ball.x);if(Math.abs(g-ball.x)>36*FIELD_SCALE||Math.abs(zAt)>GW+3.5)return;
 SHOT={t:p.t,clock:REC.clock,side:Math.sign(g)||1}}
function chanceEvt(type){
 if(!SHOT||REC.clock-SHOT.clock>4.5||GOALEVT||chanceCool>REC.clock||CHANCE||SO||PEN)return;
 CHANCE={clock:REC.clock,shot:SHOT.clock,type:type,side:SHOT.side}}
function noteWide(){if(SHOT&&Math.abs(ball.z)<GW+6&&Math.sign(ball.x)===SHOT.side)chanceEvt('wide')}
const _cgf=collideGoalFrame;
collideGoalFrame=function(){const vx=ball.vx,vy=ball.vy,vz=ball.vz;_cgf();if(ball.vx!==vx||ball.vy!==vy||ball.vz!==vz)chanceEvt('post')};
const _contactRep=contact;
contact=function(p,Rr,sg){_contactRep.apply(this,arguments);if(p.role===0&&SHOT&&p.t!==SHOT.t&&p.sv>.2)chanceEvt('save')};

// ---------- Takroriy efir ----------
const qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
function repSample(t,fn){
 if(REC.n<2)return;const k=recFind(t),k2=Math.min(k+1,REC.n-1),i0=recIdx(k),i1=recIdx(k2);
 const t0=REC.tm[i0],t1=REC.tm[i1],f=t1>t0?Math.min(1,Math.max(0,(t-t0)/(t1-t0))):0;fn(i0*REC.F,i1*REC.F,f)}
function ang(a,b,f){let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*f}
function repApply(t){
 const B=REC.buf,E=REC.E,nb=REC.nb,list=REC.ents;
 repSample(t,(o0,o1,f)=>{
  const L=(a,b)=>a+(b-a)*f;
  const bx=L(B[o0],B[o1]),by=L(B[o0+1],B[o1+1]),bz=L(B[o0+2],B[o1+2]);
  ball.m.position.set(bx,by,bz);ball.m.rotation.x=L(B[o0+3],B[o1+3]);ball.m.rotation.z=L(B[o0+4],B[o1+4]);
  sh.position.set(bx,.03,bz);sh.scale.setScalar(Math.max(.4,1-(by+.2)*.15));
  REP.bx=bx;REP.by=by;REP.bz=bz;
  for(let i=0;i<2;i++){const n=goalNets[i];if(!n)continue;const a=5+i*NETN,amp=L(B[o0+a],B[o1+a]);
   if(Math.abs(amp)>1e-4||n._rd){n.amp=amp;n.cy=B[o0+a+1];n.cz=B[o0+a+2];n.sig=B[o0+a+3]||1;netApply(n);n._rd=Math.abs(amp)>1e-4}}
  const base=5+2*NETN;
  for(let k=0;k<list.length;k++){const e=list[k],g=e.g,s0=o0+base+k*E,s1=o1+base+k*E;
   g.position.set(L(B[s0],B[s1]),L(B[s0+1],B[s1+1]),L(B[s0+2],B[s1+2]));
   g.rotation.set(L(B[s0+3],B[s1+3]),ang(B[s0+4],B[s1+4],f),L(B[s0+5],B[s1+5]));
   const bs=e.g.userData.shBones;
   if(bs&&bs.length===nb){let q=s0+6,r=s1+6;for(let j=0;j<nb;j++,q+=4,r+=4){qa.set(B[q],B[q+1],B[q+2],B[q+3]);qb.set(B[r],B[r+1],B[r+2],B[r+3]);bs[j].quaternion.copy(qa).slerp(qb,f)}
    bs[0].position.set(L(B[q],B[r]),L(B[q+1],B[r+1]),L(B[q+2],B[r+2]))}
  }})}
function repCamera(dt,snap){
 const R_=REP,ang_=R_.angles[R_.idx],cm=R_.cam,bx=R_.bx,by=R_.by,bz=R_.bz;let tx,ty,tz,fov;
 if(ang_==='A'){tx=bx*.9;ty=10.5;tz=-(HH+12);fov=36}
 else if(ang_==='B'){tx=R_.side*(HW+9);ty=4.6;tz=Math.max(-8,Math.min(8,bz*.35));fov=52}
 else{tx=bx*.85;ty=17;tz=HH+9;fov=40}
 const k=snap?1:1-Math.exp(-dt*3.2),k2=snap?1:1-Math.exp(-dt*6.5);
 cm.x+=(tx-cm.x)*k;cm.y+=(ty-cm.y)*k;cm.z+=(tz-cm.z)*k;cm.lx+=(bx-cm.lx)*k2;cm.ly+=(Math.max(by,.6)-cm.ly)*k2;cm.lz+=(bz-cm.lz)*k2;
 if(C.fov!==fov){C.fov=fov;C.updateProjectionMatrix()}
 C.position.set(cm.x,cm.y,cm.z);C.lookAt(cm.lx,cm.ly,cm.lz)}
function repEnter(i){
 const R_=REP;R_.idx=i;R_.pos=R_.t0;R_.phase='play';
 repApply(R_.pos);const cm=R_.cam;cm.x=C.position.x;cm.y=C.position.y;cm.z=C.position.z;cm.lx=R_.bx;cm.ly=R_.by;cm.lz=R_.bz;repCamera(0,true);
 repTag.classList.add('on');repSub.textContent=(R_.kind==='goal'?'GOL':'XAVFLI HUJUM')+(R_.angles.length>1?'  '+(i+1)+'/'+R_.angles.length:'')}
function repTick(dt){
 const R_=REP;if(!R_)return;
 if(R_.phase==='play'){
  const slow=R_.pos>R_.key-.7&&R_.pos<R_.key+.45;R_.pos+=dt*(slow?.45:1);
  if(R_.pos>=R_.t1){R_.phase='wait';repNext();return}
  repApply(R_.pos);repCamera(dt,false)}
 else if(R_.phase==='wait'){repCamera(dt,false)}
 crowdUpdate(false);cineClass()}
function repNext(){
 const R_=REP;if(!R_||TR.busy)return;
 if(R_.idx+1<R_.angles.length){R_.phase='wait';transition(()=>repEnter(R_.idx+1),null)}
 else{R_.phase='wait';transition(repEnd,null)}}
function repEnd(){
 const R_=REP;if(!R_)return;
 goalNets.forEach((n,i)=>{const sv=R_.netSave[i];if(sv){Object.assign(n,sv);netApply(n)}});
 C.fov=55;C.updateProjectionMatrix();repTag.classList.remove('on');
 if(R_.kind==='goal')pause=Math.min(pause,.05);else chanceCool=REC.clock+40;
 st='play';REP=null;REC.acc=0;cineClass()}
function repStart(kind,key,shotClock,side){
 if(REC.n<10||!REC.ents)return false;
 const t0=Math.max(kind==='goal'?key-4.2:Math.min(shotClock-1.2,key-2.6),REC.floor,REC.tm[recIdx(0)]+.05),t1=Math.min(key+(kind==='goal'?1.5:1.1),REC.clock-.03);
 if(t1-t0<1.3)return false;
 let sd=side;if(kind==='goal'){repSample(key,(o0,o1,f)=>{sd=Math.sign(REC.buf[o0])||side||1})}
 const angles=kind==='goal'?[Math.random()<.5?'A':'C','B']:[['A','B','C'][Math.random()*3|0]];
 REP={kind:kind,t0:t0,t1:t1,key:key,angles:angles,idx:0,pos:t0,side:sd||1,phase:'wait',cam:{x:0,y:10,z:30,lx:0,ly:0,lz:0},bx:0,by:.4,bz:0,
  netSave:goalNets.map(n=>({amp:n.amp,av:n.av,cy:n.cy,cz:n.cz,sig:n.sig,active:n.active,cd:n.cd}))};
 REP.freeze=true;
 charging=false;charge=0;
 transition(()=>{st='replay';REP.freeze=false;repEnter(0)},null);
 return true}
function repWatch(){
 if(st!=='play'||REP||KO||PEN||CUT||SO||TR.busy)return;
 if(GOALEVT&&pause>0&&pause<=1.25){const g=GOALEVT;GOALEVT=null;if(!repStart('goal',g.clock,g.clock,0))return;return}
 if(CHANCE){
  const c=CHANCE,age=REC.clock-c.clock;
  if(age>7||time<6||GOALEVT){CHANCE=null;return}
  const stop=(OUTWAIT&&OUTWAIT.timer>1.4)||(SP&&!SP.run&&SP.timer<.8)||P.some(q=>q.role===0&&q.holding&&q.catchT>0&&age>.9);
  if(stop){CHANCE=null;repStart('chance',c.clock,c.shot,c.side)}}}
const _updPro=update;
update=function(dt){
 if(REP&&REP.freeze)return;
 if(st==='play'&&KO&&!PEN&&!CUT&&!SO){koTick(dt);return}
 _updPro(dt);repWatch()};
const _syncPro=sync;
sync=function(dt){if(st==='replay'){repTick(dt);return}_syncPro(dt);if(st==='play')recFrame(dt);cineClass()};

})();

;


// Mobile touch reliability: prevent browser gestures from stealing game input.
(function(){
  const coarse = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
  if(!coarse) return;
  document.addEventListener('contextmenu', e => e.preventDefault(), {passive:false});
  document.addEventListener('gesturestart', e => e.preventDefault(), {passive:false});
  document.addEventListener('touchmove', e => {
    if(e.target.closest('#tc') || e.target.id === 'c') e.preventDefault();
  }, {passive:false});
  document.addEventListener('dblclick', e => e.preventDefault(), {passive:false});
})();

