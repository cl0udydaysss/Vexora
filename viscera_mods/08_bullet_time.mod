{
 "name": "Bullet Time",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\u23f1\ufe0f",
 "color": "#1a3a5a",
 "description": "Automatic slow-motion kill cams on headshots and dismemberments, plus B for ultra slow-mo (8%).",
 "script": "\nlet kc=0, ultra=false;\napi.onKill((npc,cause)=>{ if(cause && (cause.headshot || cause.sever || (cause.bone && cause.bone.n==='head'))){ kc=1.6; api.setTimeScale(0.12); } });\napi.onHit(info=>{ if(info.npc && info.dmg>120 && kc<=0){ kc=.8; api.setTimeScale(0.2); } });\napi.keybind('KeyB',()=>{ ultra=!ultra; api.setTimeScale(ultra?0.08:1); api.toast(ultra?'ULTRA SLOW-MO':'Normal speed'); });\napi.onUpdate(dt=>{ if(kc>0){ kc-=dt/Math.max(api.G.timeScale,.05)*0.5; if(kc<=0 && !ultra) api.setTimeScale(1); } });\napi.onFire(info=>{ if(api.G.timeScale<0.5 && info.shooter===api.player){ const e=info.muzzle.clone().addScaledVector(info.dir,40); api.tracer(info.muzzle,e,'#9fd8ff',.004,.6); } });\napi.toast('Bullet Time loaded \u2014 B for ultra slow-mo');\n"
}