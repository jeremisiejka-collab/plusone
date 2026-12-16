/* +1: Salon Edukacyjny 2027, EXPO XXI, Hala 1 — interaktywna mapa 3D (Three.js 0.160, pliki w assets/).
   Układ i statusy stoisk przepisane z publicznego planu salon.perspektywy.pl/plan (stan 16.12.2026, 10:31). */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
{
const $=s=>document.querySelector(s);
const RAW='L1,2178,1555.5,133.5,173,f,0;L2,2164.5,1350.5,83.5,76,f,0;L3,2164.5,1262,83.5,76,f,0;L4,2172,1046.5,83.5,76,f,0;L5,2172,958,83.5,76,f,0;L6,2121.5,648,144.5,156.5,f,0;L7,2073.5,428,150.5,76,f,0;L8,2015.5,650.5,83.5,76,f,0;L9,2020,733.5,83.5,76,f,0;L10,2069.5,956.5,83.5,76,r,0;L11,2069.5,1048,83.5,76,f,0;L12,2062,1260.5,83.5,76,s,0;L13,2062,1351.5,83.5,76,f,0;L14,2065,1557,83.5,76,f,0;L15,2068,1657.5,83.5,76,f,0;L16,2228,1890.5,117.5,76,f,0;L17,2084.5,1894.5,134.5,76,s,0;L18,1935,1895,134.5,80,f,0;L19,1789,1894.5,138.5,76,f,0;L20,1788.5,1617,120.5,118,f,0;L21,1792.5,1472.5,116,118,s,0;L22,1768,1249.5,165,76,f,0;L23,1763,1072.5,164.5,72,s,0;L24,1768,976,164.5,72,s,0;L25,1763.5,751.5,121.5,110.5,s,0;L26,1765,615.5,126,106.5,r,0;L27,1965.5,432.5,83.5,76,f,0;L28,1863.5,433.5,83.5,76,f,0;L29,1761.5,432.5,83.5,76,r,0;L30,1627.5,615.5,113,106.5,f,0;L31,1626.5,751,105.5,110.5,s,0;L32,1613,971.5,129.5,76,f,0;L33,1614.5,1065.5,129.5,76,f,0;L34,1614.5,1249.5,135,76,r,0;L35,1650,1472,118.5,118,r,0;L36,1650,1614.5,121.5,118,f,0;L37,1379.5,1871.5,83.5,76,f,0;L38,1383.5,1775.5,83.5,76,f,0;L39,1387.5,1485.5,83.5,76,f,0;L40,1389.5,1379,83.5,76,f,0;u1,4968,1293.5,80.5,127.5,r,1;u2,4966.5,1043.5,80.5,224.5,r,1;u3,4968,837,80.5,185.5,r,1;u4,4979,431,83.5,76,f,1;u5,4874.5,428,83.5,76,f,1;u6,4732,435,121.5,67.5,f,1;u7,4619.5,632,175,176,r,1;u8,4620.5,930.5,175,176,s,1;u9,4621.5,1244.5,175,176,r,1;u10,4623,1558.5,175,176,r,1;u11,4896.5,1892.5,152,76,r,1;u12,4662,1898.5,215,76,r,1;u13,4487,1896,152,76,r,1;u14,4469,1558.5,133.5,173,r,1;u15,4462,1244.5,137,176,s,1;u16,4518,930.5,80.5,176,s,1;u17,4456,634,137,176,r,1;u18,4559,428,152,76,f,1;u19,4404,428,130.5,76,f,1;u20,4198.5,649,111,119,r,1;u21,4199,786,113,120.5,r,1;u22,4128,1041.5,171,103.5,r,1;u23,4124,1170,176,165,r,1;u24,4196.5,1476,111,119,r,1;u25,4195.5,1611.5,113,120.5,r,1;u26,4380.5,1894.5,86,77.5,s,1;u27,4231.5,1895,126.5,76,r,1;u28,4140,1894.5,76.5,73.5,r,1;u29,4039.5,1892.5,83.5,76,f,1;u30,4068,1612.5,111,119,s,1;u31,4067,1476.5,111,119,s,1;u32,4067,786.5,113,120.5,s,1;u33,4066.5,651.5,111,119,f,1;u34,4188.5,418.5,196.5,88,r,1;u35,3990,417,185,89,f,1;u36,3703.5,615.5,143,181,r,1;u37,3746.5,956,185,173,r,1;u38,3794,1266,133.5,173,s,1;u39,3779,1565,138.5,161,r,1;u40,3599,1657.5,152,76,f,1;u41,3599,1563,152,76,f,1;u42,3620.5,1360,152,76,s,1;u43,3620.5,1265.5,152,76,r,1;u44,3624.5,1049.5,98.5,76,f,1;u45,3624.5,955,99,76,f,1;u46,3524.5,722,152,76,r,1;u47,3521.5,621,152,76,f,1;u48,3588,431.5,132,76,f,1;u49,3436.5,431,137.5,76,r,0;u50,3327.5,612,165.5,83,f,1;u51,3327.5,713.5,168.5,92.5,r,1;u52,3294,962,183,157,s,1;u53,3297,1266.5,176,175,r,1;u54,3352.5,1561,133.5,186.5,f,1;u55,3475,1889.5,215,76,f,1;u56,3253,1663,83.5,79.5,f,0;u57,3130.5,1840.5,83.5,79.5,f,0;u58,3249,1559,83.5,76,f,0;u59,2942,1271.5,202,173,f,0;u60,2999,965,136.5,168.5,f,0;u61,3010,744.5,152,76,s,0;u62,3010,651,152,76,s,0;u63,3039,427,83.5,84.5,f,0;u64,2928.5,432,83.5,76,f,0;u65,2818,431,83.5,76,f,0;u66,2839.5,651,152,76,f,0;u67,2841,744.5,152,76,f,0;u68,2820,963,152,76,s,0;u69,2821.5,1056.5,152,76,s,0;u70,2838,1267,83.5,76,f,0;u71,2841,1365,83.5,76,f,0;u72,2677,424,125.5,84.5,f,0;u73,2440,425,219.5,84.5,r,0;u74,2547.5,641,133.5,173,f,0;u75,2561,955,133.5,173,f,0;u76,2561,1261,133.5,173,f,0;u77,2388,1355.5,152,76,f,0;u78,2388,1260.5,152,76,f,0;u79,2388,1048.5,152,76,f,0;u80,2388,954,152,76,f,0;u81,2369,640.5,157,173,f,0;u82,2258,431,168,72,f,0';
const AREAS='12,4,4,4,4,12,6,4,4,4,4,4,4,4,4,6,6,6,6,9,9,8,6,6,9,9,4,4,4,9,9,6,6,6,9,9,4,4,4,4,6,12,8,4,4,6,16,16,16,16,6,8,6,12,12,8,12,6,6,9,9,12,16,9,9,4,6,4,4,9,9,9,9,8,8,12,16,12,12,6,6,6,6,4,4,6,6,6,6,8,8,16,16,12,8,4,4,4,16,12,6,6,4,4,4,6,6,6,6,4,4,6,8,12,12,12,6,6,6,6,12,8'.split(',').map(Number);
const ST={f:'Wolne',r:'W rezerwacji',s:'Sprzedane'};
const SEC={L:'Licea i technika',u:'Uczelnie'};
const SECL={L:'Prezentacje liceów i techników',u:'Uczelnie polskie i zagraniczne'};
const B=RAW.split(';').map((s,i)=>{const a=s.split(',');return{i,code:a[0],x:+a[1],y:+a[2],w:+a[3],h:+a[4],st:a[5],prem:a[6]==='1',area:AREAS[i],sec:a[0][0],n:+a[0].slice(1)}});
const BY=Object.fromEntries(B.map(b=>[b.code.toLowerCase(),b]));
const ZONES=[
 {id:'techn',name:'Zaplecze techniczne',k:'service',x:422,y:421,w:353,h:135,label:['Techn.'],fs:40},
 {id:'catering',name:'Strefa cateringowa dla wystawców',k:'service',x:438,y:562,w:415,h:725,label:['Strefa cateringowa','dla wystawców'],fs:44,rot:true},
 {id:'doradcza',name:'Strefa Doradcza',k:'sky',x:888,y:462,w:568,h:739,label:['Strefa','Doradcza'],fs:62,url:'https://salon.perspektywy.pl/strefa-doradztwa-zawodowego',desc:'Konsultacje z doradcami zawodowymi i pomoc w wyborze ścieżki edukacyjnej.'},
 {id:'wojskowa',name:'Strefa Wojskowa',k:'defense',x:438,y:1305,w:925,h:674,label:['Strefa','Wojskowa'],fs:62,url:'https://salon.perspektywy.pl/salon-kadr-technicznych',desc:'Uczelnie i szkoły mundurowe, kariera w służbach i technice obronnej.'},
 {id:'scena',name:'Scena Kompetencje Przyszłości',k:'stage',x:2515,y:1543,w:553,h:424,label:['Scena','Dreams into Jobs'],fs:52,url:'https://salon.perspektywy.pl/strefa-przyszlosci',desc:'Scena wystąpień „Kompetencje Przyszłości · Dreams into Jobs”.'}
];
const DOORS=[{y:638,name:'Wejście północne'},{y:1531,name:'Wejście południowe'}];
const HALL={x:402,y:407,w:4684,h:1584};
const CX=HALL.x+HALL.w/2,CY=HALL.y+HALL.h/2,K=40;
const wx=x=>(x-CX)/K,wz=y=>(y-CY)/K;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=()=>innerWidth<=860;

/* ---------- theme ---------- */
const PAL={
 light:{bg:0xbfe3ee,floor:0xfbfbf2,grid:0xe2e0d2,wall:0x2b3d48,ink:'#13242e',free:0x0f8fa6,r:0xe39b17,s:0xb6bdc3,prem:0xa8551b,sky:0xcfe9f2,service:0xe9e4d3,defense:0xdedcc6,stage:0x13242e,lblOn:'#ffffff',lblS:'#3c4d57',ground:0xb2dbe8},
 dark:{bg:0x0d1c24,floor:0x15303b,grid:0x1d3d49,wall:0x7b97a5,ink:'#e4edf1',free:0x1fb1c9,r:0xf0ab2c,s:0x40525c,prem:0xd98a4b,sky:0x1c3a49,service:0x1f3540,defense:0x26383a,stage:0x05121a,lblOn:'#ffffff',lblS:'#c9d6dc',ground:0x0a171e}
};
const isDark=()=>{let s=null;try{s=localStorage.getItem('theme')}catch(e){}if((s==='dark'||s==='light')&&document.documentElement.dataset.theme!==s)document.documentElement.dataset.theme=s;const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
let P=PAL[isDark()?'dark':'light'];

/* ---------- renderer ---------- */
const host=$('#stage');
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('#lmsg').textContent='Ta przeglądarka nie obsługuje grafiki 3D (WebGL). Lista stoisk nadal działa.';throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(P.bg);scene.fog=new THREE.Fog(P.bg,160,420);
const camera=new THREE.PerspectiveCamera(38,1,0.5,1200);
camera.position.set(0,140,160);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.08;controls.screenSpacePanning=false;
controls.minDistance=7;controls.maxDistance=260;controls.maxPolarAngle=1.38;controls.rotateSpeed=.7;controls.zoomSpeed=1.1;
controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};

const hemi=new THREE.HemisphereLight(0xffffff,0x8aa7b4,1.15);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,1.6);
sun.position.set(-40,80,55);sun.castShadow=true;
const sm=mobile()?1024:2048;sun.shadow.mapSize.set(sm,sm);
Object.assign(sun.shadow.camera,{left:-70,right:70,top:40,bottom:-40,near:10,far:220});sun.shadow.bias=-.0008;sun.shadow.normalBias=.06;
scene.add(sun);

/* ---------- helpers ---------- */
function canvasTex(wm,hm,draw,ppm=64){
 const c=document.createElement('canvas');c.width=Math.max(32,Math.round(wm*ppm));c.height=Math.max(32,Math.round(hm*ppm));
 const g=c.getContext('2d');draw(g,c.width,c.height);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;
}
function flatText(lines,wm,hm,color,fsPx,weight=800){
 return canvasTex(wm,hm,(g,W,H)=>{g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
  let fs=fsPx;g.font=`${weight} ${fs}px 'Space Grotesk', system-ui, sans-serif`;
  const maxW=Math.max(...lines.map(l=>g.measureText(l).width));if(maxW>W*.92){fs*=W*.92/maxW;g.font=`${weight} ${fs}px 'Space Grotesk', system-ui, sans-serif`}
  const lh=fs*1.12;lines.forEach((l,i)=>g.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*lh));
 },48);
}
const themed=[];/* [obj, fn(P)] re-run on theme change */
function onTheme(fn){themed.push(fn);fn(P)}

/* ---------- ground & hall ---------- */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),new THREE.MeshStandardMaterial({roughness:1}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.32;ground.receiveShadow=true;scene.add(ground);
onTheme(p=>ground.material.color.setHex(p.ground));
const HW=HALL.w/K,HD=HALL.h/K;
const floor=new THREE.Mesh(new THREE.BoxGeometry(HW,.3,HD),new THREE.MeshStandardMaterial({roughness:.92}));
floor.position.y=-.15;floor.receiveShadow=true;scene.add(floor);
onTheme(p=>floor.material.color.setHex(p.floor));
{const pts=[];for(let x=-HW/2;x<=HW/2+.01;x+=2.4)pts.push(x,0.005,-HD/2,x,0.005,HD/2);for(let z=-HD/2;z<=HD/2+.01;z+=2.4)pts.push(-HW/2,0.005,z,HW/2,0.005,z);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 const grid=new THREE.LineSegments(g,new THREE.LineBasicMaterial({transparent:true,opacity:.9}));scene.add(grid);onTheme(p=>grid.material.color.setHex(p.grid))}
/* walls with door gaps on east side */
const wallMat=new THREE.MeshStandardMaterial({roughness:.6});onTheme(p=>wallMat.color.setHex(p.wall));
function wall(x1,y1,x2,y2,h=1.4,t=.35){const L=Math.hypot(x2-x1,y2-y1)/K;const m=new THREE.Mesh(new THREE.BoxGeometry(x1===x2?t:L+t,h,x1===x2?L+t:t),wallMat);m.position.set(wx((x1+x2)/2),h/2,wz((y1+y2)/2));m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
const X1=HALL.x,Y1=HALL.y,X2=HALL.x+HALL.w,Y2=HALL.y+HALL.h;
wall(X1,Y1,X2,Y1);wall(X1,Y2,X2,Y2);wall(X1,Y1,X1,Y2);
wall(X2,Y1,X2,578);wall(X2,698,X2,1471);wall(X2,1591,X2,Y2);
wall(2310,586,2310,1836,.9,.2);
/* columns of hall structure */
{const cg=new THREE.BoxGeometry(.6,1.4,.6);[1000,1700,2400,3100,3800,4500].forEach(x=>[Y1,Y2].forEach(y=>{const c=new THREE.Mesh(cg,wallMat);c.position.set(wx(x),.7,wz(y));scene.add(c)}))}

/* section headers printed outside north wall */
function floorLabel(lines,x,y,wm,hm,fs,rot=0,parent=scene,opa=1){const mat=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:opa});const m=new THREE.Mesh(new THREE.PlaneGeometry(wm,hm),mat);m.rotation.x=-Math.PI/2;m.rotation.z=rot;m.position.set(wx(x),.03,wz(y));parent.add(m);onTheme(p=>{mat.map?.dispose();mat.map=flatText(lines,wm,hm,p.ink,fs);mat.needsUpdate=true});return m}
floorLabel(['Prezentacje liceów i techników'],1840,330,24,2.6,84,0,scene,.85);
floorLabel(['Uczelnie / Polish and Foreign Universities / Study Abroad'],3700,330,66,2.6,84,0,scene,.85);

/* ---------- zones ---------- */
const pickables=[];
const zoneObjs=ZONES.map(z=>{
 const g=new THREE.Group();scene.add(g);
 const w=z.w/K,d=z.h/K,isStage=z.k==='stage';const h=isStage?.7:.12;
 const mat=new THREE.MeshStandardMaterial({roughness:.8});onTheme(p=>mat.color.setHex(p[z.k]));
 const slab=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(.3,h/2)),mat);
 slab.position.set(wx(z.x+z.w/2),h/2,wz(z.y+z.h/2));slab.receiveShadow=true;slab.castShadow=isStage;g.add(slab);
 const lm=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(z.rot?d*.9:w*.9,z.rot?w*.6:d*.5),lm);
 lab.rotation.x=-Math.PI/2;if(z.rot)lab.rotation.z=Math.PI/2;lab.position.set(slab.position.x,h+.02,slab.position.z+(isStage?-1.2:0));g.add(lab);
 onTheme(p=>{lm.map?.dispose();lm.map=flatText(z.label,z.rot?d*.9:w*.9,z.rot?w*.6:d*.5,isStage?'#ffffff':p.ink,z.fs*1.6,800);lm.opacity=isStage?1:.8;lm.needsUpdate=true});
 if(isStage){
  const sx=slab.position.x,sz=wz(z.y+z.h)-.6;
  const scr=new THREE.Mesh(new THREE.BoxGeometry(w*.78,4.2,.25),new THREE.MeshStandardMaterial({color:0x111111,roughness:.4}));
  scr.position.set(sx,h+2.6,sz);scr.castShadow=true;g.add(scr);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(w*.74,3.9),new THREE.MeshBasicMaterial({map:canvasTex(w*.74,3.9,(c,W,H)=>{const gr=c.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#d6127e');gr.addColorStop(.55,'#5b1aa8');gr.addColorStop(1,'#0f8fa6');c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.95)';c.textAlign='center';c.textBaseline='middle';c.font=`700 ${H*.2}px 'Space Grotesk', sans-serif`;c.fillText('Kompetencje Przyszłości',W/2,H*.42);c.font=`600 ${H*.12}px 'Space Grotesk', sans-serif`;c.fillText('Dreams into Jobs',W/2,H*.66)},40)}));
  face.position.set(sx,h+2.6,sz-.13);face.rotation.y=Math.PI;g.add(face);
  const tg=new THREE.CylinderGeometry(.12,.12,5.2,10);[-1,1].forEach(s=>{const t=new THREE.Mesh(tg,wallMat);t.position.set(sx+s*w*.42,h+2.6,sz);t.castShadow=true;g.add(t)});
 }
 slab.userData.zone=z;if(z.url)pickables.push(slab);
 return {z,slab,mat};
});
/* info kiosk & entrances */
{const k=new THREE.Mesh(new RoundedBoxGeometry(82/K,1.1,190/K,2,.15),new THREE.MeshStandardMaterial({color:0xd6127e,roughness:.5}));k.position.set(wx(5141),.55,wz(1107));k.castShadow=true;scene.add(k);
 const t=new THREE.Mesh(new THREE.PlaneGeometry(190/K,82/K),new THREE.MeshBasicMaterial({transparent:true,map:flatText(['Info'],190/K,82/K,'#ffffff',60)}));t.rotation.x=-Math.PI/2;t.rotation.z=Math.PI/2;t.position.set(wx(5141),1.11,wz(1107));scene.add(t)}
const arrows=[];
DOORS.forEach(d=>{
 const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1.4,1.6);sh.lineTo(1.4,.7);sh.lineTo(3.2,.7);sh.lineTo(3.2,-.7);sh.lineTo(1.4,-.7);sh.lineTo(1.4,-1.6);sh.lineTo(0,0);
 const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0xd6127e,transparent:true}));
 m.rotation.x=-Math.PI/2;m.position.set(wx(5112),.04,wz(d.y));scene.add(m);arrows.push(m);
 floorLabel(['Wejście'],5300,d.y,4,1.4,70,Math.PI/2);
});

/* ---------- booths ---------- */
const H0=1.5,HP=1.95;
const bodyGeoCache={};
B.forEach(b=>{
 const w=b.w/K-.12,d=b.h/K-.12,h=b.prem?HP:H0;
 const grp=new THREE.Group();grp.position.set(wx(b.x+b.w/2),0,wz(b.y+b.h/2));scene.add(grp);
 const mat=new THREE.MeshStandardMaterial({roughness:.55,metalness:.05,transparent:true});
 const body=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,2,.1),mat);body.position.y=h/2;body.castShadow=true;grp.add(body);
 const lm=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(w,d),lm);lab.rotation.x=-Math.PI/2;lab.position.y=h+.012;grp.add(lab);
 let ring=null;
 if(b.prem){const rg=new THREE.EdgesGeometry(new THREE.BoxGeometry(w+.06,.001,d+.06));ring=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({transparent:true}));ring.position.y=h+.02;grp.add(ring);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(w+.04,.08,d+.04),new THREE.MeshStandardMaterial({roughness:.4,metalness:.3}));fr.position.y=h-.055;grp.add(fr);b.frame=fr}
 body.userData.b=b;pickables.push(body);
 Object.assign(b,{grp,body,mat,lab,lm,ring,ht:h,ww:w,dd:d,lift:0,liftT:0,vis:1,visT:1,rise:reduce?1:0});
 onTheme(p=>{
  b.base=new THREE.Color(b.st==='f'?p.free:b.st==='r'?p.r:p.s);mat.color.copy(b.base);
  if(ring)ring.material.color.setHex(p.prem);if(b.frame)b.frame.material.color.setHex(p.prem);
  lm.map?.dispose();
  const txt=b.st==='s'?p.lblS:p.lblOn;
  lm.map=canvasTex(w,d,(g,W,H)=>{g.fillStyle=txt;g.textAlign='center';g.textBaseline='middle';const vertical=H>W*1.6;
   if(vertical){g.save();g.translate(W/2,H/2);g.rotate(-Math.PI/2);[W,H]=[H,W];g.translate(-W/2,-H/2)}
   let fs=Math.min(H*.42,W*.34);g.font=`700 ${fs}px 'Space Grotesk', system-ui, sans-serif`;
   const cw=g.measureText(b.code).width;if(cw>W*.82){fs*=W*.82/cw;g.font=`700 ${fs}px 'Space Grotesk', system-ui, sans-serif`}
   g.fillText(b.code,W/2,H/2-fs*.22);g.globalAlpha=.8;g.font=`600 ${fs*.48}px 'Space Grotesk', system-ui, sans-serif`;g.fillText(b.area+' m²',W/2,H/2+fs*.5);if(vertical)g.restore()},96);
  lm.needsUpdate=true});
});
/* distance of booths from entrance for staggered rise */
B.forEach(b=>b.delay=reduce?0:(5086-b.x)/4700*1.1+Math.random()*.15);

/* ---------- selection visuals ---------- */
const selMat=new THREE.LineBasicMaterial({color:0xd6127e});
let selBox=null;
const beacon=new THREE.Group();scene.add(beacon);beacon.visible=false;
const pulse=new THREE.Mesh(new THREE.RingGeometry(.8,1.05,48),new THREE.MeshBasicMaterial({color:0xd6127e,transparent:true,side:THREE.DoubleSide,depthWrite:false}));pulse.rotation.x=-Math.PI/2;pulse.position.y=.05;beacon.add(pulse);
const pin=new THREE.Group();beacon.add(pin);
{const pm=new THREE.MeshStandardMaterial({color:0xd6127e,roughness:.35,emissive:0x4a0029});const head=new THREE.Mesh(new THREE.SphereGeometry(.55,24,16),pm);head.position.y=1.6;const cone=new THREE.Mesh(new THREE.ConeGeometry(.42,1.1,24),pm);cone.rotation.x=Math.PI;cone.position.y=.75;pin.add(head,cone);head.castShadow=true}

/* ---------- route (A* on a 0.5 m grid) ---------- */
const CELL=20,COLS=Math.ceil(HALL.w/CELL),ROWS=Math.ceil(HALL.h/CELL),CLR=30;
/* obstacles in plan units: every stand, every zone, the partition wall */
const OBS=[...B.map(b=>({x:b.x,y:b.y,w:b.w,h:b.h,b})),...ZONES.map(z=>({x:z.x,y:z.y,w:z.w,h:z.h})),{x:2306,y:586,w:8,h:1250}];
const rectDist=(x,y,o)=>Math.hypot(Math.max(o.x-x,0,x-o.x-o.w),Math.max(o.y-y,0,y-o.y-o.h));
const ctr=(c,r)=>[HALL.x+(c+.5)*CELL,HALL.y+(r+.5)*CELL];
/* clearance field: distance from each cell centre to the nearest obstacle or wall */
const clear=new Float32Array(COLS*ROWS);
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const[x,y]=ctr(c,r);let d=Math.min(x-X1,X2-x,y-Y1,Y2-y);for(const o of OBS){const e=rectDist(x,y,o);if(e<d)d=e}clear[r*COLS+c]=d}
/* does segment a-c keep at least minC from every obstacle (except skip)? exact point-to-rect test on samples every 4 units */
function segOK(a,c,minC,skip){const x0=Math.min(a[0],c[0])-minC,x1=Math.max(a[0],c[0])+minC,y0=Math.min(a[1],c[1])-minC,y1=Math.max(a[1],c[1])+minC;
 const cand=OBS.filter(o=>o!==skip&&o.x<x1&&o.x+o.w>x0&&o.y<y1&&o.y+o.h>y0);if(!cand.length)return true;
 const n=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/4));
 for(let k=0;k<=n;k++){const x=a[0]+(c[0]-a[0])*k/n,y=a[1]+(c[1]-a[1])*k/n;for(const o of cand)if(rectDist(x,y,o)<minC)return false}return true}
function findRoute(b){
 const N=COLS*ROWS,gs=new Float32Array(N).fill(Infinity),from=new Int32Array(N).fill(-1),closed=new Uint8Array(N),src=new Int8Array(N).fill(-1);
 const heap=[];const push=(f,i)=>{heap.push([f,i]);let k=heap.length-1;while(k>0){const p=(k-1)>>1;if(heap[p][0]<=heap[k][0])break;[heap[p],heap[k]]=[heap[k],heap[p]];k=p}};
 const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===k)break;[heap[m],heap[k]]=[heap[k],heap[m]];k=m}}return top};
 const GOAL=CLR+CELL*1.3;const me=OBS.find(o=>o.b===b);
 const hz=i=>{const[x,y]=ctr(i%COLS,(i/COLS)|0);return Math.max(0,rectDist(x,y,b)-GOAL)};
 DOORS.forEach((d,di)=>{const c=Math.floor((X2-34-HALL.x)/CELL),r=Math.floor((d.y-HALL.y)/CELL);const i=r*COLS+c;gs[i]=0;src[i]=di;push(hz(i),i)});
 let goal=-1;
 while(heap.length){const[,i]=pop();if(closed[i])continue;closed[i]=1;const c=i%COLS,r=(i/COLS)|0;const[x,y]=ctr(c,r);
  if(rectDist(x,y,b)<=GOAL&&segOK([x,y],[Math.min(Math.max(x,b.x+2),b.x+b.w-2),Math.min(Math.max(y,b.y+2),b.y+b.h-2)],2,me)){goal=i;break}
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nc=c+dc,nr=r+dr;if(nc<0||nr<0||nc>=COLS||nr>=ROWS)continue;const j=nr*COLS+nc;if(clear[j]<CLR||closed[j])continue;
   if(dr&&dc&&(clear[r*COLS+nc]<CLR||clear[nr*COLS+c]<CLR))continue;
   /* walking down the middle of an aisle is cheaper than brushing past stands */
   const g=gs[i]+(dr&&dc?1.4142:1)*CELL*(1+1.6*Math.max(0,(90-clear[j])/90));if(g<gs[j]){gs[j]=g;from[j]=i;src[j]=src[i];push(g+hz(j),j)}}}
 if(goal<0)return null;
 const cells=[];for(let i=goal;i>=0;i=from[i])cells.push(i);cells.reverse();
 const pts=cells.map(i=>ctr(i%COLS,(i/COLS)|0));
 /* straighten: skip ahead only while the shortcut keeps a full metre from every stand */
 const sm=[pts[0]];let k=0;while(k<pts.length-1){let j=Math.min(pts.length-1,k+60);while(j>k+1&&!segOK(pts[k],pts[j],40))j--;sm.push(pts[j]);k=j}
 const door=DOORS[src[goal]];const last=sm[sm.length-1];
 /* arrive at the middle part of a free side of the stand, never at a corner shared with a neighbour or a wall */
 const mx=Math.min(18,b.w/3),my=Math.min(18,b.h/3),cl=(v,a,z)=>Math.min(Math.max(v,a),z);
 const sides=[[b.x,cl(last[1],b.y+my,b.y+b.h-my)],[b.x+b.w,cl(last[1],b.y+my,b.y+b.h-my)],[cl(last[0],b.x+mx,b.x+b.w-mx),b.y],[cl(last[0],b.x+mx,b.x+b.w-mx),b.y+b.h]];
 const fine=sides.filter(e=>{const n=[e[0]+(e[0]-(b.x+b.w/2))*.001,e[1]+(e[1]-(b.y+b.h/2))*.001];return segOK(last,n,3,me)}).sort((p,q)=>Math.hypot(p[0]-last[0],p[1]-last[1])-Math.hypot(q[0]-last[0],q[1]-last[1]));
 const end=fine[0]||sides.sort((p,q)=>Math.hypot(p[0]-last[0],p[1]-last[1])-Math.hypot(q[0]-last[0],q[1]-last[1]))[0];
 const all=[[5185,door.y],[X2,door.y],...sm,end];
 let len=0;for(let i=1;i<all.length;i++)len+=Math.hypot(all[i][0]-all[i-1][0],all[i][1]-all[i-1][1]);
 return{pts:all,len:len/K,door};
}
const routeTex=canvasTex(1,.25,(g,W,H)=>{g.fillStyle='#d6127e';g.fillRect(0,0,W,H);g.strokeStyle='#ffffff';g.lineWidth=H*.16;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(W*.32,H*.22);g.lineTo(W*.58,H*.5);g.lineTo(W*.32,H*.78);g.stroke()},128);
routeTex.wrapS=THREE.RepeatWrapping;
let routeMesh=null,routeDot=null,routeCurve=null,routeT=0;
function clearRoute(){if(routeMesh){scene.remove(routeMesh);routeMesh.geometry.dispose();routeMesh=null}if(routeDot){routeDot.visible=false}routeCurve=null}
function drawRoute(r){
 clearRoute();if(!r)return;
 const path=new THREE.CurvePath();const v=r.pts.map(p=>new THREE.Vector3(wx(p[0]),.14,wz(p[1])));
 for(let i=1;i<v.length;i++)path.add(new THREE.LineCurve3(v[i-1],v[i]));
 const geo=new THREE.TubeGeometry(path,Math.max(40,Math.round(r.len*3)),.17,8,false);
 const t=routeTex.clone();t.wrapS=THREE.RepeatWrapping;t.repeat.set(r.len/1.1,1);t.needsUpdate=true;
 routeMesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0}));scene.add(routeMesh);routeCurve=path;routeT=0;
 if(!routeDot){routeDot=new THREE.Mesh(new THREE.SphereGeometry(.34,20,14),new THREE.MeshBasicMaterial({color:0xffffff}));const halo=new THREE.Mesh(new THREE.SphereGeometry(.6,20,14),new THREE.MeshBasicMaterial({color:0xd6127e,transparent:true,opacity:.35,depthWrite:false}));routeDot.add(halo);scene.add(routeDot)}
 routeDot.visible=true;
}

/* ---------- filters ---------- */
const F={st:new Set(),sec:'all',size:'all',loc:'all'};
const SIZES=[['all','Każda'],['s','4 m²'],['m','6–9 m²'],['l','12–16 m²']];
const sizeOk=(b,s)=>s==='all'||(s==='s'&&b.area<=4)||(s==='m'&&b.area>4&&b.area<12)||(s==='l'&&b.area>=12);
const pass=b=>(!F.st.size||F.st.has(b.st))&&(F.sec==='all'||b.sec===F.sec)&&sizeOk(b,F.size)&&(F.loc==='all'||(F.loc==='p')===b.prem);
const count=st=>B.filter(b=>b.st===st).length;
const sum=f=>B.filter(f).reduce((a,b)=>a+b.area,0);
function renderPanel(){
 const tot=B.length,col={f:'var(--free)',r:'var(--res)',s:'var(--sold)'};
 $('#occ').innerHTML=['s','r','f'].map(s=>`<i style="width:${count(s)/tot*100}%;background:${col[s]}" title="${ST[s]}"></i>`).join('');
 const freeA=sum(b=>b.st==='f'),allA=sum(()=>true);
 $('#kpis').innerHTML=[[tot,'stoisk'],[count('f'),'wolnych'],[freeA+' m²','wolnej pow.']].map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
 $('#kpis').title=`Łącznie ${allA} m² powierzchni wystawienniczej`;
 $('#fStatus').innerHTML=['f','r','s'].map(s=>`<button class="chip" data-st="${s}" aria-pressed="${F.st.has(s)}"><i class="dot" style="background:${col[s]}"></i>${ST[s]} <em>${count(s)}</em></button>`).join('');
 $('#fSector').innerHTML=[['all','Cała hala'],['L',SEC.L],['u',SEC.u]].map(([k,l])=>`<button class="chip" data-sec="${k}" aria-pressed="${F.sec===k}">${l}${k!=='all'?` <em>${B.filter(b=>b.sec===k).length}</em>`:''}</button>`).join('');
 $('#fSize').innerHTML=SIZES.map(([k,l])=>`<button class="chip" data-size="${k}" aria-pressed="${F.size===k}">${l}</button>`).join('');
 $('#fLoc').innerHTML=[['all','Wszystkie'],['p','Premium +25%'],['n','Standard']].map(([k,l])=>`<button class="chip" data-loc="${k}" aria-pressed="${F.loc===k}">${l}${k==='p'?` <em>${B.filter(b=>b.prem).length}</em>`:''}</button>`).join('');
 const active=F.st.size||F.sec!=='all'||F.size!=='all'||F.loc!=='all';$('#ftg').classList.toggle('act',!!active);
 renderList();
}
function applyFilters(){B.forEach(b=>{b.visT=pass(b)?1:.12});renderPanel()}
$('#panel').addEventListener('click',e=>{const t=e.target.closest('.chip');if(!t)return;
 if(t.dataset.st){const s=t.dataset.st;F.st.has(s)?F.st.delete(s):F.st.add(s)}
 if(t.dataset.sec){F.sec=t.dataset.sec;if(F.sec!=='all')focusSector(F.sec);else view('overview')}
 if(t.dataset.size)F.size=t.dataset.size;if(t.dataset.loc)F.loc=t.dataset.loc;applyFilters()});
$('#ftg').addEventListener('click',()=>{const o=$('#panel').classList.toggle('open');$('#ftg').setAttribute('aria-expanded',o);updateAvail()});

/* ---------- list ---------- */
let sortK='code',sortD=1;
const codeCmp=(a,b)=>a.sec===b.sec?a.n-b.n:a.sec<b.sec?-1:1;
function renderList(){
 const col={f:'var(--free)',r:'var(--res)',s:'var(--sold)'};
 const rows=B.filter(pass).sort((a,b)=>{let v=sortK==='code'?codeCmp(a,b):sortK==='area'?a.area-b.area:sortK==='sec'?(a.sec<b.sec?-1:a.sec>b.sec?1:0):a.st.localeCompare(b.st);return(v||codeCmp(a,b))*sortD});
 $('#lcount').textContent=`${rows.length} z ${B.length}`;
 $('#tb').innerHTML=rows.map(b=>`<tr data-c="${b.code}"><td><b>${b.code}</b>${b.prem?' <small style="color:var(--prem)">premium</small>':''}</td><td>${b.area}</td><td>${SEC[b.sec]}</td><td><i class="dot" style="background:${col[b.st]}"></i>${ST[b.st]}</td></tr>`).join('');
}
$('#tb').addEventListener('click',e=>{const r=e.target.closest('tr');if(r){select(BY[r.dataset.c.toLowerCase()]);if(mobile())$('#list').classList.remove('on')}});
document.querySelector('#list thead').addEventListener('click',e=>{const k=e.target.closest('th')?.dataset.k;if(!k)return;sortD=sortK===k?-sortD:1;sortK=k;renderList()});
$('#openList').addEventListener('click',()=>{$('#list').classList.add('on');$('#panel').classList.remove('open')});
$('#closeList').addEventListener('click',()=>$('#list').classList.remove('on'));

/* ---------- search ---------- */
const q=$('#q'),res=$('#res');let hits=[],hi=0;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l').trim();
function search(){
 const s=norm(q.value);if(!s){res.classList.remove('on');q.setAttribute('aria-expanded','false');return}
 const zs=ZONES.filter(z=>norm(z.name).includes(s)).map(z=>({z}));
 const num=s.replace(/^(stoisko|st\.?)\s*/,'');
 let bs=B.filter(b=>{const c=b.code.toLowerCase();return c.startsWith(num)||(/^\d+$/.test(num)&&String(b.n).startsWith(num))||norm(ST[b.st]).startsWith(s)||norm(SEC[b.sec]).includes(s)||(s.startsWith('prem')&&b.prem)});
 bs.sort((a,b)=>(a.code.toLowerCase()===num?-1:0)-(b.code.toLowerCase()===num?-1:0)||codeCmp(a,b));
 hits=[...zs,...bs.map(b=>({b}))].slice(0,40);hi=0;
 const col={f:'var(--free)',r:'var(--res)',s:'var(--sold)'};
 res.innerHTML=hits.length?hits.map((h,i)=>h.z?`<button role="option" data-i="${i}" aria-selected="${i===hi}"><i class="dot" style="background:light-dark(#cfe9f2,#1c3a49)"></i><b>${h.z.name}</b><small>strefa</small></button>`:`<button role="option" data-i="${i}" aria-selected="${i===hi}"><i class="dot" style="background:${col[h.b.st]}"></i><b>${h.b.code}</b>&nbsp; ${h.b.area} m²${h.b.prem?', premium':''}<small>${ST[h.b.st]}</small></button>`).join(''):'<p style="padding:10px;margin:0;color:var(--mute)">Brak wyników. Spróbuj numeru stoiska, np. u12.</p>';
 res.classList.add('on');q.setAttribute('aria-expanded','true');
}
function pickHit(i){const h=hits[i];if(!h)return;res.classList.remove('on');q.blur();if(mobile())$('#panel').classList.remove('open');h.z?selectZone(h.z):select(h.b)}
q.addEventListener('input',search);q.addEventListener('focus',()=>q.value&&search());
q.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!hits.length)return;hi=(hi+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;[...res.querySelectorAll('button')].forEach((x,i)=>x.setAttribute('aria-selected',i===hi));res.querySelectorAll('button')[hi]?.scrollIntoView({block:'nearest'})}
 else if(e.key==='Enter'){e.preventDefault();pickHit(hi)}else if(e.key==='Escape'){q.value='';res.classList.remove('on');q.blur()}});
res.addEventListener('pointerdown',e=>{const t=e.target.closest('button');if(t){e.preventDefault();pickHit(+t.dataset.i)}});
q.addEventListener('blur',()=>setTimeout(()=>res.classList.remove('on'),120));

/* ---------- camera moves ---------- */
let tween=null;
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function flyTo(pos,tgt,dur=1100){if(reduce)dur=1;tween={p0:camera.position.clone(),t0:controls.target.clone(),p1:pos,t1:tgt,s:performance.now(),d:dur}}
function fitDist(w,d){const H=host.clientHeight||1,tv=Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);return Math.max(w/2/(tv*AV.w/H),d/2/(tv*AV.h/H))}
/* visible area not covered by panels: the projection centre follows it */
const AV={w:1,h:1,cx:0,cy:0},VO={x:0,y:0};
function updateAvail(){const W=host.clientWidth,H=host.clientHeight;let l=0,r=W,t=0,b=H;const cardOn=card.classList.contains('on');
 if(mobile()){const pr=$('#panel').getBoundingClientRect();if(!$('#panel').classList.contains('open'))t=pr.bottom+4;r=W-58;if(cardOn)b=H-10-card.offsetHeight;if(b-t<160)t=Math.max(0,b-160)}
 else{l=380;r=cardOn?W-392:W-84}
 Object.assign(AV,{w:Math.max(80,r-l),h:Math.max(80,b-t),cx:(l+r)/2,cy:(t+b)/2});}
function view(v){
 document.querySelectorAll('#views [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
 updateAvail();const portrait=AV.w/AV.h<.85;
 if(v==='overview'){const tgt=new THREE.Vector3(portrait?8:-3,0,portrait?0:2);
  const dir=portrait?new THREE.Vector3(1,1.15,.18).normalize():new THREE.Vector3(-.36,.7,.62).normalize();
  const dist=portrait?fitDist(HD+12,HW*.55)*.95:fitDist(HW*1.06,HD+30)*.9;flyTo(tgt.clone().add(dir.multiplyScalar(dist)),tgt)}
 if(v==='top'){const dist=portrait?fitDist(HD+8,HW+8):fitDist(HW+8,HD+8);flyTo(new THREE.Vector3(portrait?.01:0,dist,portrait?0:.01),new THREE.Vector3(0,0,0))}
 if(v==='entry'){flyTo(new THREE.Vector3(wx(5420),9,wz(1085)),new THREE.Vector3(wx(3900),0,wz(1085)),1400)}
}
function focusSector(s){const x1=s==='L'?1370:2330,x2=s==='L'?2310:5086;const cx=wx((x1+x2)/2),w=(x2-x1)/K;const tgt=new THREE.Vector3(cx,0,1);const dir=new THREE.Vector3(-.05,.85,.55).normalize();flyTo(tgt.clone().add(dir.multiplyScalar(fitDist(w+6,HD+10)*.95)),tgt)}
function focusOn(x,z,size){const tgt=new THREE.Vector3(x,0,z);const off=camera.position.clone().sub(controls.target);off.y=Math.max(off.y,4);off.normalize();
 if(off.y<.55){off.y=.55;off.normalize()}const dist=Math.max(22,Math.min(48,size*5.5))*(mobile()?1.9:1);
 const p=tgt.clone().add(off.multiplyScalar(dist));
 flyTo(p,tgt)}
document.querySelector('#views').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.v)view(b.dataset.v);
 if(b.dataset.z){const off=camera.position.clone().sub(controls.target);const f=b.dataset.z==='in'?.62:1.6;const len=THREE.MathUtils.clamp(off.length()*f,controls.minDistance,controls.maxDistance);flyTo(controls.target.clone().add(off.setLength(len)),controls.target.clone(),450)}});

/* ---------- selection & card ---------- */
let sel=null,selZone=null,showRoute=true;
const card=$('#card');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stCol={f:'var(--free)',r:'var(--res)',s:'var(--sold)'};
const ordered=[...B].sort(codeCmp);
function select(b,fly=true){
 if(!b)return;selZone=null;sel=b;
 if(selBox){selBox.parent.remove(selBox);selBox.geometry.dispose()}
 selBox=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(b.ww+.1,b.ht+.1,b.dd+.1)),selMat);selBox.position.y=b.ht/2;b.grp.add(selBox);
 beacon.visible=true;beacon.position.set(b.grp.position.x,0,b.grp.position.z);pin.position.y=b.ht+.4;
 const r=findRoute(b);b.route=r;if(showRoute)drawRoute(r);else clearRoute();
 const mins=r?Math.max(1,Math.round(r.len/1.1/60)):0;
 const ex=b.st==='f'?'Stoisko dostępne':'Nie ujawniono';
 card.innerHTML=`<div class="hd"><div><p class="kind">${SECL[b.sec]}</p><h2>Stoisko ${esc(b.code)}</h2></div><button class="x" data-a="close" aria-label="Zamknij"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
 <div class="tags"><span class="tag" style="background:${stCol[b.st]}">${ST[b.st]}</span>${b.prem?'<span class="tag" style="background:var(--prem)">Premium +25%</span>':'<span class="tag" style="background:var(--chip);color:var(--ink)">Standard</span>'}</div>
 <div class="facts"><div><span>Powierzchnia</span><b>${b.area} m²</b></div><div><span>Sektor</span><b>${SEC[b.sec]}</b></div><div><span>Lokalizacja</span><b>${b.prem?'Premium':'Standardowa'}</b></div><div><span>Wystawca</span><b>${ex}</b></div></div>
 ${r?`<div class="route"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d6127e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg><div><b>${Math.round(r.len)} m</b>, ok. ${mins} min pieszo<br><span style="color:var(--mute)">od: ${r.door.name.toLowerCase()}</span></div></div>`:''}
 <div class="acts">${b.st==='f'?'<a class="wide pri" href="https://salon.perspektywy.pl/oferta2027/" target="_blank" rel="noopener">Zarezerwuj to stoisko</a>':'<a class="wide pri" href="https://salon.perspektywy.pl/kontakt" target="_blank" rel="noopener">Zapytaj o podobne stoisko</a>'}
 <button class="wide" data-a="route" aria-pressed="${showRoute}">${showRoute?'Ukryj trasę':'Pokaż trasę'}</button><button class="wide" data-a="copy">Kopiuj link</button></div>
 <div class="nav"><button class="wide" data-a="prev" aria-label="Poprzednie stoisko">←︎ Poprzednie</button><button class="wide" data-a="next" aria-label="Następne stoisko">Następne →︎</button></div>`;
card.classList.add('on');updateAvail();
 try{history.replaceState(null,'','#'+b.code)}catch(e){}
 if(fly)focusOn(b.grp.position.x,b.grp.position.z,Math.max(b.ww,b.dd));
}
function selectZone(z){
 deselect(false);selZone=z;const o=zoneObjs.find(o=>o.z===z);
 card.innerHTML=`<div class="hd"><div><p class="kind">Strefa tematyczna</p><h2 style="font-size:28px">${esc(z.name)}</h2></div><button class="x" data-a="close" aria-label="Zamknij"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
 <p style="margin:12px 0 14px">${esc(z.desc||'')}</p>
 <div class="facts"><div><span>Powierzchnia ok.</span><b>${Math.round(z.w*z.h/K/K/10)*10} m²</b></div><div><span>Położenie</span><b>${z.x<2310?'Część zachodnia':'Sektor uczelni'}</b></div></div>
 <div class="acts">${z.url?`<a class="wide pri" href="${z.url}" target="_blank" rel="noopener">Więcej o strefie</a>`:''}</div>`;
card.classList.add('on');updateAvail();
 focusOn(o.slab.position.x,o.slab.position.z,Math.max(z.w,z.h)/K*.8);
}
function deselect(closeCard=true){
 sel=null;selZone=null;if(selBox){selBox.parent.remove(selBox);selBox.geometry.dispose();selBox=null}beacon.visible=false;clearRoute();
 if(closeCard){card.classList.remove('on');updateAvail()}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),1800)}
card.addEventListener('click',async e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(a==='close')deselect();
 if(a==='route'&&sel){showRoute=!showRoute;showRoute?drawRoute(sel.route):clearRoute();e.target.closest('button').textContent=showRoute?'Ukryj trasę':'Pokaż trasę'}
 if(a==='copy'&&sel){try{await navigator.clipboard.writeText(location.href.split('#')[0]+'#'+sel.code);toast('Skopiowano link do stoiska '+sel.code)}catch(err){toast('Nie udało się skopiować. Link: #'+sel.code)}}
 if((a==='prev'||a==='next')&&sel){const i=ordered.indexOf(sel);select(ordered[(i+(a==='next'?1:-1)+ordered.length)%ordered.length])}});

/* ---------- picking ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),tip=$('#tip');
let hover=null,down=null;
function pick(e){const r=renderer.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);
 const hit=ray.intersectObjects(pickables,false).find(h=>!h.object.userData.b||h.object.userData.b.visT>.5);return hit?.object.userData}
renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)return;const u=pick(e);const b=u?.b||null;
 if(b!==hover){if(hover)hover.liftT=0;hover=b;if(b)b.liftT=.35}
 renderer.domElement.style.cursor=u?'pointer':'';
 if(u){tip.innerHTML=u.b?`Stoisko ${esc(u.b.code)}, ${u.b.area} m²<small>${ST[u.b.st]}${u.b.prem?', premium':''}, ${SEC[u.b.sec]}</small>`:`${esc(u.zone.name)}<small>Kliknij, aby zobaczyć</small>`;tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.classList.add('on')}else tip.classList.remove('on')});
renderer.domElement.addEventListener('pointerleave',()=>{tip.classList.remove('on');if(hover){hover.liftT=0;hover=null}});
renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};tween=null});
renderer.domElement.addEventListener('pointerup',e=>{if(!down)return;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(moved>7)return;
 const u=pick(e);if(u?.b)select(u.b);else if(u?.zone)selectZone(u.zone);else if(sel||selZone)deselect();
 if(mobile()&&$('#panel').classList.contains('open')){$('#panel').classList.remove('open');updateAvail()}});
controls.addEventListener('start',()=>{tween=null;document.querySelectorAll('#views [data-v]').forEach(b=>b.setAttribute('aria-pressed','false'))});

addEventListener('keydown',e=>{if(e.target===q)return;
 if(e.key==='/'){e.preventDefault();q.focus()}
 else if(e.key==='Escape'){if($('#list').classList.contains('on'))$('#list').classList.remove('on');else deselect()}
 else if(sel&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.target.closest('input')){const i=ordered.indexOf(sel);select(ordered[(i+(e.key==='ArrowRight'?1:-1)+ordered.length)%ordered.length])}});

/* ---------- theme changes ---------- */
function applyTheme(){P=PAL[isDark()?'dark':'light'];scene.background.setHex(P.bg);scene.fog.color.setHex(P.bg);hemi.groundColor.setHex(isDark()?0x0b1820:0x8aa7b4);hemi.intensity=isDark()?.75:1.15;sun.intensity=isDark()?1.15:1.6;themed.forEach(f=>f(P))}
new MutationObserver(applyTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
addEventListener('storage',e=>{if(e.key==='theme')applyTheme()});
applyTheme();

/* ---------- resize ---------- */
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;updateAvail();VO.x=w/2-AV.cx;VO.y=h/2-AV.cy;camera.setViewOffset(w,h,VO.x,VO.y,w,h)}
const ro=new ResizeObserver(resize);ro.observe(host);resize();

/* ---------- loop ---------- */
const clock=new THREE.Clock();let t0=null;const HB=new THREE.Vector3();
const bmin=new THREE.Vector3(-HW/2-12,0,-HD/2-12),bmax=new THREE.Vector3(HW/2+14,0,HD/2+12);
function loop(){
 requestAnimationFrame(loop);
 const dt=Math.min(clock.getDelta(),.05),now=performance.now();if(t0===null)t0=now;const el=(now-t0)/1000;
 if(tween){const k=Math.min(1,(now-tween.s)/tween.d),e=ease(k);camera.position.lerpVectors(tween.p0,tween.p1,e);controls.target.lerpVectors(tween.t0,tween.t1,e);if(k>=1)tween=null}
 {const w=host.clientWidth,h=host.clientHeight,tx=w/2-AV.cx,ty=h/2-AV.cy;if(Math.abs(tx-VO.x)>.5||Math.abs(ty-VO.y)>.5){const k=Math.min(1,dt*7);VO.x+=(tx-VO.x)*k;VO.y+=(ty-VO.y)*k;camera.setViewOffset(w,h,VO.x,VO.y,w,h)}}
 controls.target.clamp(bmin,bmax);
 controls.update();
 for(const b of B){
  if(b.rise<1){b.rise=Math.min(1,Math.max(0,(el-.35-b.delay)/.55));}
  const rz=b.rise<1?1-(1-b.rise)**3:1;
  b.lift+=(b.liftT+(b===sel?.25:0)-b.lift)*Math.min(1,dt*12);
  b.vis+=(b.visT-b.vis)*Math.min(1,dt*8);
  b.grp.scale.y=Math.max(.001,rz*(.25+.75*b.vis));b.grp.position.y=b.lift;
  b.mat.opacity=.25+.75*b.vis;b.mat.depthWrite=b.vis>.6;b.lm.opacity=b.vis;
  const hot=b===hover||b===sel;b.mat.emissive.copy(b.base).multiplyScalar(hot?.28:0);
 }
 if(beacon.visible){const s=1+((el*1.1)%1)*1.6;pulse.scale.set(s,s,s);pulse.material.opacity=1-((el*1.1)%1);pin.rotation.y+=dt*1.4;pin.position.y=(sel?sel.ht+sel.lift:0)+.5+Math.sin(el*3)*.18}
 if(routeMesh){routeMesh.material.map.offset.x-=dt*1.1;routeMesh.material.opacity=Math.min(1,routeMesh.material.opacity+dt*3);routeT=(routeT+dt*7/Math.max(10,sel?.route?.len||30))%1;if(routeCurve&&routeDot){routeCurve.getPointAt(routeT,HB);routeDot.position.set(HB.x,.45,HB.z)}}
 arrows.forEach((a,i)=>{a.material.opacity=.55+.45*Math.sin(el*3+i)});
 renderer.render(scene,camera);
}

/* ---------- boot ---------- */
renderPanel();resize();
camera.position.set(-60,190,210);controls.target.set(0,0,0);
const fontReady=document.fonts?document.fonts.load('700 40px "Space Grotesk"').catch(()=>{}):Promise.resolve();
Promise.race([fontReady,new Promise(r=>setTimeout(r,1500))]).then(()=>{
 applyTheme();
 $('#load').classList.add('off');
 view('overview');
 const h=decodeURIComponent(location.hash.slice(1)).toLowerCase();
 if(BY[h])setTimeout(()=>select(BY[h]),reduce?0:1300);
 loop();
});
addEventListener('hashchange',()=>{const h=decodeURIComponent(location.hash.slice(1)).toLowerCase();if(BY[h]&&BY[h]!==sel)select(BY[h])});
}
