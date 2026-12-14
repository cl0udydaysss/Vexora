{
 "name": "Thunderstorm",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\u26c8\ufe0f",
 "color": "#2a2a3a",
 "description": "Heavy rain, rolling thunder, lightning strikes that can hit NPCs, and dark storm clouds.",
 "settings": {
  "sky": {
   "time": 14,
   "cover": 0.95,
   "storm": 0.85,
   "fog": 0.6
  }
 },
 "script": "\nconst N=4000, pos=new Float32Array(N*6); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3));\nconst rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x9ab0c8,transparent:true,opacity:.45})); rain.frustumCulled=false; api.addObject(rain);\nconst drops=[]; for(let i=0;i<N;i++) drops.push([api.rand(-25,25),api.rand(0,22),api.rand(-25,25)]);\nlet next=4; api.onUpdate(dt=>{ const h=api.head();\n for(let i=0;i<N;i++){ const d=drops[i]; d[1]-=dt*16; if(d[1]<0){ d[1]+=22; d[0]=api.rand(-25,25); d[2]=api.rand(-25,25); } const x=h.x+d[0], y=d[1], z=h.z+d[2]; pos[i*6]=x; pos[i*6+1]=y; pos[i*6+2]=z; pos[i*6+3]=x+.03; pos[i*6+4]=y+.35; pos[i*6+5]=z+.01; }\n g.attributes.position.needsUpdate=true;\n next-=dt; if(next<=0){ next=api.rand(5,14); api.setSky({flash:1.5}); setTimeout(()=>api.sound('thunder',null,1.2),api.rand(200,1500));\n   if(Math.random()<.35){ const ns=api.npcs().filter(n=>n.alive); const t=ns.length?api.pick(ns):null; const p=t? t.p[0].clone(): api.V3(h.x+api.rand(-30,30),0,h.z+api.rand(-30,30)); const top=p.clone(); top.y=60; api.tracer(top,p,'#e8f0ff',.08,.25); api.explode(p,.6,3); } }\n});\n"
}