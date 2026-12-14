{
 "name": "Shooting Range Pro",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udfaf",
 "color": "#5a1a1a",
 "description": "Self-resetting dummies on the range, steel plates, a 60-second kill challenge (press K) and a live score.",
 "statics": [
  {
   "pos": [
    -12,
    0,
    -58
   ],
   "size": [
    0.6,
    0.6,
    0.05
   ],
   "color": "#d8d8d0",
   "material": "metal"
  },
  {
   "pos": [
    -8,
    0,
    -58
   ],
   "size": [
    0.6,
    0.6,
    0.05
   ],
   "color": "#d8d8d0",
   "material": "metal"
  },
  {
   "pos": [
    8,
    0,
    -58
   ],
   "size": [
    0.6,
    0.6,
    0.05
   ],
   "color": "#d8d8d0",
   "material": "metal"
  },
  {
   "pos": [
    12,
    0,
    -58
   ],
   "size": [
    0.6,
    0.6,
    0.05
   ],
   "color": "#d8d8d0",
   "material": "metal"
  }
 ],
 "spawns": [
  {
   "id": "npc_dummy_0",
   "pos": [
    -9,
    0,
    -40
   ],
   "yaw": 0
  },
  {
   "id": "npc_dummy_1",
   "pos": [
    9,
    0,
    -40
   ],
   "yaw": 0
  }
 ],
 "script": "\nlet score=0, chal=0, best=0; const spots=[[-13.5,-45],[-9,-40],[-4.5,-46],[0,-46],[4.5,-46],[9,-40],[13.5,-45]];\napi.onKill(npc=>{ if(npc.cfg.dummy){ score++; if(chal>0) api.toast('+1  ('+score+')',800); const id=npc.def.id; const p=npc.root.clone(); setTimeout(()=>{ if(npc.remove) npc.remove(); const s=api.pick(spots); api.spawnNPC(id,[s[0],0,s[1]],0); },2500); } });\napi.keybind('KeyK',()=>{ chal=60; score=0; api.toast('CHALLENGE: kill as many dummies as you can in 60s!',3000); for(const s of spots) api.spawnNPC(api.pick(['npc_dummy_0','npc_dummy_1']),[s[0],0,s[1]],0); });\napi.onUpdate(dt=>{ if(chal>0){ chal-=dt; if(chal<=0){ best=Math.max(best,score); api.toast('TIME! Score '+score+' \u2014 best '+best,5000); } } });\napi.toast('Shooting Range Pro \u2014 K starts the 60s challenge');\n"
}