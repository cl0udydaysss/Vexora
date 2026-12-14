{
 "name": "Gravity Gun",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udf00",
 "color": "#5a3a0a",
 "description": "Zero-point energy manipulator: pull props or ragdolls from 20 m, carry them, and blast them at 35 m/s.",
 "items": [
  {
   "id": "gg_gravgun",
   "name": "Gravity Gun",
   "type": "tool",
   "cat": "Gravity Gun",
   "mass": 3,
   "onUseOnly": true,
   "tool": {
    "kind": "custom"
   },
   "model": [
    {
     "s": "box",
     "d": [
      0.1,
      0.1,
      0.3
     ],
     "p": [
      0,
      0.07,
      -0.05
     ],
     "c": "#d8761a",
     "m": 0.6,
     "ro": 0.35
    },
    {
     "s": "box",
     "d": [
      0.06,
      0.12,
      0.06
     ],
     "p": [
      0,
      -0.02,
      0.05
     ],
     "c": "#222",
     "m": 0.2,
     "ro": 0.6,
     "r": [
      0.3,
      0,
      0
     ]
    },
    {
     "s": "cylz",
     "d": [
      0.05,
      0.07,
      0.1
     ],
     "p": [
      0,
      0.07,
      -0.25
     ],
     "c": "#333",
     "m": 0.9,
     "ro": 0.3
    },
    {
     "s": "box",
     "d": [
      0.012,
      0.012,
      0.14
     ],
     "p": [
      0.04,
      0.11,
      -0.33
     ],
     "c": "#333",
     "m": 0.9,
     "ro": 0.3,
     "r": [
      0,
      0.3,
      0
     ]
    },
    {
     "s": "box",
     "d": [
      0.012,
      0.012,
      0.14
     ],
     "p": [
      -0.04,
      0.11,
      -0.33
     ],
     "c": "#333",
     "m": 0.9,
     "ro": 0.3,
     "r": [
      0,
      -0.3,
      0
     ]
    },
    {
     "s": "box",
     "d": [
      0.012,
      0.012,
      0.14
     ],
     "p": [
      0,
      0.02,
      -0.33
     ],
     "c": "#333",
     "m": 0.9,
     "ro": 0.3,
     "r": [
      0.3,
      0,
      0
     ]
    },
    {
     "s": "sph",
     "d": [
      0.03
     ],
     "p": [
      0,
      0.07,
      -0.31
     ],
     "c": "#ffd27a",
     "m": 0,
     "ro": 0.1,
     "e": "#ffb040",
     "ei": 5
    },
    {
     "s": "cyl",
     "d": [
      0.012,
      0.012,
      0.14
     ],
     "p": [
      0.06,
      0.07,
      -0.05
     ],
     "c": "#ffb040",
     "m": 0,
     "ro": 0.2,
     "e": "#ffb040",
     "ei": 2,
     "r": [
      1.5707963267948966,
      0,
      0
     ]
    }
   ],
   "onUse": "if(!ctx.pressed) return; const api=ctx.api; const G=api.G; G._gg=G._gg||{}; const a=api.aimFrom(ctx.hand); const cur=G._gg.obj;\nif(cur){ if(cur.npc){ cur.npc.pin[cur.idx]=null; cur.npc.ragT=3; for(let i=0;i<cur.npc.p.length;i++) cur.npc.impulse(i,a.d.clone().multiplyScalar(30)); } else { cur.item.frozen=false; cur.item.vel.copy(a.d).multiplyScalar(35/Math.max(1,Math.sqrt(cur.item.mass)/2)); cur.item.av.set(api.rand(-8,8),api.rand(-8,8),api.rand(-8,8)); cur.item.thrownBy=api.player; } G._gg.obj=null; api.sound('laser',a.o,1); api.tracer(a.o,a.o.clone().addScaledVector(a.d,6),'#ffb040',.03,.15); return; }\nconst h=api.cast(a.o,a.d,20); if(!h){ api.sound('empty',a.o,.6); return; }\nif(h.kind==='npc'){ h.npc.goRagdoll(999); const idx=h.bone.b; h.npc.pin[idx]=h.npc.p[idx].clone(); G._gg.obj={npc:h.npc,idx}; } else if(h.kind==='prop'){ G._gg.obj={item:h.item}; } else return; G._gg.hand=ctx.hand; api.sound('buzz',a.o,.6);"
  }
 ],
 "script": "\napi.onUpdate(dt=>{ const G=api.G; const s=G._gg; if(!s||!s.obj) return; const a=api.aimFrom(s.hand); const tgt=a.o.clone().addScaledVector(a.d,2.4);\n if(s.obj.npc){ const n=s.obj.npc; if(!api.npcs().includes(n)){ s.obj=null; return; } n.pin[s.obj.idx].copy(tgt); }\n else { const it=s.obj.item; if(it.dead){ s.obj=null; return; } const d=tgt.sub(it.pos); it.vel.copy(d.multiplyScalar(12)); it.av.multiplyScalar(.9); it.sleep=0; }\n if(Math.random()<.4) api.sparks(a.o.clone().addScaledVector(a.d,.5),1,'#ffb040'); });\napi.toast('Gravity Gun ready \u2014 find it in the Gravity Gun category');\n"
}