import {Scene,PerspectiveCamera,WebGLRenderer,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshLambertMaterial,Color,HemisphereLight,DirectionalLight,PointLight,PCFShadowMap,DataTexture,SRGBColorSpace,NearestFilter,LinearMipmapLinearFilter,PlaneGeometry,BoxGeometry,Raycaster,Vector2,Vector3,MathUtils,RGBAFormat,Line,LineBasicMaterial,RingGeometry,MeshBasicMaterial,Sprite,SpriteMaterial,TextureLoader} from 'three';
const kap=document.getElementById('scene'),$=s=>document.querySelector(s),sakin=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T=16,D=MathUtils.degToRad;
const HARITA=['gggggggggg','gggggggggg','gTTTTygggg','gTTTTyyyyg','gTTTTygwwg','gggggygwwg','gggggygggg'],EN=10,BOY=7;
const X=c=>(c-EN/2+.5)*T,Z=r=>(r-BOY/2+.5)*T;
const ZAMAN={
 day:{gun:'#fff3d6',gs:3,gok:'#cfeaff',yer:'#6f9a55',hs:1.9,yon:[-70,120,80],lamba:0},
 evening:{gun:'#ff9a52',gs:3,gok:'#ffc9a3',yer:'#6a5a6b',hs:1.15,yon:[-130,52,50],lamba:900},
 night:{gun:'#8fb2ff',gs:.95,gok:'#4a679c',yer:'#1c2b3a',hs:1,yon:[60,120,60],lamba:2600}};
function geo(kups,pal){const p=[],n=[],c=[],r=new Color();
 const F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 for(const k of kups){const[a,b,d,e,f,g,q]=k;const V=[[[e,b,g],[e,b,d],[e,f,d],[e,f,g]],[[a,b,d],[a,b,g],[a,f,g],[a,f,d]],[[a,f,g],[e,f,g],[e,f,d],[a,f,d]],[[a,b,d],[e,b,d],[e,b,g],[a,b,g]],[[a,b,g],[e,b,g],[e,f,g],[a,f,g]],[[e,b,d],[a,b,d],[a,f,d],[e,f,d]]];
  for(let i=0;i<6;i++){const s=Array.isArray(q)?q[i]:q;if(s<0)continue;r.set('#'+pal[s]);for(const j of[0,1,2,0,2,3]){p.push(...V[i][j]);n.push(...F[i]);c.push(r.r,r.g,r.b)}}}
 const o=new BufferGeometry();o.setAttribute('position',new Float32BufferAttribute(p,3));o.setAttribute('normal',new Float32BufferAttribute(n,3));o.setAttribute('color',new Float32BufferAttribute(c,3));return o}
async function basla(){
 const M=await(await fetch('assets/models.json?v=1')).json();
 const R=new WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;kap.append(R.domElement);
 const S=new Scene(),K=new PerspectiveCamera(24,1,10,2000),mat=new MeshLambertMaterial({vertexColors:true}),dunya=new Group();S.add(dunya);
 const onbellek={};
 function model(ad,x,z,{o=1,don=0,y=0}={}){const m=M[ad],kok=new Group(),gs=[];
  m.g.forEach((g,i)=>{const G=new Group(),u=g.u>=0?m.g[g.u].o:[0,0,0];G.name=g.n;G.rotation.order='ZYX';G.position.set(g.o[0]-u[0],g.o[1]-u[1],g.o[2]-u[2]);G.rotation.set(...g.r.map(D));
   if(g.k.length){const a=ad+i,h=onbellek[a]??=geo(g.k,m.p).translate(-g.o[0],-g.o[1],-g.o[2]);const me=new Mesh(h,mat);me.castShadow=me.receiveShadow=true;G.add(me)}
   gs.push(G);(g.u>=0?gs[g.u]:kok).add(G)});
  kok.position.set(x,y,z);kok.rotation.y=don;kok.scale.setScalar(o);dunya.add(kok);return kok}
 // zemin
 const tur={g:'cim',T:'tarla',y:'yol',w:'su'},zm={};
 for(const k in tur){const t=M[tur[k]].t,b=new Uint8Array(1024);t.flat().forEach((h,i)=>{const v=parseInt(h,16);b.set([v>>16,v>>8&255,v&255,255],i*4)});const x=new DataTexture(b,16,16,RGBAFormat);x.colorSpace=SRGBColorSpace;x.magFilter=NearestFilter;x.minFilter=LinearMipmapLinearFilter;x.generateMipmaps=true;x.needsUpdate=true;zm[k]=[new MeshLambertMaterial({map:x}),new MeshLambertMaterial({map:x,color:'#eef4e4'})]}
 const duz=new PlaneGeometry(T,T).rotateX(-Math.PI/2),tarla=[],suM=[];
 HARITA.forEach((s,r)=>[...s].forEach((k,c)=>{const m=new Mesh(duz,zm[k][k=='g'?(r+c)%2:0]);m.position.set(X(c),k=='w'?-1.5:0,Z(r));m.receiveShadow=true;dunya.add(m);if(k=='w')suM.push(m);if(k=='T'){m.userData.t=tarla.length;tarla.push({m,d:0,g:0})}}));
 const kutu=(w,h,d,y,r)=>{const m=new Mesh(new BoxGeometry(w,h,d),new MeshLambertMaterial({color:r}));m.position.y=y;m.receiveShadow=true;dunya.add(m)};
 kutu(EN*T,3,BOY*T,-3.1,'#64a83f');kutu(EN*T,13,BOY*T,-11,'#8a5a36');kutu(EN*T-8,7,BOY*T-8,-21,'#6d4529');
 // esyalar
 for(let c=0;c<EN;c++)model('cit',X(c),Z(0)-7);
 [[0,.5,1.6],[1.6,.2,1.25],[9,.4,1.7],[9.1,6.1,.95]].forEach(([c,r,o],i)=>model('agac',X(c),Z(r)+4,{o,don:i*1.3}));
 model('degirmen',X(3.2),Z(.55),{o:1.5});model('firin',X(6.9),Z(.7),{o:1.35});model('tezgah',X(8.1),Z(2.1),{o:1.35,don:-.35});
 model('kaya',X(8),Z(5.9),{o:.6});model('kaya',X(9.2),Z(3.4),{o:.5});
 [[2,5.6],[3.3,6],[6.3,4.2],[7.2,6.1],[4,1.1],[.1,2.5]].forEach(([c,r],i)=>model(i%2?'cicek1':'cicek2',X(c),Z(r)));
 const fen=[model('fener',X(9),Z(5.2),{o:.8}),model('fener',X(5.7),Z(1.5),{o:.8})].map(f=>{const l=new PointLight('#ffbf62',0,95,1.7);l.position.set(f.position.x,25,f.position.z+3);dunya.add(l);return l});
 const el=model('kirmizi',X(6.05),Z(4.05),{o:.72,don:-.1}),cf=model('ciftci',X(3.6),Z(1.25)+6,{o:.68,don:-.15});
 const kol=el.getObjectByName('SagKol'),kafalar=[el,cf].map(m=>m.getObjectByName('Kafa')),kz=kol.rotation.z;
 const hay=[['tavuk',6.6,3,1],['tavuk',7.6,3.3,1],['tavuk',2.2,5.4,1],['koyun',1.2,5.6,1.1],['inek',7.1,2,1.15]].map(([a,c,r,o],i)=>({m:model(a,X(c),Z(r),{o,don:i*.9-.8}),ev:[X(c),Z(r)],h:null,b:i*1.7,z:0,k:a=='tavuk'?13:6}));
 // ekin
 const sap=new MeshLambertMaterial({color:'#4f9e35'}),bas=new MeshLambertMaterial({color:'#f2c134'}),b1=new BoxGeometry(1,1,1).translate(0,.5,0);
 const BUYUME=8000;function ek(t,g=0){t.at=performance.now()+(1-g)*BUYUME;const G=new Group();for(let i=0;i<9;i++){const x=(i%3-1)*4.6,z=((i/3|0)-1)*4.6,s=new Mesh(b1,sap),h=new Mesh(b1,bas);s.scale.set(1.1,7+(i*7%3),1.1);s.position.set(x,0,z);h.scale.set(2.1,4,2.1);h.position.set(x,s.scale.y-.5,z);h.name='b';s.castShadow=h.castShadow=true;G.add(s,h)}G.position.copy(t.m.position);dunya.add(G);t.e=G;t.d=1;t.g=g;boy(t)}
 function boy(t){t.e.scale.y=.18+.82*t.g;t.e.children.forEach(c=>{if(c.name)c.visible=t.g>.75})}
 const parca=[];
 function hasat(t){dunya.remove(t.e);t.d=0;for(let i=0;i<9;i++){const m=new Mesh(b1,bas);m.scale.setScalar(2.4);m.position.copy(t.m.position).add(new Vector3((i%3-1)*4,7,((i/3|0)-1)*4));m.userData.v=new Vector3((Math.random()-.5)*34,55+Math.random()*30,(Math.random()-.5)*34);dunya.add(m);parca.push(m)}}
 tarla.forEach((t,i)=>{if(i<10)ek(t,i<5?1:i<8?.4:.1)});
 // --- telefon ve sunucu ---
 const log=$('#log'),canta={w:0,f:0};
 const de=(kim,ne)=>{const li=document.createElement('li'),b=document.createElement('b');b.textContent=kim;li.append(b,ne);log.append(li)};
 const yeni=ne=>{log.replaceChildren();de('Phone',ne)},sunucu=ne=>de('Server',ne);
 const say=()=>{$('#wheat').textContent=canta.w;$('#fishes').textContent=canta.f};
 function dokun(t){const kalan=t.at-performance.now();
  if(!t.d){yeni('Plant wheat here.');ek(t);sunucu('Planted. I noted the time.')}
  else if(kalan>0){yeni('Harvest this one.');t.s=1;sunucu(`By my clock it needs ${(kalan/1000).toFixed(1)} s more. No wheat yet.`)}
  else{yeni('Harvest this one.');const n=2+(Math.random()*2|0);hasat(t);canta.w+=n;say();sunucu(`Ripe. You get ${n} wheat.`)}}
 $('#cheat1').onclick=()=>{const dolu=tarla.filter(t=>t.d),ol=dolu.filter(t=>t.at<=performance.now()),ham=dolu.length-ol.length;yeni('Everything is ripe, give me all of it!');
  let n=0;ol.forEach(t=>{n+=2+(Math.random()*2|0);hasat(t)});dolu.forEach(t=>{if(t.d)t.s=1});canta.w+=n;say();
  sunucu(!dolu.length?'Nothing is planted.':`${ol.length} of ${dolu.length} are ripe by my clock.`+(ham?` The other ${ham} stay${ham==1?'s':''} in the ground.`:' You get those.'))};
 // --- olta ---
 const ucu=new Vector3(X(7.05),27,Z(3.95)),eli=new Vector3(X(6.05)+7,13,Z(4.05)+2),man=new Vector3(X(7.6),0,Z(3.9));
 const ol=new Group(),sopa=new Mesh(new BoxGeometry(1.1,1.1,eli.distanceTo(ucu)),new MeshLambertMaterial({color:'#7a4a25'}));sopa.position.copy(eli).lerp(ucu,.5);sopa.lookAt(ucu);
 const mk=new Mesh(b1,new MeshLambertMaterial({color:'#e2382f'})),mb=new Mesh(b1,new MeshLambertMaterial({color:'#ffffff'})),mant=new Group();mk.scale.set(2.6,2,2.6);mk.position.y=1.6;mb.scale.set(2.6,2,2.6);mb.position.y=-.4;mant.add(mk,mb);mant.position.copy(man);
 const lg=new BufferGeometry().setFromPoints([ucu,man]),misina=new Line(lg,new LineBasicMaterial({color:'#ffffff'}));misina.frustumCulled=false;
 const halka=new Mesh(new RingGeometry(9,10.6,40).rotateX(-Math.PI/2),new MeshBasicMaterial({color:'#ffffff'}));halka.position.set(man.x,.4,man.z);halka.visible=false;
 ol.add(sopa,mant,misina,halka);ol.visible=false;dunya.add(ol);
 const TL=new TextureLoader(),bd=['silver','koi','ghost'].map(k=>{const t=TL.load(`assets/fish-${k}.png`);t.colorSpace=SRGBColorSpace;t.magFilter=NearestFilter;return t}),bs=new Sprite(new SpriteMaterial({map:bd[0]}));bs.scale.setScalar(17);bs.visible=false;dunya.add(bs);
 let atildi=0,isir=0,bz=1;const PEN=1100,go=$('#go');
 const topla=()=>{atildi=0;ol.visible=halka.visible=false;go.textContent='Cast the line';$('#cheat2').disabled=false};
 function karar(d){if(d<0)sunucu(`That was ${(-d/1000).toFixed(2)} s before the bite. No fish.`);else if(d>PEN)sunucu('Too late. The fish got away.');else{bs.material.map=bd[Math.random()*3|0];bz=0;canta.f++;say();sunucu(`${(d/1000).toFixed(2)} s after the bite. You get the fish.`)}}
 function oltaBas(){if(!atildi){atildi=1;isir=performance.now()+1800+Math.random()*2600;ol.visible=true;go.textContent='Pull';$('#cheat2').disabled=true;yeni('I cast the line.');sunucu('Noted. I know when the fish will bite.');return}
  const d=performance.now()-isir;de('Phone','The player pulled.');topla();karar(d)}
 go.onclick=oltaBas;$('#cheat2').onclick=()=>{yeni('I caught a fish, give it to me!');sunucu('I never saw you cast or pull. No fish.')};
 function olta(s,dt){if(atildi){const d=performance.now()-isir;if(d>PEN){topla();karar(d)}else{const v=d>=0;mant.position.y=v?-1.6+Math.sin(s*40)*.4:Math.sin(s*3)*.35;halka.visible=v;if(v)halka.scale.setScalar(1.25-.95*d/PEN);const p=lg.attributes.position;p.setXYZ(1,mant.position.x,mant.position.y+3.5,mant.position.z);p.needsUpdate=true}}
  if(bz<1){bz=Math.min(1,bz+dt/1.5);const q=Math.min(1,bz*1.6);bs.visible=bz<1;bs.position.set(man.x+(el.position.x-man.x)*q,4+Math.sin(q*Math.PI*.8)*34,man.z+(el.position.z+4-man.z)*q)}}
 sunucu('Waiting. Click the wheat or the pond.');say();$('#stage').classList.add('live');
 // isik
 const H=new HemisphereLight(),G=new DirectionalLight();G.castShadow=true;G.shadow.mapSize.set(2048,2048);Object.assign(G.shadow.camera,{left:-105,right:105,top:95,bottom:-95,near:10,far:420});G.shadow.bias=-.0006;G.shadow.normalBias=.4;S.add(H,G,G.target);
 const an={gun:new Color(),gok:new Color(),yer:new Color(),yon:new Vector3(),gs:0,hs:0,lamba:0};let hedef,ilk=true;
 function zaman(){const z=ZAMAN[document.documentElement.dataset.time]||ZAMAN.day;hedef={...z,gun:new Color(z.gun),gok:new Color(z.gok),yer:new Color(z.yer),yon:new Vector3(...z.yon)};if(ilk||sakin)gecis(1);ilk=false;ciz()}
 function gecis(a){for(const k of['gun','gok','yer','yon'])an[k].lerp(hedef[k],a);for(const k of['gs','hs','lamba'])an[k]+=(hedef[k]-an[k])*a;G.color.copy(an.gun);G.intensity=an.gs;G.position.copy(an.yon);H.color.copy(an.gok);H.groundColor.copy(an.yer);H.intensity=an.hs;fen.forEach(f=>f.intensity=an.lamba)}
 let aci=-.42,aciH=-.42,fx=0,fy=0;
 function boyut(){const w=kap.clientWidth,h=kap.clientHeight;if(!w||!h)return;R.setSize(w,h);K.aspect=w/h;K.updateProjectionMatrix();ciz()}
 function kamera(){const u=505/Math.min(K.aspect,1.32),e=.56;K.position.set(Math.sin(aci)*Math.cos(e)*u,Math.sin(e)*u,Math.cos(aci)*Math.cos(e)*u);K.lookAt(0,3,0)}
 function ciz(){kamera();R.render(S,K)}
 let son=0,gorunur=true,id=0;
 function dongu(t){id=0;const dt=Math.min((t-son)/1000,.05);son=t;const s=t/1000;aci+=(aciH-aci)*Math.min(1,dt*7);gecis(Math.min(1,dt*2.6));
  if(!sakin)kol.rotation.z=atildi?-1.9:kz+Math.sin(s*7)*.28*(Math.sin(s*.9)>-.2?1:.1);el.rotation.y+=((atildi?1.15:-.1)-el.rotation.y)*Math.min(1,dt*7);olta(s,dt);
  kafalar.forEach((k,i)=>{k.rotation.y+=(fx*.7-k.rotation.y)*dt*5;k.rotation.x+=(fy*.3-k.rotation.x)*dt*5});
  for(const h of hay){if(!sakin)h.b-=dt;if(h.b<0&&!h.h){h.h=[h.ev[0]+(Math.random()-.5)*20,h.ev[1]+(Math.random()-.5)*12];h.b=2+Math.random()*4}
   if(h.h){const dx=h.h[0]-h.m.position.x,dz=h.h[1]-h.m.position.z,u=Math.hypot(dx,dz);if(u<.6)h.h=null;else{const a=Math.atan2(dx,dz);h.m.rotation.y+=Math.atan2(Math.sin(a-h.m.rotation.y),Math.cos(a-h.m.rotation.y))*dt*6;h.m.position.x+=dx/u*dt*h.k;h.m.position.z+=dz/u*dt*h.k}}
   h.z=Math.max(0,h.z-dt*2.2);h.m.position.y=h.z?Math.sin(h.z*Math.PI)*11:h.h?Math.abs(Math.sin(s*11))*.8:0}
  for(const q of tarla)if(q.d&&(q.g<1||q.s)){q.g=Math.min(1,Math.max(0,1-(q.at-performance.now())/BUYUME));boy(q);q.s=Math.max(0,(q.s||0)-dt*2.5);q.e.rotation.z=Math.sin(q.s*22)*.12*q.s}
  for(let i=parca.length;i--;){const p=parca[i],v=p.userData.v;v.y-=170*dt;p.position.addScaledVector(v,dt);p.rotation.x+=dt*6;if(p.position.y<0){dunya.remove(p);parca.splice(i,1)}}
  ciz();oynat()}
 function oynat(){if(!id&&gorunur)id=requestAnimationFrame(dongu)}
 const C=R.domElement,ray=new Raycaster(),v=new Vector2();let bas0=null;
 const isin=e=>{const r=C.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(v,K)};
 const tarlaM=tarla.map(t=>t.m);
 C.addEventListener('pointerdown',e=>{bas0={x:e.clientX,y:e.clientY,a:aciH}});
 addEventListener('pointermove',e=>{fx=e.clientX/innerWidth*2-1.2;fy=e.clientY/innerHeight*2-1;if(bas0){aciH=MathUtils.clamp(bas0.a-(e.clientX-bas0.x)*.005,-1.15,.55);}else if(e.target==C){isin(e);C.style.cursor=ray.intersectObjects(tarlaM).length||ray.intersectObjects(suM).length||ray.intersectObjects(hay.map(h=>h.m)).length?'pointer':'grab'}});
 addEventListener('pointerup',e=>{if(!bas0)return;const t=Math.hypot(e.clientX-bas0.x,e.clientY-bas0.y)<7;bas0=null;if(!t)return;isin(e);
  const h=hay.find(h=>ray.intersectObject(h.m).length);if(h){h.z=1;return}
  if(ray.intersectObjects(suM).length){oltaBas();return}
  const p=ray.intersectObjects(tarlaM)[0];if(p)dokun(tarla[p.object.userData.t])});
 addEventListener('pointercancel',()=>bas0=null);
 new ResizeObserver(boyut).observe(kap);new MutationObserver(zaman).observe(document.documentElement,{attributeFilter:['data-time']});
 new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;oynat()}).observe(kap);
 zaman();boyut();kap.classList.add('ready');oynat()}
basla().catch(e=>{console.error(e);kap.classList.add('failed')});
