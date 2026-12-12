import React,{useEffect,useRef,useState} from "react";
import{createRoot}from"react-dom/client";
import*as THREE from"three";
const h=React.createElement;
function App(){
 const mount=useRef(null),game=useRef(null);
 const[mode,setMode]=useState("ROBOT"),[energy,setEnergy]=useState(100),[health,setHealth]=useState(100),[enemyHP,setEnemyHP]=useState(100),[notice,setNotice]=useState("SYSTEM ONLINE · AXION-07 READY"),[kills,setKills]=useState(0);
 useEffect(()=>{
  const host=mount.current,scene=new THREE.Scene();scene.background=new THREE.Color("#080f1c");scene.fog=new THREE.FogExp2("#080f1c",.009);
  const camera=new THREE.PerspectiveCamera(62,host.clientWidth/host.clientHeight,.1,500);camera.position.set(0,5,10);
  const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;host.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0x9ccfff,0x101522,1.5));const sun=new THREE.DirectionalLight(0xc7e5ff,2.2);sun.position.set(-12,24,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
  const cyanLight=new THREE.PointLight(0x00cfff,28,34);scene.add(cyanLight);
  const mat=(c,m=.65,r=.28,e=0)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e,emissiveIntensity:e?1.8:0});
  const armor=mat("#aab9c8",.88,.22),dark=mat("#172333",.78,.3),black=mat("#080f19"),cyan=mat("#00d9ff",.35,.16,0x00aaff),glass=mat("#102d43",.85,.12),red=mat("#ff573b",.35,.2,0xff321b),orange=mat("#ff9b45",.3,.25,0xff5a18);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(260,260),mat("#111c2a",.3,.8));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);const grid=new THREE.GridHelper(260,110,0x17445b,0x142638);grid.position.y=0;scene.add(grid);
  const box=(p,s,m,pos)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(...s),m);o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const sphere=(p,r,m,pos,scale=[1,1,1])=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),m);o.position.set(...pos);o.scale.set(...scale);o.castShadow=true;p.add(o);return o};
  // NOVA CITY: procedural skyline, lit windows and street lanes.
  for(let i=0;i<62;i++){const x=(Math.random()-.5)*125,z=(Math.random()-.5)*125;if(Math.abs(x)<13&&Math.abs(z)<16)continue;const w=4+Math.random()*7,d=4+Math.random()*7,ht=9+Math.random()*32;box(scene,[w,ht,d],mat(i%3?"#172638":"#26384b",.6,.48),[x,ht/2,z]);for(let y=2;y<ht-1;y+=3){for(let side of[-1,1])box(scene,[w*.55,.12,.035],Math.random()>.2?cyan:orange,[x,y,z+side*(d/2+.025)]);}}
  const road=box(scene,[13,.035,150],mat("#080e17",.1,.9),[0,.005,0]);for(let z=-70;z<75;z+=9)box(scene,[.18,.04,3.8],mat("#c4d5df",.1,.7),[0,.04,z]);
  const player=new THREE.Group();scene.add(player);const mech=new THREE.Group();player.add(mech);
  // AXION-07 silhouette with layered armor, reactor and articulated limbs.
  box(mech,[1.5,1.38,.7],dark,[0,2.8,0]);box(mech,[1.28,.72,.24],armor,[0,3.04,.42]);sphere(mech,.36,cyan,[0,2.88,.57],[1,1,.45]);box(mech,[.62,.66,.58],dark,[0,3.88,.02]);box(mech,[.8,.2,.66],armor,[0,4.12,.02]);box(mech,[.52,.12,.14],cyan,[0,3.85,.34]);box(mech,[.18,.38,.15],black,[0,3.52,.37]);
  const arms=[],legs=[],wheels=[];
  for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.94,3.28,0);mech.add(a);arms.push(a);sphere(a,.34,dark,[0,0,0]);box(a,[.58,.34,.58],armor,[0,-.12,0]);box(a,[.5,.82,.5],armor,[s*.08,-.58,0]);box(a,[.46,.52,.44],dark,[s*.08,-1.3,.04]);box(a,[.4,.2,.52],armor,[s*.08,-1.62,.08]);box(a,[.13,.58,.16],cyan,[s*.08,-1.26,.29]);const l=new THREE.Group();l.position.set(s*.4,2.15,0);mech.add(l);legs.push(l);sphere(l,.28,dark,[0,-.12,0]);box(l,[.66,.95,.66],dark,[0,-.48,0]);box(l,[.72,.35,.72],armor,[0,-.18,.02]);box(l,[.58,.88,.6],armor,[0,-1.38,0]);box(l,[.68,.22,.84],dark,[0,-1.92,.14]);box(l,[.4,.1,.12],cyan,[0,-1.43,.34]);}
  // Extra hard-surface armor, vents and illuminated reactor details.
  for(const side of[-1,1]){box(mech,[.24,.62,.76],armor,[side*.78,3.35,.02]);box(mech,[.12,.34,.12],cyan,[side*.91,3.34,.42]);box(mech,[.36,.12,.38],black,[side*.43,2.18,.39]);box(mech,[.18,.48,.2],cyan,[side*.7,2.65,.37]);}
  box(mech,[.74,.22,.16],dark,[0,2.35,.47]);for(let i=0;i<4;i++)box(mech,[.09,.26,.06],cyan,[-.24+i*.16,2.35,.57]);
  for(const side of[-1,1]){const fin=box(mech,[.22,1.12,.46],dark,[side*.76,3,-.48]);fin.rotation.z=side*.2;box(mech,[.09,.82,.13],cyan,[side*.76,3.02,-.73]);}
  // AXION-07 custom hard-surface upgrade: layered chest, shoulder shells, pistons and leg guards.
  const plate=(size,pos,rot=[0,0,0],material=armor)=>{const o=box(mech,size,material,pos);o.rotation.set(...rot);return o;};
  const piston=(a,b,radius=.075,material=dark)=>{const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);const o=new THREE.Mesh(new THREE.CylinderGeometry(radius*.72,radius,delta.length(),10),material);o.position.copy(start.add(end).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());o.castShadow=true;mech.add(o);return o;};
  // Chest breastplate with split armor segments and glowing status strips.
  plate([.92,.48,.18],[0,3.22,.57],[-.08,0,0],armor);
  plate([.42,.34,.12],[-.48,3.22,.68],[0,0,-.12],dark);
  plate([.42,.34,.12],[.48,3.22,.68],[0,0,.12],dark);
  for(let i=0;i<3;i++){plate([.055,.23,.045],[-.15+i*.15,3.22,.76],[0,0,0],cyan);}
  // Shoulder shells, layered pauldrons and upper-arm warning marks.
  for(const s of[-1,1]){
    const shell=sphere(mech,.42,armor,[s*1.03,3.58,.02],[1.25,.72,1.08]);
    shell.rotation.z=-s*.18;
    plate([.42,.16,.5],[s*1.08,3.72,.08],[0,0,-s*.16],dark);
    plate([.09,.3,.08],[s*1.1,3.58,.34],[0,0,-s*.16],cyan);
    // Exposed hydraulic rods at elbow and knee joints.
    piston([s*.98,2.92,-.2],[s*.98,2.43,-.2],.075,glass);
    piston([s*.42,1.94,-.2],[s*.42,1.3,-.2],.09,glass);
    plate([.48,.28,.22],[s*.42,1.43,.38],[0,0,0],dark);
    plate([.58,.32,.16],[s*.42,.78,.37],[0,0,0],armor);
    plate([.44,.18,.12],[s*.42,.72,.47],[0,0,0],cyan);
    // Backpack thruster pods and rear cooling vents.
    plate([.3,.82,.34],[s*.62,3.15,-.58],[0,0,-s*.08],dark);
    plate([.12,.54,.12],[s*.62,3.15,-.78],[0,0,0],cyan);
    for(let k=0;k<3;k++)plate([.06,.24,.04],[s*.62-.09+k*.09,3.02,-.79],[0,0,0],orange);
  }
  // Waist belt, abdominal segments, knee caps and toe armor.
  plate([1.12,.3,.76],[0,2.25,0],[0,0,0],armor);
  for(let i=0;i<3;i++)plate([.78-i*.08,.12,.08],[0,2.72-i*.19,.42],[0,0,0],i===1?cyan:dark);
  for(const s of[-1,1]){
    plate([.58,.34,.18],[s*.4,1.08,.39],[0,0,0],armor);
    plate([.46,.22,.12],[s*.4,1.08,.5],[0,0,0],dark);
    plate([.24,.14,.1],[s*.4,.98,.57],[0,0,0],cyan);
    plate([.72,.18,.3],[s*.4,.18,.42],[0,0,0],armor);
    plate([.18,.12,.1],[s*.4,.17,.59],[0,0,0],cyan);
  }
  const car=new THREE.Group();player.add(car);car.visible=false;box(car,[2.2,.62,4.25],dark,[0,.86,0]);box(car,[2.1,.3,1.5],armor,[0,1.13,-1.15]);box(car,[1.68,.74,1.7],glass,[0,1.38,.12]);box(car,[2.14,.25,1.05],armor,[0,1,1.48]);for(const side of[-1,1]){box(car,[.12,.22,1.25],cyan,[side*1.08,.9,.2]);box(car,[.14,.18,.2],cyan,[side*.78,1.12,-1.9]);for(const z of[-1.3,1.3]){const w=new THREE.Group();w.position.set(side*1.02,.48,z);car.add(w);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.28,24),black);tire.rotation.z=Math.PI/2;w.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.3,16),armor);hub.rotation.z=Math.PI/2;w.add(hub);wheels.push(w);}}
  // Hostile sentinel with visible weak-point core.
  const enemy=new THREE.Group();enemy.position.set(7,0,-18);scene.add(enemy);const enemyBody=new THREE.Group();enemy.add(enemyBody);box(enemyBody,[1.5,1.75,.85],dark,[0,1.7,0]);box(enemyBody,[1.1,.55,.3],armor,[0,2.35,.45]);sphere(enemyBody,.34,red,[0,2.85,.08]);box(enemyBody,[.5,.16,.12],orange,[0,2.84,.4]);for(const s of[-1,1]){box(enemyBody,[.5,1.3,.55],armor,[s*.98,1.65,0]);box(enemyBody,[.52,.65,.58],dark,[s*.98,.95,.05]);box(enemyBody,[.55,.28,.65],armor,[s*.98,.55,.12]);}
  const projectiles=[];const projectileGeo=new THREE.SphereGeometry(.14,10,8);
  function shoot(from,to,hostile=false){const mesh=new THREE.Mesh(projectileGeo,hostile?orange:cyan);mesh.material=mesh.material.clone();mesh.position.copy(from);scene.add(mesh);projectiles.push({mesh,velocity:to.clone().sub(from).normalize().multiplyScalar(hostile?22:42),hostile,life:2.2});}
  let yaw=0,speed=0,isCar=false,transformProgress=0,transformTarget=0,transformFlash=0,orbit=0,pitch=.18,drag=false,lx=0,ly=0,t=0,enemyTimer=2.5,fireCooldown=0,invuln=0,enemyAlive=true,respawnTimer=0,jumpV=0,energyValue=100,healthValue=100,hudTimer=0;const keys={};
  const updateNotice=msg=>setNotice(msg);
  const transform=()=>{isCar=!isCar;transformTarget=isCar?1:0;transformFlash=.9;car.visible=true;mech.visible=true;setMode(isCar?"VEHICLE":"ROBOT");updateNotice(isCar?"CONVERSION SEQUENCE · VEHICLE CONFIGURATION":"CONVERSION SEQUENCE · COMBAT CONFIGURATION");};
  const fire=()=>{if(isCar){updateNotice("WEAPON LOCKED · RETURN TO ROBOT MODE");return;}if(energyValue<12){updateNotice("LOW ENERGY · CORE RECHARGING");return;}if(fireCooldown>0)return;fireCooldown=.32;energyValue=Math.max(0,energyValue-12);setEnergy(energyValue);const from=new THREE.Vector3(player.position.x,player.position.y+3,player.position.z).add(new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),yaw));const to=enemy.position.clone().add(new THREE.Vector3(0,2,0));shoot(from,to,false);updateNotice("PLASMA BOLT RELEASED · TARGET LOCK");};
  game.current={transform,fire};
  const kd=e=>{keys[e.code]=true;if(["Space","ArrowUp","ArrowDown"].includes(e.code))e.preventDefault();if(e.code==="KeyF")transform();if(e.code==="KeyQ")fire();};const ku=e=>keys[e.code]=false;
  const md=e=>{drag=true;lx=e.clientX;ly=e.clientY},mu=()=>drag=false,mm=e=>{if(!drag)return;orbit-=(e.clientX-lx)*.005;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-ly)*.003,-.08,.7);lx=e.clientX;ly=e.clientY};
  const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)};
  addEventListener("keydown",kd);addEventListener("keyup",ku);addEventListener("mousedown",md);addEventListener("mouseup",mu);addEventListener("mousemove",mm);addEventListener("resize",resize);
  const clock=new THREE.Clock();let raf;function frame(){const dt=Math.min(clock.getDelta(),.04);t+=dt;fireCooldown=Math.max(0,fireCooldown-dt);invuln=Math.max(0,invuln-dt);
   transformProgress=THREE.MathUtils.damp(transformProgress,transformTarget,3.8,dt);transformFlash=Math.max(0,transformFlash-dt);const fold=transformProgress;mech.scale.set(1-fold*.34,1-fold*.28,1-fold*.34);car.scale.setScalar(.22+fold*.78);mech.position.y=fold*.22;car.position.y=(1-fold)*.55;mech.rotation.z=Math.sin(fold*Math.PI)*.12;for(let j=0;j<2;j++){arms[j].rotation.z=(j===0?1:-1)*fold*1.18;arms[j].rotation.x=fold*.32;legs[j].rotation.x=-fold*1.05;legs[j].rotation.z=(j===0?1:-1)*fold*.12;}if(transformProgress<.015&&transformTarget===0){car.visible=false;mech.visible=true;mech.scale.setScalar(1);mech.rotation.set(0,0,0);arms.forEach(a=>a.rotation.set(0,0,0));legs.forEach(l=>l.rotation.set(0,0,0));}else if(transformProgress>.985&&transformTarget===1){mech.visible=false;car.visible=true;}else{mech.visible=true;car.visible=true;}for(const wheel of wheels)wheel.rotation.x-=speed*dt*1.8;cyanLight.intensity=28+transformFlash*85;\n   const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),side=(keys.KeyD?1:0)-(keys.KeyA?1:0),max=isCar?(keys.ShiftLeft?25:13):(keys.ShiftLeft?7.5:4);if(f||side){const dir=new THREE.Vector3(side,0,-f).normalize().applyAxisAngle(new THREE.Vector3(0,1,0),yaw);speed=THREE.MathUtils.damp(speed,max,4.5,dt);player.position.addScaledVector(dir,speed*dt);yaw=THREE.MathUtils.damp(yaw,Math.atan2(dir.x,-dir.z),6,dt)}else speed=THREE.MathUtils.damp(speed,0,3,dt);player.rotation.y=yaw;
   if(!isCar&&transformProgress<.05){const w=Math.sin(t*10)*Math.min(speed/5,1);legs[0].rotation.x=w*.55;legs[1].rotation.x=-w*.55;arms[0].rotation.x=-w*.3;arms[1].rotation.x=w*.3;if(keys.Space&&player.position.y<.04)jumpV=7;if(player.position.y>.001||jumpV>0){player.position.y=Math.max(0,player.position.y+jumpV*dt);jumpV-=18*dt;} }else{car.rotation.z=THREE.MathUtils.damp(car.rotation.z,-side*.09,5,dt);car.rotation.x=THREE.MathUtils.damp(car.rotation.x,Math.min(speed/90,.12),4,dt);}
   // Enemy pursues, telegraphs, and fires back while alive.
   if(enemyAlive){const delta=player.position.clone().sub(enemy.position);const dist=delta.length();enemy.rotation.y=Math.atan2(delta.x,delta.z);if(dist>5)enemy.position.addScaledVector(delta.normalize(),dt*1.15);enemyTimer-=dt;if(enemyTimer<=0&&dist<34){enemyTimer=2.6;const from=enemy.position.clone().add(new THREE.Vector3(0,2.5,0));const to=player.position.clone().add(new THREE.Vector3(0,1.5,0));shoot(from,to,true);updateNotice("WARNING · HOSTILE SENTINEL FIRING");}}
   // Projectile collision and damage.
   for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i];p.mesh.position.addScaledVector(p.velocity,dt);p.life-=dt;let remove=p.life<=0;if(p.hostile&&p.mesh.position.distanceTo(player.position.clone().add(new THREE.Vector3(0,1.6,0)))<1.25){remove=true;if(invuln<=0){invuln=.7;healthValue=Math.max(0,healthValue-9);setHealth(healthValue);updateNotice("ARMOR HIT · EVADE INCOMING FIRE");if(healthValue===0){healthValue=100;setHealth(100);player.position.set(0,0,0);speed=0;updateNotice("REBOOT COMPLETE · RETURN TO THE FIGHT");}}}else if(!p.hostile&&enemyAlive&&p.mesh.position.distanceTo(enemy.position.clone().add(new THREE.Vector3(0,2,0)))<1.65){remove=true;setEnemyHP(v=>{const n=Math.max(0,v-18);if(n===0){enemyAlive=false;enemy.visible=false;setKills(k=>k+1);updateNotice("THREAT NEUTRALIZED · SECTOR SECURED");respawnTimer=5;}return n;});}if(remove){scene.remove(p.mesh);p.mesh.geometry.dispose();p.mesh.material.dispose();projectiles.splice(i,1);}}
   if(!enemyAlive){respawnTimer-=dt;if(respawnTimer<=0){enemyAlive=true;enemy.visible=true;enemy.position.set(player.position.x+8,0,player.position.z-17);setEnemyHP(100);enemyTimer=2.5;updateNotice("NEW HOSTILE SIGNAL · SENTINEL DEPLOYED");}}
   energyValue=Math.min(100,energyValue+(isCar?4:2)*dt);hudTimer+=dt;if(hudTimer>.12){hudTimer=0;setEnergy(energyValue);}
   const target=new THREE.Vector3(player.position.x,player.position.y+(isCar?1.2:2.5),player.position.z),dist=isCar?10:9,desired=new THREE.Vector3(Math.sin(orbit)*dist,3.1+pitch*5,Math.cos(orbit)*dist).add(target).applyAxisAngle(new THREE.Vector3(0,1,0),yaw);camera.position.lerp(desired,.09);camera.lookAt(target);cyanLight.position.set(player.position.x,3,player.position.z);const cycle=(Math.sin(t*.018)+1)/2;sun.intensity=.85+cycle*1.85;scene.background.setHSL(.59,.48,.045+cycle*.025);scene.fog.color.copy(scene.background);renderer.render(scene,camera);raf=requestAnimationFrame(frame)}
  frame();return()=>{cancelAnimationFrame(raf);removeEventListener("keydown",kd);removeEventListener("keyup",ku);removeEventListener("mousedown",md);removeEventListener("mouseup",mu);removeEventListener("mousemove",mm);removeEventListener("resize",resize);renderer.dispose();host.removeChild(renderer.domElement)};
 },[]);
 return h("main",{className:"app"},h("header",{className:"topbar"},h("div",{className:"brand"},h("b",null,"M"),h("div",null,h("strong",null,"MECHSHIFT"),h("small",null,"LAST PROTOCOL / ALPHA 0.5"))),h("div",{className:"signal"},"● SYSTEM ONLINE　/　NOVA CITY"),h("span",null,"Ⅱ")),h("section",{className:"viewport"},h("div",{className:"scene",ref:mount}),h("div",{className:"mission"},h("small",null,"ACTIVE DIRECTIVE / 001"),h("b",null,"AWAKENING"),h("span",null,"Neutralize the sentinel. Survive the hostile sector.")),h("div",{className:"location"},"⌖　NOVA CITY · SECTOR 07"),h("div",{className:"status"},h("b",null,"AXION-07　● ONLINE"),h("small",null,"ARMOR　"+health+"%"),h("div",{className:"bar",style:{width:health+"%"}}),h("small",null,"ENERGY CORE　"+Math.round(energy)+"%"),h("div",{className:"bar energy",style:{width:energy+"%"}}),h("small",null,"SENTINEL　"+enemyHP+"%"),h("div",{className:"bar enemybar",style:{width:enemyHP+"%"}}),h("strong",null,mode+" MODE")),h("div",{className:"reticle"},"＋"),h("div",{className:"toast"},notice),h("div",{className:"bottom"},h("div",null,h("b",null,"FIELD CONTROLS"),h("p",null,"W A S D　MOVE / DRIVE　 ·　 F　TRANSFORM　 ·　 SHIFT　BOOST"),h("p",null,"SPACE　JUMP　 ·　 MOUSE DRAG　CAMERA　 ·　 Q　FIRE PLASMA")),h("div",{className:"actions"},h("button",{onClick:()=>game.current?.transform()},"⇄　TRANSFORM [F]"),h("button",{onClick:()=>game.current?.fire()},"✧　FIRE [Q]")))),h("footer",null,"MECHSHIFT // PLAYABLE PROTOTYPE 0.5","THREE.JS · COMBAT TEST · NOVA CITY"));
}
createRoot(document.getElementById("root")).render(h(App));
