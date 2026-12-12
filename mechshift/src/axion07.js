import * as THREE from "three";

export function createAxion07() {
  const root = new THREE.Group();
  root.name = "AXION-07 | custom articulated asset";
  const mats = {
    armor: new THREE.MeshStandardMaterial({color:0xaab9c8,metalness:.88,roughness:.24}),
    edge: new THREE.MeshStandardMaterial({color:0x526779,metalness:.82,roughness:.3}),
    dark: new THREE.MeshStandardMaterial({color:0x142333,metalness:.78,roughness:.32}),
    black: new THREE.MeshStandardMaterial({color:0x070d15,metalness:.55,roughness:.35}),
    cyan: new THREE.MeshStandardMaterial({color:0x00d9ff,metalness:.35,roughness:.17,emissive:0x00aaff,emissiveIntensity:2.2}),
    orange: new THREE.MeshStandardMaterial({color:0xff7138,metalness:.35,roughness:.28,emissive:0x7a2108,emissiveIntensity:1.1})
  };
  const box=(parent,name,size,pos,material,bevel=.04)=>{
    const geo=new THREE.BoxGeometry(...size);
    const mesh=new THREE.Mesh(geo,material);
    mesh.name=name; mesh.position.set(...pos); mesh.castShadow=true; mesh.receiveShadow=true;
    parent.add(mesh); return mesh;
  };
  const sphere=(parent,name,r,pos,scale,material)=>{
    const mesh=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),material);
    mesh.name=name; mesh.position.set(...pos); mesh.scale.set(...scale); mesh.castShadow=true;
    parent.add(mesh); return mesh;
  };
  const rod=(parent,name,a,b,r,material)=>{
    const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r*.78,r,delta.length(),12),material);
    mesh.name=name; mesh.position.copy(start.add(end).multiplyScalar(.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    mesh.castShadow=true; parent.add(mesh); return mesh;
  };
  // Torso: armored chest, segmented abdomen, waist and illuminated reactor.
  const torso=new THREE.Group(); torso.name="TORSO"; root.add(torso);
  box(torso,"Core chassis",[1.42,1.34,.7],[0,2.78,0],mats.dark);
  box(torso,"Chest shell",[1.42,.72,.3],[0,3.12,.34],mats.armor);
  box(torso,"Left chest plate",[.55,.48,.16],[-.39,3.18,.53],mats.edge);
  box(torso,"Right chest plate",[.55,.48,.16],[.39,3.18,.53],mats.edge);
  sphere(torso,"CYAN reactor",.31,[0,2.88,.56],[1,1,.45],mats.cyan);
  for(let i=0;i<4;i++) box(torso,"Reactor grille "+i,[.07,.23,.055],[-.23+i*.153,2.36,.43],mats.cyan);
  for(let i=0;i<3;i++) box(torso,"Abdominal segment "+i,[.76-i*.08,.12,.12],[0,2.69-i*.18,.4],mats.dark);
  box(torso,"Waist guard",[1.05,.34,.66],[0,2.06,0],mats.armor);
  box(torso,"Belt power strip",[.38,.13,.08],[0,2.06,.37],mats.cyan);
  // Head and optical array.
  const head=new THREE.Group(); head.name="HEAD"; head.position.set(0,3.78,0); torso.add(head);
  box(head,"Helmet shell",[.72,.66,.62],[0,.3,0],mats.armor);
  box(head,"Face visor",[.57,.17,.1],[0,.27,.33],mats.black);
  box(head,"Left cyan optic",[.12,.055,.035],[-.16,.28,.39],mats.cyan);
  box(head,"Right cyan optic",[.12,.055,.035],[.16,.28,.39],mats.cyan);
  box(head,"Crown crest",[.18,.16,.28],[0,.68,-.03],mats.dark);
  // Back-mounted twin energy thrusters.
  for(const s of [-1,1]){
    box(torso,"Back thruster "+s,[.3,.8,.36],[s*.62,3.02,-.53],mats.dark);
    box(torso,"Thruster cyan channel "+s,[.12,.55,.06],[s*.62,3.02,-.73],mats.cyan);
    for(let k=0;k<3;k++) box(torso,"Thruster vent "+s+" "+k,[.045,.22,.035],[s*.62-.09+k*.09,3.02,-.77],mats.orange);
  }
  // Shoulder pivots, forearms, hands and exposed hydraulic linkages.
  const arms=[],legs=[];
  for(const s of [-1,1]){
    const side=s<0?"L":"R";
    const shoulder=new THREE.Group(); shoulder.name="ARM_PIVOT_"+side; shoulder.position.set(s*.91,3.48,0); root.add(shoulder); arms.push(shoulder);
    sphere(shoulder,"Shoulder bearing "+side,.27,[0,0,0],[1,1,1],mats.dark);
    sphere(shoulder,"Shoulder armor "+side,.4,[s*.12,.08,.02],[1.22,.82,1.15],mats.armor);
    box(shoulder,"Shoulder cap "+side,[.4,.14,.46],[s*.13,.27,.02],mats.edge);
    box(shoulder,"Upper arm "+side,[.46,.7,.46],[s*.12,-.54,0],mats.armor);
    rod(shoulder,"Elbow hydraulic "+side,[s*.12,-.65,-.22],[s*.12,-1.03,-.22],.065,mats.cyan);
    sphere(shoulder,"Elbow joint "+side,.19,[s*.12,-1.12,0],[1,1,1],mats.dark);
    box(shoulder,"Forearm shell "+side,[.48,.64,.5],[s*.12,-1.48,.02],mats.armor);
    box(shoulder,"Forearm guard "+side,[.43,.28,.12],[s*.12,-1.47,.3],mats.dark);
    box(shoulder,"Wrist "+side,[.34,.16,.34],[s*.12,-1.9,.02],mats.edge);
    box(shoulder,"Hand "+side,[.4,.28,.4],[s*.12,-2.1,.06],mats.armor);
    box(shoulder,"Hand light "+side,[.12,.07,.05],[s*.12,-2.1,.28],mats.cyan);
    // Hip pivots contain complete upper/lower leg shells for conversion folding.
    const hip=new THREE.Group(); hip.name="LEG_PIVOT_"+side; hip.position.set(s*.4,2.0,0); root.add(hip); legs.push(hip);
    sphere(hip,"Hip bearing "+side,.22,[0,0,0],[1,1,1],mats.dark);
    box(hip,"Thigh chassis "+side,[.6,.82,.6],[0,-.48,0],mats.dark);
    box(hip,"Thigh armor "+side,[.56,.42,.14],[0,-.42,.34],mats.armor);
    rod(hip,"Knee actuator "+side,[0,-.7,-.25],[0,-1.04,-.25],.075,mats.cyan);
    sphere(hip,"Knee bearing "+side,.22,[0,-1.08,0],[1,1,1],mats.dark);
    box(hip,"Knee guard "+side,[.55,.32,.16],[0,-1.08,.34],mats.armor);
    box(hip,"Shin shell "+side,[.52,.68,.54],[0,-1.55,0],mats.armor);
    box(hip,"Shin light "+side,[.11,.4,.07],[0,-1.55,.29],mats.cyan);
    box(hip,"Ankle joint "+side,[.3,.16,.3],[0,-1.93,.02],mats.dark);
    box(hip,"Foot chassis "+side,[.68,.24,.88],[0,-2.05,.25],mats.dark);
    box(hip,"Toe armor "+side,[.6,.14,.22],[0,-2.02,.62],mats.armor);
  }
  // Shoulder and torso accent fins.
  for(const s of [-1,1]){
    const fin=box(torso,"Shoulder fin "+s,[.16,.8,.28],[s*.76,3.05,-.48],mats.dark);
    fin.rotation.z=-s*.18;
    box(torso,"Fin light "+s,[.07,.55,.05],[s*.76,3.05,-.64],mats.cyan);
  }
  root.userData.arms=arms; root.userData.legs=legs; root.userData.torso=torso;
  root.userData.setConversion=(p)=>{
    const q=THREE.MathUtils.clamp(p,0,1);
    arms.forEach((a,i)=>{const s=i===0?-1:1;a.rotation.z=-s*q*1.25;a.rotation.x=q*.38;});
    legs.forEach((l,i)=>{const s=i===0?-1:1;l.rotation.x=-q*1.12;l.rotation.z=s*q*.1;});
    torso.rotation.z=Math.sin(q*Math.PI)*.07;
    root.scale.set(1-q*.25,1-q*.2,1-q*.25);
    root.position.y=q*.16;
  };
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return root;
}
