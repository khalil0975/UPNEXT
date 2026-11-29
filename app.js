import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const host = document.getElementById('viewer');
const loading = document.getElementById('loading');
const fallback = document.getElementById('fallback');
const scene = new THREE.Scene();
scene.background = null;
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
camera.position.set(3.9, 2.45, 4.65);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
host.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xcbd6d6, 0x17191a, 2.0));
const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(3,5,4); scene.add(key);
const rim = new THREE.DirectionalLight(0x9eb7b5, 2.8); rim.position.set(-4,3,-3); scene.add(rim);
const fill = new THREE.PointLight(0x8d9996, 32, 9); fill.position.set(-1,1.8,2); scene.add(fill);

const scooter = new THREE.Group(); scene.add(scooter);
const black = new THREE.MeshStandardMaterial({color:0x171a1b, metalness:.78, roughness:.3});
const dark = new THREE.MeshStandardMaterial({color:0x080a0b, metalness:.2, roughness:.84});
const rubber = new THREE.MeshStandardMaterial({color:0x090a0b, metalness:.02, roughness:.94});
const alloy = new THREE.MeshStandardMaterial({color:0x707879, metalness:.88, roughness:.25});
const accent = new THREE.MeshStandardMaterial({color:0xc2c5bd, metalness:.72, roughness:.24});
const red = new THREE.MeshStandardMaterial({color:0x9e2522, emissive:0x4b0807, emissiveIntensity:.7, metalness:.2, roughness:.35});
const lightMat = new THREE.MeshStandardMaterial({color:0xe9f1ed, emissive:0xc9e7df, emissiveIntensity:2.2});
const floorMat = new THREE.MeshStandardMaterial({color:0x111515, metalness:.2, roughness:.7});

function box(parent, size, pos, mat, bevel=0){
  const geo = new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geo,mat); mesh.position.set(...pos); parent.add(mesh); return mesh;
}
function cylBetween(parent,a,b,r1,r2,mat,segments=24){
  const va=new THREE.Vector3(...a), vb=new THREE.Vector3(...b), d=new THREE.Vector3().subVectors(vb,va);
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),segments),mat);
  mesh.position.copy(va).add(vb).multiplyScalar(.5); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); parent.add(mesh); return mesh;
}
function wheel(z){
  const g=new THREE.Group(); g.position.set(0,.39,z); scooter.add(g);
  const tire=new THREE.Mesh(new THREE.TorusGeometry(.315,.085,18,64),rubber); tire.rotation.y=Math.PI/2; g.add(tire);
  const side1=new THREE.Mesh(new THREE.TorusGeometry(.235,.012,8,48),dark); side1.rotation.y=Math.PI/2; side1.position.x=.078; g.add(side1);
  const side2=side1.clone(); side2.position.x=-.078; g.add(side2);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(.205,.205,.135,48),alloy); rim.rotation.z=Math.PI/2; g.add(rim);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.15,32),black); hub.rotation.z=Math.PI/2; g.add(hub);
  for(let i=0;i<8;i++){const a=i*Math.PI/4; const spoke=box(g,[.018,.018,.34],[0,Math.sin(a)*.12,Math.cos(a)*.12],accent); spoke.rotation.x=-a;}
  const disc=new THREE.Mesh(new THREE.TorusGeometry(.16,.008,6,48),accent); disc.rotation.y=Math.PI/2; disc.position.x=.091; g.add(disc);
  return g;
}
// Wheels and tires
const rear=wheel(-.94), front=wheel(1.02);
// Deck and chassis
box(scooter,[.34,.105,1.63],[0,.76,-.04],black);
box(scooter,[.365,.025,1.5],[0,.823,-.06],dark);
box(scooter,[.30,.018,1.36],[0,.842,-.06],new THREE.MeshStandardMaterial({color:0x242829,roughness:.92}));
// Deck edge rails and rear swing arm
cylBetween(scooter,[-.14,.66,-.83],[-.12,.42,-.94],.035,.035,alloy);
cylBetween(scooter,[.14,.66,-.83],[.12,.42,-.94],.035,.035,black);
box(scooter,[.28,.07,.28],[0,.67,-.89],black);
// Rear fender
const fender=new THREE.Mesh(new THREE.TorusGeometry(.36,.035,10,40,Math.PI),dark); fender.position.set(0,.44,-.94); fender.rotation.y=Math.PI/2; fender.rotation.z=Math.PI; scooter.add(fender);
box(scooter,[.12,.055,.10],[0,.69,-1.23],red);
// Front fork, suspension and fender
cylBetween(scooter,[-.095,.75,1.02],[-.095,.43,1.02],.035,.035,alloy);
cylBetween(scooter,[.095,.75,1.02],[.095,.43,1.02],.035,.035,black);
cylBetween(scooter,[0,.78,1.03],[0,.49,1.03],.09,.075,black);
const frontFender=new THREE.Mesh(new THREE.TorusGeometry(.355,.032,10,40,Math.PI),black); frontFender.position.set(0,.43,1.02); frontFender.rotation.y=Math.PI/2; scooter.add(frontFender);
// Main steering stem, slightly swept back
cylBetween(scooter,[0,.79,.78],[0,2.02,.58],.065,.047,black,32);
cylBetween(scooter,[0,.85,.77],[0,1.98,.59],.014,.014,alloy,16);
// Folding joint and collars
const joint=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.16,32),alloy); joint.position.set(0,.91,.76); joint.rotation.x=Math.PI/2; scooter.add(joint);
const jointCap=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.18,24),black); jointCap.position.set(.085,.91,.76); jointCap.rotation.z=Math.PI/2; scooter.add(jointCap);
// Handlebar stem crown and wide curved handlebar
cylBetween(scooter,[0,1.98,.59],[0,2.13,.59],.045,.04,black);
cylBetween(scooter,[-.42,2.12,.59],[.42,2.12,.59],.035,.035,alloy,24);
for(const side of [-1,1]){
  const grip= new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.22,24),rubber); grip.rotation.z=Math.PI/2; grip.position.set(side*.48,2.12,.59); scooter.add(grip);
  const end=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),black); end.position.set(side*.59,2.12,.59); scooter.add(end);
}
// Display console
const display=box(scooter,[.19,.075,.13],[0,2.055,.66],dark); display.rotation.x=-.18;
const screen=box(scooter,[.135,.009,.075],[0,2.097,.66],new THREE.MeshStandardMaterial({color:0x9ab8ad,emissive:0x42665b,emissiveIntensity:1.5,metalness:.1,roughness:.2})); screen.rotation.x=-.18;
// Headlight and front details
const lamp= new THREE.Mesh(new THREE.BoxGeometry(.14,.075,.045),lightMat); lamp.position.set(0,1.84,.56); scooter.add(lamp);
const rearLight=new THREE.Mesh(new THREE.BoxGeometry(.13,.04,.035),red); rearLight.position.set(0,.72,-.92); scooter.add(rearLight);
// Brake cables
cylBetween(scooter,[-.28,2.12,.59],[-.20,1.92,.58],.009,.009,dark,10);
cylBetween(scooter,[.28,2.12,.59],[.20,1.92,.58],.009,.009,dark,10);
// Small side reflectors
for(const z of [-.56,.42]){const r=box(scooter,[.012,.045,.09],[.176,.78,z],accent);}
// Ground shadow disc and subtle floor
const ground=new THREE.Mesh(new THREE.CircleGeometry(1.65,64),floorMat); ground.rotation.x=-Math.PI/2; ground.scale.set(1.25,1,1); ground.position.y=.018; ground.material.transparent=true; ground.material.opacity=.24; scene.add(ground);
const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.1,64),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.48})); shadow.rotation.x=-Math.PI/2; shadow.scale.set(1.35,.48,1); shadow.position.set(0,.02,-.02); scene.add(shadow);

// A subtle turntable presentation with direct touch/mouse orbit controls.
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0,1.05,0);
controls.enableDamping=true; controls.dampingFactor=.055;
controls.enablePan=false; controls.minDistance=3.0; controls.maxDistance=7.5;
controls.minPolarAngle=.55; controls.maxPolarAngle=1.48;
controls.autoRotate=true; controls.autoRotateSpeed=.65;
controls.rotateSpeed=.62;
const initialCamera=camera.position.clone();
document.getElementById('resetView').addEventListener('click',()=>{camera.position.copy(initialCamera);controls.target.set(0,1.05,0);controls.autoRotate=true;controls.update();});
controls.addEventListener('start',()=>{controls.autoRotate=false;});

function resize(){const w=host.clientWidth,h=host.clientHeight; if(!w||!h)return; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);}
const ro=new ResizeObserver(resize); ro.observe(host); resize();
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);} animate();
setTimeout(()=>loading.classList.add('done'),900);
window.addEventListener('error',e=>{if(String(e.message||'').includes('module')||String(e.message||'').includes('fetch')){fallback.hidden=false;loading.classList.add('done');}});
