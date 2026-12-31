(window.VRPG=window.VRPG||{}).deadorbit=function(Pt,tp){const{window:yr,document:vn,navigator:ah,addEventListener:Sr,removeEventListener:py,requestAnimationFrame:my,cancelAnimationFrame:gy,setTimeout:ea,setInterval:np,AudioContext:Ay,webkitAudioContext:vy,location:Ey,confirm:My,self:oh}=tp,ta=yr.localStorage;Pt.html(`
*{box-sizing:border-box}.gb{margin:0;height:100%;overflow:hidden;background:#000;font-family:system-ui,Segoe UI,Arial,sans-serif;color:#dfe8f0}
canvas{display:block}
#menu{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(ellipse at 50% 30%,#14202e 0%,#04060a 70%);z-index:10;padding:20px;text-align:center}
#menu h1{font-size:64px;letter-spacing:12px;margin:0;color:#e8eef4;text-shadow:0 0 30px #3a7bd5}
#menu .sub{opacity:.65;margin:0 0 10px;letter-spacing:3px;font-size:13px}
#menu input{background:#0c141d;border:1px solid #2a3a4c;color:#fff;padding:10px 14px;border-radius:6px;font-size:16px;text-align:center}
#menu button{background:#1d3a5c;border:1px solid #3d6a9a;color:#fff;padding:11px 22px;border-radius:6px;font-size:15px;cursor:pointer;letter-spacing:2px}
#menu button:hover{background:#2a5282}
.row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
#mstat{min-height:20px;color:#ffb060}
details{max-width:640px;text-align:left;font-size:13px;opacity:.85;background:#0a1018;border:1px solid #1c2836;border-radius:8px;padding:8px 14px}
details b{color:#8fc4ff}
#hud{position:absolute;inset:0;pointer-events:none;z-index:5;display:none}
#bars{position:absolute;left:16px;bottom:16px;font-size:13px;background:rgba(0,0,0,.45);padding:10px 12px;border-radius:8px;min-width:210px}
.bar{display:flex;align-items:center;gap:8px;margin:3px 0}.bar span{width:52px}.bar i{display:block;height:8px;border-radius:4px;background:#333;flex:1;overflow:hidden}.bar i b{display:block;height:100%}
#msgs{position:absolute;top:18px;left:50%;transform:translateX(-50%);text-align:center;font-size:16px;text-shadow:0 1px 4px #000}
#msgs div{margin:4px 0;padding:4px 12px;background:rgba(0,0,0,.45);border-radius:6px}
#msgs .w{color:#ff7060}
#hint{position:absolute;top:56%;left:50%;transform:translateX(-50%);font-size:14px;color:#ffe9a0;text-shadow:0 1px 3px #000}
#xh{position:absolute;top:50%;left:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:rgba(255,255,255,.7)}
#info{position:absolute;right:16px;bottom:16px;font-size:12px;background:rgba(0,0,0,.45);padding:8px 12px;border-radius:8px;text-align:right;white-space:pre}
#code{position:absolute;right:16px;top:16px;font-size:14px;background:rgba(0,0,0,.45);padding:6px 12px;border-radius:8px}
#red{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 40%,rgba(160,0,0,.8));opacity:0}
#dead{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;background:rgba(20,0,0,.7);font-size:40px;letter-spacing:6px;color:#ff5040}
#dead small{font-size:16px;letter-spacing:1px;color:#ddd;margin-top:10px}
#vrb{position:absolute;bottom:0;left:0;right:0;z-index:20}
`,`
<div id="menu">
 <h1>DEAD ORBIT</h1>
 <p class="sub">CLOUD STUDIOS · ZERO-G SURVIVAL · 8 PLANETS · CREW MULTIPLAYER</p>
 <input id="nm" maxlength="14" placeholder="Callsign">
 <div class="row"><button id="bSolo">SOLO</button><button id="bHost">HOST CREW</button></div>
 <div class="row"><input id="jc" maxlength="5" placeholder="ROOM CODE" style="width:150px;text-transform:uppercase"><button id="bJoin">JOIN CREW</button></div>
 <div id="mstat"></div>
 <details><summary>How to play</summary>
 <p>You start on the Earth launch pad. Sit in the <b>pilot seat</b> and press <b>AUTO LAUNCH</b> for the ~2 minute ride to space, or fly it yourself. Explore all 8 planets plus the Moon, Phobos, Io, Europa, Titan and the asteroid belt. Watch your <b>food and water</b>. Debris punches <b>hull breaches</b>: grab a <b>plate + hammer</b> from the storage chests, clip the <b>tether</b> in the airlock, go outside and hammer the plate on (5 hits). Doors slam hard: a hand in the way gets <b>cut off</b> (permanent until you die), and getting caught under a slamming door <b>rips your legs off</b> — you crawl and bleed out.</p>
 <p><b>VR (Quest):</b> in zero-g hold <b>grip and pull your arms back to swim</b>, or grab walls to climb and push off · grab the yellow <b>door handles and slide doors</b> by hand (fling them shut = slam) · grip = grab items · trigger = use item · poke buttons with your hand · left stick = walk when there's gravity · right stick = snap turn · A = jump / push off · B = reel yourself in on the tether · X = unclip tether · left stick click = helmet lamp · bring food/water/tape to your face + trigger · throw by letting go mid-swing.<br>
 <b>Pilot (VR):</b> grab the <b>FLIGHT STICK</b> (right of the seat): push/pull = pitch, tilt = roll, twist = yaw. Grab the <b>THROTTLE</b> lever (left) and slide it forward for speed (all the way back = reverse); its thumbstick = up/down + strafe. A/B = up/down · X = cruise drive · left stick click = flight assist · Y = leave seat. Grabbing a control sits you down.</p>
 <p><b>Desktop:</b> click to lock mouse · WASD walk / swim in zero-g · Space jump / push off · E on a door handle = slide it open / slam it · hold G = grab hold · E = interact / pick up / press · LMB use (swing hammer, eat, place plate) · RMB throw · Q drop · R reel tether · U unclip · F lamp.<br>
 <b>Seated:</b> W/S throttle · mouse + A/D pitch/yaw · Q/E roll · Space/Shift up/down · ←/→ strafe · C cruise · V flight assist · [ ] target · L auto launch · X leave seat.</p>
 </details>
</div>
<div id="hud"><div id="bars"></div><div id="msgs"></div><div id="hint"></div><div id="xh"></div><div id="info"></div><div id="code"></div><div id="red"></div><div id="dead"><div>YOU DIED</div><small id="dcause"></small></div></div>
<div id="vrb"></div>
`),(()=>{var Yo="160",ip=0,lh=1,rp=2,ch=1,sp=2,li=3,Vi=0,on=1,kt=2,Li=0,xr=1,hs=2,hh=3,uh=4,ap=5,$i=100,op=101,lp=102,dh=103,fh=104,cp=200,hp=201,up=202,dp=203,Jo=204,jo=205,fp=206,pp=207,mp=208,gp=209,Ap=210,vp=211,Ep=212,Mp=213,yp=214,Sp=0,xp=1,Tp=2,na=3,wp=4,Rp=5,Cp=6,bp=7,Zo=0,_p=1,Ip=2,Ui=0,Vp=1,Lp=2,Up=3,Dp=4,Pp=5,Bp=6,ph=300,Tr=301,wr=302,Xo=303,$o=304,ia=306,el=1e3,Fn=1001,tl=1002,ln=1003,mh=1004,nl=1005,In=1006,Np=1007,us=1008,Di=1009,Op=1010,Fp=1011,il=1012,gh=1013,Pi=1014,Bi=1015,ds=1016,Ah=1017,vh=1018,er=1020,kp=1021,kn=1023,Gp=1024,zp=1025,tr=1026,Rr=1027,Wp=1028,Eh=1029,Hp=1030,Mh=1031,yh=1033,rl=33776,sl=33777,al=33778,ol=33779,Sh=35840,xh=35841,Th=35842,wh=35843,Rh=36196,Ch=37492,bh=37496,_h=37808,Ih=37809,Vh=37810,Lh=37811,Uh=37812,Dh=37813,Ph=37814,Bh=37815,Nh=37816,Oh=37817,Fh=37818,kh=37819,Gh=37820,zh=37821,ll=36492,Wh=36494,Hh=36495,Qp=36283,Qh=36284,Kh=36285,qh=36286,ra=2300,sa=2301,cl=2302,Yh=2400,Jh=2401,jh=2402,Zh=3e3,nr=3001,Kp=3200,qp=3201,Xh=0,Yp=1,Vn="",Jt="srgb",ci="srgb-linear",hl="display-p3",aa="display-p3-linear",oa="linear",wt="srgb",la="rec709",ca="p3",Cr=7680,$h=519,Jp=512,jp=513,Zp=514,eu=515,Xp=516,$p=517,em=518,tm=519,ul=35044,tu="300 es",dl=1035,hi=2e3,ha=2001,br=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fl=Math.PI/180,ua=180/Math.PI;function Ni(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function tn(e,t,n){return Math.max(t,Math.min(n,e))}function nm(e,t){return(e%t+t)%t}function pl(e,t,n){return(1-n)*e+n*t}function nu(e){return(e&e-1)===0&&e!==0}function ml(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ui(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function mt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var de=class Pf{constructor(t=0,n=0){Pf.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class Bf{constructor(t,n,i,r,s,o,a,l,c){Bf.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],v=i[8],g=r[0],m=r[3],f=r[6],A=r[1],M=r[4],C=r[7],L=r[2],T=r[5],I=r[8];return s[0]=o*g+a*A+l*L,s[3]=o*m+a*M+l*T,s[6]=o*f+a*C+l*I,s[1]=c*g+u*A+h*L,s[4]=c*m+u*M+h*T,s[7]=c*f+u*C+h*I,s[2]=d*g+p*A+v*L,s[5]=d*m+p*M+v*T,s[8]=d*f+p*C+v*I,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,v=n*h+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=h*g,t[1]=(r*c-u*i)*g,t[2]=(a*i-r*o)*g,t[3]=d*g,t[4]=(u*n-r*l)*g,t[5]=(r*s-a*n)*g,t[6]=p*g,t[7]=(i*l-c*n)*g,t[8]=(o*n-i*s)*g,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(gl.makeScale(t,n)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,n){return this.premultiply(gl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new $e;function iu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function da(e){return vn.createElementNS("http://www.w3.org/1999/xhtml",e)}function im(){const e=da("canvas");return e.style.display="block",e}var ru={};function fs(e){e in ru||(ru[e]=!0,console.warn(e))}var su=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),au=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fa={[ci]:{transfer:oa,primaries:la,toReference:e=>e,fromReference:e=>e},[Jt]:{transfer:wt,primaries:la,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[aa]:{transfer:oa,primaries:ca,toReference:e=>e.applyMatrix3(au),fromReference:e=>e.applyMatrix3(su)},[hl]:{transfer:wt,primaries:ca,toReference:e=>e.convertSRGBToLinear().applyMatrix3(au),fromReference:e=>e.applyMatrix3(su).convertLinearToSRGB()}},rm=new Set([ci,aa]),ft={enabled:!0,_workingColorSpace:ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!rm.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;const i=fa[t].toReference,r=fa[n].fromReference;return r(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return fa[e].primaries},getTransfer:function(e){return e===Vn?oa:fa[e].transfer}};function _r(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Al(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ir,ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ir===void 0&&(Ir=da("canvas")),Ir.width=e.width,Ir.height=e.height;const n=Ir.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ir}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=_r(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_r(t[n]/255)*255):t[n]=_r(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,lu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ni(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(vl(i[s].image)):r.push(vl(i[s]))}else r=vl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ou.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,Jn=class Ko extends br{constructor(t=Ko.DEFAULT_IMAGE,n=Ko.DEFAULT_MAPPING,i=Fn,r=Fn,s=In,o=us,a=kn,l=Di,c=Ko.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ni(),this.name="",this.source=new lu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===nr?Jt:Vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case el:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case el:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?nr:Zh}set encoding(t){fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===nr?Jt:Vn}};Jn.DEFAULT_IMAGE=null,Jn.DEFAULT_MAPPING=ph,Jn.DEFAULT_ANISOTROPY=1;var Vt=class Nf{constructor(t=0,n=0,i=0,r=1){Nf.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],v=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,C=(p+1)/2,L=(f+1)/2,T=(u+d)/4,I=(h+g)/4,N=(v+m)/4;return M>C&&M>L?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=I/i):C>L?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=T/r,s=N/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=I/s,r=N/s),this.set(i,r,s,n),this}let A=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(h-g)/A,this.z=(d-u)/A,this.w=Math.acos((c+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},om=class extends br{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(fs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===nr?Jt:Vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Jn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new lu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class extends om{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cu=class extends Jn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lm=class extends Jn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rr=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3];const h=r[s+0],d=r[s+1],p=r[s+2],v=r[s+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||a!==h||l!==d||c!==p){let g=1-o;const m=a*h+l*d+c*p+u*v,f=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){const C=Math.sqrt(A),L=Math.atan2(C,m*f);g=Math.sin(g*L)/C,o=Math.sin(o*L)/C}const M=o*f;if(a=a*g+h*M,l=l*g+d*M,c=c*g+p*M,u=u*g+v*M,g===1-o){const C=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=C,l*=C,c*=C,u*=C}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,s){const o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=r[s],h=r[s+1],d=r[s+2],p=r[s+3];return e[t]=o*p+c*u+a*d-l*h,e[t+1]=a*p+c*h+l*u-o*d,e[t+2]=l*p+c*d+o*h-a*u,e[t+3]=c*p-o*u-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,a=Math.sin,l=o(n/2),c=o(i/2),u=o(r/2),h=a(n/2),d=a(i/2),p=a(r/2);switch(s){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-a)*d,this._y=(r-l)*d,this._z=(s-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(c-a)/d,this._x=.25*d,this._y=(i+s)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+s)/d,this._y=.25*d,this._z=(a+c)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(s-i)/d,this._x=(r+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=n*c+s*o+i*l-r*a,this._y=i*c+s*a+r*o-n*l,this._z=r*c+s*l+n*a-i*o,this._w=s*c-n*o-i*a-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,s=this._w;let o=s*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const a=1-o*o;if(a<=Number.EPSILON){const d=1-t;return this._w=d*s+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(a),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=s*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class Of{constructor(t=0,n=0,i=0){Of.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(hu.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new V,hu=new rr,sr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Gn):Gn.fromBufferAttribute(r,s),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}const i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),ma.subVectors(this.max,ps),Vr.subVectors(e.a,ps),Lr.subVectors(e.b,ps),Ur.subVectors(e.c,ps),Oi.subVectors(Lr,Vr),Fi.subVectors(Ur,Lr),ar.subVectors(Vr,Ur);let t=[0,-Oi.z,Oi.y,0,-Fi.z,Fi.y,0,-ar.z,ar.y,Oi.z,0,-Oi.x,Fi.z,0,-Fi.x,ar.z,0,-ar.x,-Oi.y,Oi.x,0,-Fi.y,Fi.x,0,-ar.y,ar.x,0];return!Ml(t,Vr,Lr,Ur,ma)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,Vr,Lr,Ur,ma))?!1:(ga.crossVectors(Oi,Fi),t=[ga.x,ga.y,ga.z],Ml(t,Vr,Lr,Ur,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new V,new V,new V,new V,new V,new V,new V,new V],Gn=new V,pa=new sr,Vr=new V,Lr=new V,Ur=new V,Oi=new V,Fi=new V,ar=new V,ps=new V,ma=new V,ga=new V,or=new V;function Ml(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){or.fromArray(e,s);const a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=t.dot(or),c=n.dot(or),u=i.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var cm=new sr,ms=new V,yl=new V,lr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(yl)),this.expandByPoint(ms.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new V,Sl=new V,Aa=new V,ki=new V,xl=new V,va=new V,Tl=new V,wl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Sl);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Aa),o=ki.dot(this.direction),a=-ki.dot(Aa),l=ki.lengthSq(),c=Math.abs(1-s*s);let u,h,d,p;if(c>0)if(u=s*a-o,h=s*o-a,p=r*c,u>=0)if(h>=-p)if(h<=p){const v=1/c;u*=v,h*=v,d=u*(u+s*h+2*o)+h*(s*u+h+2*a)+l}else h=r,u=Math.max(0,-(s*h+o)),d=-u*u+h*(h+2*a)+l;else h=-r,u=Math.max(0,-(s*h+o)),d=-u*u+h*(h+2*a)+l;else h<=-p?(u=Math.max(0,-(-s*r+o)),h=u>0?-r:Math.min(Math.max(-r,-a),r),d=-u*u+h*(h+2*a)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-a),r),d=h*(h+2*a)+l):(u=Math.max(0,-(s*r+o)),h=u>0?r:Math.min(Math.max(-r,-a),r),d=-u*u+h*(h+2*a)+l);else h=s>0?-r:r,u=Math.max(0,-(s*h+o)),d=-u*u+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sl).addScaledVector(Aa,h),d}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;const s=Math.sqrt(r-i),o=n-s,a=n+s;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,a;const l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,s=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,s=(e.min.y-h.y)*c),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-h.z)*u,a=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,a=(e.min.z-h.z)*u),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){xl.subVectors(t,e),va.subVectors(n,e),Tl.crossVectors(xl,va);let s=this.direction.dot(Tl),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ki.subVectors(this.origin,e);const a=o*this.direction.dot(va.crossVectors(ki,va));if(a<0)return null;const l=o*this.direction.dot(xl.cross(ki));if(l<0||a+l>s)return null;const c=-o*ki.dot(Tl);return c<0?null:this.at(c/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class sh{constructor(t,n,i,r,s,o,a,l,c,u,h,d,p,v,g,m){sh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,u,h,d,p,v,g,m)}set(t,n,i,r,s,o,a,l,c,u,h,d,p,v,g,m){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sh().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/Dr.setFromMatrixColumn(t,0).length(),s=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,p=o*h,v=a*u,g=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+v*c,n[5]=d-g*c,n[9]=-a*l,n[2]=g-d*c,n[6]=v+p*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,v=c*u,g=c*h;n[0]=d+g*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=p*a-v,n[6]=g+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,v=c*u,g=c*h;n[0]=d-g*a,n[4]=-o*h,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*u,n[9]=g-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*u,p=o*h,v=a*u,g=a*h;n[0]=l*u,n[4]=v*c-p,n[8]=d*c+g,n[1]=l*h,n[5]=g*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,v=a*l,g=a*c;n[0]=l*u,n[4]=g-d*h,n[8]=v*h+p,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*h+v,n[10]=d-g*h}else if(t.order==="XZY"){const d=o*l,p=o*c,v=a*l,g=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+g,n[5]=o*u,n[9]=p*h-v,n[2]=v*h-p,n[6]=a*u,n[10]=g*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,n,i){const r=this.elements;return wn.subVectors(t,n),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Gi.crossVectors(i,wn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Gi.crossVectors(i,wn)),Gi.normalize(),Ea.crossVectors(wn,Gi),r[0]=Gi.x,r[4]=Ea.x,r[8]=wn.x,r[1]=Gi.y,r[5]=Ea.y,r[9]=wn.y,r[2]=Gi.z,r[6]=Ea.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],v=i[2],g=i[6],m=i[10],f=i[14],A=i[3],M=i[7],C=i[11],L=i[15],T=r[0],I=r[4],N=r[8],x=r[12],R=r[1],H=r[5],q=r[9],te=r[13],D=r[2],k=r[6],K=r[10],ne=r[14],J=r[3],Y=r[7],$=r[11],ie=r[15];return s[0]=o*T+a*R+l*D+c*J,s[4]=o*I+a*H+l*k+c*Y,s[8]=o*N+a*q+l*K+c*$,s[12]=o*x+a*te+l*ne+c*ie,s[1]=u*T+h*R+d*D+p*J,s[5]=u*I+h*H+d*k+p*Y,s[9]=u*N+h*q+d*K+p*$,s[13]=u*x+h*te+d*ne+p*ie,s[2]=v*T+g*R+m*D+f*J,s[6]=v*I+g*H+m*k+f*Y,s[10]=v*N+g*q+m*K+f*$,s[14]=v*x+g*te+m*ne+f*ie,s[3]=A*T+M*R+C*D+L*J,s[7]=A*I+M*H+C*k+L*Y,s[11]=A*N+M*q+C*K+L*$,s[15]=A*x+M*te+C*ne+L*ie,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*p-i*l*p)+g*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+n*c*h-n*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+f*(-r*a*u-n*l*h+n*a*d+r*o*h-i*o*d+i*l*u)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],A=h*m*c-g*d*c+g*l*p-a*m*p-h*l*f+a*d*f,M=v*d*c-u*m*c-v*l*p+o*m*p+u*l*f-o*d*f,C=u*g*c-v*h*c+v*a*p-o*g*p-u*a*f+o*h*f,L=v*h*l-u*g*l-v*a*d+o*g*d+u*a*m-o*h*m,T=n*A+i*M+r*C+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/T;return t[0]=A*I,t[1]=(g*d*s-h*m*s-g*r*p+i*m*p+h*r*f-i*d*f)*I,t[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*f+i*l*f)*I,t[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*p-i*l*p)*I,t[4]=M*I,t[5]=(u*m*s-v*d*s+v*r*p-n*m*p-u*r*f+n*d*f)*I,t[6]=(v*l*s-o*m*s-v*r*c+n*m*c+o*r*f-n*l*f)*I,t[7]=(o*d*s-u*l*s+u*r*c-n*d*c-o*r*p+n*l*p)*I,t[8]=C*I,t[9]=(v*h*s-u*g*s-v*i*p+n*g*p+u*i*f-n*h*f)*I,t[10]=(o*g*s-v*a*s+v*i*c-n*g*c-o*i*f+n*a*f)*I,t[11]=(u*a*s-o*h*s-u*i*c+n*h*c+o*i*p-n*a*p)*I,t[12]=L*I,t[13]=(u*g*r-v*h*r+v*i*d-n*g*d-u*i*m+n*h*m)*I,t[14]=(v*a*r-o*g*r-v*i*l+n*g*l+o*i*m-n*a*m)*I,t[15]=(o*h*r-u*a*r+u*i*l-n*h*l-o*i*d+n*a*d)*I,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,v=s*h,g=o*u,m=o*h,f=a*h,A=l*c,M=l*u,C=l*h,L=i.x,T=i.y,I=i.z;return r[0]=(1-(g+f))*L,r[1]=(p+C)*L,r[2]=(v-M)*L,r[3]=0,r[4]=(p-C)*T,r[5]=(1-(d+f))*T,r[6]=(m+A)*T,r[7]=0,r[8]=(v+M)*I,r[9]=(m-A)*I,r[10]=(1-(d+g))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=Dr.set(r[0],r[1],r[2]).length();const o=Dr.set(r[4],r[5],r[6]).length(),a=Dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],zn.copy(this);const c=1/s,u=1/o,h=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,n.setFromRotationMatrix(zn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=hi){const l=this.elements,c=2*s/(n-t),u=2*s/(i-r),h=(n+t)/(n-t),d=(i+r)/(i-r);let p,v;if(a===hi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ha)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=hi){const l=this.elements,c=1/(n-t),u=1/(i-r),h=1/(o-s),d=(n+t)*c,p=(i+r)*u;let v,g;if(a===hi)v=(o+s)*h,g=-2*h;else if(a===ha)v=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Dr=new V,zn=new gt,hm=new V(0,0,0),um=new V(1,1,1),Gi=new V,Ea=new V,wn=new V,uu=new gt,du=new rr,Pr=class Ff{constructor(t=0,n=0,i=0,r=Ff.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pr.DEFAULT_ORDER="XYZ";var fu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,pu=new V,Br=new rr,pi=new gt,Ma=new V,gs=new V,fm=new V,pm=new rr,mu=new V(1,0,0),gu=new V(0,1,0),Au=new V(0,0,1),mm={type:"added"},gm={type:"removed"},cn=class qo extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qo.DEFAULT_UP.clone();const t=new V,n=new Pr,i=new rr,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=qo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Br.setFromAxisAngle(t,n),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,n){return Br.setFromAxisAngle(t,n),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,n){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ma.copy(t):Ma.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(gs,Ma,this.up):pi.lookAt(Ma,gs,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Br.setFromRotationMatrix(pi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(mm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(gm)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}};cn.DEFAULT_UP=new V(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new V,mi=new V,Rl=new V,gi=new V,Nr=new V,Or=new V,vu=new V,Cl=new V,bl=new V,_l=new V,ya=!1,As=class Mr{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Wn.subVectors(t,n),r.cross(Wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Wn.subVectors(r,n),mi.subVectors(i,n),Rl.subVectors(t,n);const o=Wn.dot(Wn),a=Wn.dot(mi),l=Wn.dot(Rl),c=mi.dot(mi),u=mi.dot(Rl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(t,n,i,r,s,o,a,l){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),this.getInterpolation(t,n,i,r,s,o,a,l)}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static isFrontFacing(t,n,i,r){return Wn.subVectors(i,n),mi.subVectors(t,n),Wn.cross(mi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Wn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Mr.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,r,s){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),Mr.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}getInterpolation(t,n,i,r,s){return Mr.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return Mr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;Nr.subVectors(r,i),Or.subVectors(s,i),Cl.subVectors(t,i);const l=Nr.dot(Cl),c=Or.dot(Cl);if(l<=0&&c<=0)return n.copy(i);bl.subVectors(t,r);const u=Nr.dot(bl),h=Or.dot(bl);if(u>=0&&h<=u)return n.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Nr,o);_l.subVectors(t,s);const p=Nr.dot(_l),v=Or.dot(_l);if(v>=0&&p<=v)return n.copy(s);const g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(Or,a);const m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return vu.subVectors(s,r),a=(h-u)/(h-u+(p-v)),n.copy(r).addScaledVector(vu,a);const f=1/(m+g+d);return o=g*f,a=d*f,n.copy(i).addScaledVector(Nr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Il(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=nm(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Il(s,r,e+1/3),this.g=Il(s,r,e),this.b=Il(s,r,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const n=Eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=Al(e.r),this.g=Al(e.g),this.b=Al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return ft.fromWorkingColorSpace(rn.copy(this),e),Math.round(tn(rn.r*255,0,255))*65536+Math.round(tn(rn.g*255,0,255))*256+Math.round(tn(rn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(rn.copy(this),t);const n=rn.r,i=rn.g,r=rn.b,s=Math.max(n,i,r),o=Math.min(n,i,r);let a,l;const c=(o+s)/2;if(o===s)a=0,l=0;else{const u=s-o;switch(l=c<=.5?u/(s+o):u/(2-s-o),s){case n:a=(i-r)/u+(i<r?6:0);break;case i:a=(r-n)/u+2;break;case r:a=(n-i)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Jt){ft.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,i=rn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Sa);const n=pl(zi.h,Sa.h,t),i=pl(zi.s,Sa.s,t),r=pl(zi.l,Sa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new qe;qe.NAMES=Eu;var Am=0,Wi=class extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=xr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=jo,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const s=[];for(const o in r){const a=r[o];delete a.metadata,s.push(a)}return s}if(t){const r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new V,xa=new de,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}},Mu=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yu=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ut=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=0,Ln=new gt,Vl=new cn,Fr=new V,Rn=new sr,vs=new sr,jt=new V,zt=class kf extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?yu:Mu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,n,i){return Ln.makeTranslation(t,n,i),this.applyMatrix4(Ln),this}scale(t,n,i){return Ln.makeScale(t,n,i),this.applyMatrix4(Ln),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){const n=[];for(let i=0,r=t.length;i<r;i++){const s=t[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ut(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Rn.min,vs.min),Rn.expandByPoint(jt),jt.addVectors(Rn.max,vs.max),Rn.expandByPoint(jt)):(Rn.expandByPoint(vs.min),Rn.expandByPoint(vs.max))}Rn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)jt.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(jt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(Fr.fromBufferAttribute(t,c),jt.add(Fr)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let R=0;R<a;R++)c[R]=new V,u[R]=new V;const h=new V,d=new V,p=new V,v=new de,g=new de,m=new de,f=new V,A=new V;function M(R,H,q){h.fromArray(r,R*3),d.fromArray(r,H*3),p.fromArray(r,q*3),v.fromArray(o,R*2),g.fromArray(o,H*2),m.fromArray(o,q*2),d.sub(h),p.sub(h),g.sub(v),m.sub(v);const te=1/(g.x*m.y-m.x*g.y);isFinite(te)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(te),A.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(te),c[R].add(f),c[H].add(f),c[q].add(f),u[R].add(A),u[H].add(A),u[q].add(A))}let C=this.groups;C.length===0&&(C=[{start:0,count:i.length}]);for(let R=0,H=C.length;R<H;++R){const q=C[R],te=q.start,D=q.count;for(let k=te,K=te+D;k<K;k+=3)M(i[k+0],i[k+1],i[k+2])}const L=new V,T=new V,I=new V,N=new V;function x(R){I.fromArray(s,R*3),N.copy(I);const H=c[R];L.copy(H),L.sub(I.multiplyScalar(I.dot(H))).normalize(),T.crossVectors(N,H);const te=T.dot(u[R])<0?-1:1;l[R*4]=L.x,l[R*4+1]=L.y,l[R*4+2]=L.z,l[R*4+3]=te}for(let R=0,H=C.length;R<H;++R){const q=C[R],te=q.start,D=q.count;for(let k=te,K=te+D;k<K;k+=3)x(i[k+0]),x(i[k+1]),x(i[k+2])}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,g),o.fromBufferAttribute(n,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)jt.fromBufferAttribute(t,n),jt.normalize(),t.setXYZ(n,jt.x,jt.y,jt.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let f=0;f<u;f++)d[v++]=c[p++]}return new Qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new kf,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new gt,cr=new wl,Ta=new lr,xu=new V,kr=new V,Gr=new V,zr=new V,Ll=new V,wa=new V,Ra=new de,Ca=new de,ba=new de,Tu=new V,wu=new V,Ru=new V,_a=new V,Ia=new V,se=class extends cn{constructor(e=new zt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let a=0,l=r.length;a<l;a++){const c=o[a],u=r[a];c!==0&&(Ll.fromBufferAttribute(u,e),s?wa.addScaledVector(Ll,c):wa.addScaledVector(Ll.sub(t),c))}t.add(wa)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Ta.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ta,xu)===null||cr.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,s=this.material,o=r.index,a=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=h.length;p<v;p++){const g=h[p],m=s[g.materialIndex],f=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=f,C=A;M<C;M+=3){const L=o.getX(M),T=o.getX(M+1),I=o.getX(M+2);i=Va(this,m,e,n,l,c,u,L,T,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const f=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);i=Va(this,s,e,n,l,c,u,f,A,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(s))for(let p=0,v=h.length;p<v;p++){const g=h[p],m=s[g.materialIndex],f=Math.max(g.start,d.start),A=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=f,C=A;M<C;M+=3){const L=M,T=M+1,I=M+2;i=Va(this,m,e,n,l,c,u,L,T,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const f=g,A=g+1,M=g+2;i=Va(this,s,e,n,l,c,u,f,A,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Em(e,t,n,i,r,s,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Vi,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Ia);return c<n.near||c>n.far?null:{distance:c,point:Ia.clone(),object:e}}function Va(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,kr),e.getVertexPosition(l,Gr),e.getVertexPosition(c,zr);const u=Em(e,t,n,i,kr,Gr,zr,_a);if(u){r&&(Ra.fromBufferAttribute(r,a),Ca.fromBufferAttribute(r,l),ba.fromBufferAttribute(r,c),u.uv=As.getInterpolation(_a,kr,Gr,zr,Ra,Ca,ba,new de)),s&&(Ra.fromBufferAttribute(s,a),Ca.fromBufferAttribute(s,l),ba.fromBufferAttribute(s,c),u.uv1=As.getInterpolation(_a,kr,Gr,zr,Ra,Ca,ba,new de),u.uv2=u.uv1),o&&(Tu.fromBufferAttribute(o,a),wu.fromBufferAttribute(o,l),Ru.fromBufferAttribute(o,c),u.normal=As.getInterpolation(_a,kr,Gr,zr,Tu,wu,Ru,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new V,materialIndex:0};As.getNormal(kr,Gr,zr,h.normal),u.face=h}return u}var At=class Gf extends zt{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;v("z","y","x",-1,-1,i,n,t,o,s,0),v("z","y","x",1,-1,i,n,-t,o,s,1),v("x","z","y",1,1,t,i,n,r,o,2),v("x","z","y",1,-1,t,i,-n,r,o,3),v("x","y","z",1,-1,t,n,i,r,s,4),v("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function v(g,m,f,A,M,C,L,T,I,N,x){const R=C/I,H=L/N,q=C/2,te=L/2,D=T/2,k=I+1,K=N+1;let ne=0,J=0;const Y=new V;for(let $=0;$<K;$++){const ie=$*H-te;for(let F=0;F<k;F++){const j=F*R-q;Y[g]=j*A,Y[m]=ie*M,Y[f]=D,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[f]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(F/I),h.push(1-$/N),ne+=1}}for(let $=0;$<N;$++)for(let ie=0;ie<I;ie++){const F=d+ie+k*$,j=d+ie+k*($+1),fe=d+(ie+1)+k*($+1),pe=d+(ie+1)+k*$;l.push(F,j,pe),l.push(j,fe,pe),J+=6}a.addGroup(p,J,x),p+=J,d+=ne}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gf(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function hn(e){const t={};for(let n=0;n<e.length;n++){const i=Wr(e[n]);for(const r in i)t[r]=i[r]}return t}function Mm(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cu(e){return e.getRenderTarget()===null?e.outputColorSpace:ft.workingColorSpace}var ym={clone:Wr,merge:hn},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hr=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bu=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=class extends bu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const a=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/a,t-=s.offsetY*n/l,i*=s.width/a,n*=s.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Qr=1,Tm=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(Hr,Qr,e,t);i.layers=this.layers,this.add(i);const r=new En(Hr,Qr,e,t);r.layers=this.layers,this.add(r);const s=new En(Hr,Qr,e,t);s.layers=this.layers,this.add(s);const o=new En(Hr,Qr,e,t);o.layers=this.layers,this.add(o);const a=new En(Hr,Qr,e,t);a.layers=this.layers,this.add(a);const l=new En(Hr,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,a]=t;for(const l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,a,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_u=class extends Jn{constructor(e,t,n,i,r,s,o,a,l,c){e=e!==void 0?e:[],t=t!==void 0?t:Tr,super(e,t,n,i,r,s,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wm=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(fs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===nr?Jt:Vn),this.texture=new _u(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new At(5,5,5),r=new hr({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Li});r.uniforms.tEquirect.value=t;const s=new se(i,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=In),new Tm(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}},Ul=new V,Rm=new V,Cm=new $e,ur=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ul.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cm.getNormalMatrix(e),i=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new lr,La=new V,Dl=class{constructor(e=new ur,t=new ur,n=new ur,i=new ur,r=new ur,s=new ur){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){const n=this.planes,i=e.elements,r=i[0],s=i[1],o=i[2],a=i[3],l=i[4],c=i[5],u=i[6],h=i[7],d=i[8],p=i[9],v=i[10],g=i[11],m=i[12],f=i[13],A=i[14],M=i[15];if(n[0].setComponents(a-r,h-l,g-d,M-m).normalize(),n[1].setComponents(a+r,h+l,g+d,M+m).normalize(),n[2].setComponents(a+s,h+c,g+p,M+f).normalize(),n[3].setComponents(a-s,h-c,g-p,M-f).normalize(),n[4].setComponents(a-o,h-u,g-v,M-A).normalize(),t===hi)n[5].setComponents(a+o,h+u,g+v,M+A).normalize();else if(t===ha)n[5].setComponents(o,u,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(La.x=i.normal.x>0?e.max.x:e.min.x,La.y=i.normal.y>0?e.max.y:e.min.y,La.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Iu(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function bm(e,t){const n=t.isWebGL2,i=new WeakMap;function r(c,u){const h=c.array,d=c.usage,p=h.byteLength,v=e.createBuffer();e.bindBuffer(u,v),e.bufferData(u,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)g=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,u,h){const d=u.array,p=u._updateRange,v=u.updateRanges;if(e.bindBuffer(h,c),p.count===-1&&v.length===0&&e.bufferSubData(h,0,d),v.length!==0){for(let g=0,m=v.length;g<m;g++){const f=v[g];n?e.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):e.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}p.count!==-1&&(n?e.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):e.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(e.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);if(h===void 0)i.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Hi=class zf extends zt{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=t/a,d=n/l,p=[],v=[],g=[],m=[];for(let f=0;f<u;f++){const A=f*d-o;for(let M=0;M<c;M++){const C=M*h-s;v.push(C,-A,0),g.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){const M=A+c*f,C=A+c*(f+1),L=A+1+c*(f+1),T=A+1+c*f;p.push(M,C,T),p.push(C,L,T)}this.setIndex(p),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zf(t.width,t.height,t.widthSegments,t.heightSegments)}},_m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,A0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,S0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,b0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,F0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,H0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Bg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$g=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,iA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,aA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:_m,alphahash_pars_fragment:Im,alphamap_fragment:Vm,alphamap_pars_fragment:Lm,alphatest_fragment:Um,alphatest_pars_fragment:Dm,aomap_fragment:Pm,aomap_pars_fragment:Bm,batching_pars_vertex:Nm,batching_vertex:Om,begin_vertex:Fm,beginnormal_vertex:km,bsdfs:Gm,iridescence_fragment:zm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Jm,color_pars_vertex:jm,color_vertex:Zm,common:Xm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:r0,colorspace_fragment:s0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:S0,envmap_vertex:u0,fog_vertex:d0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_fragment:A0,lightmap_pars_fragment:v0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:M0,lights_pars_begin:y0,lights_toon_fragment:x0,lights_toon_pars_fragment:T0,lights_phong_fragment:w0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:b0,lights_fragment_begin:_0,lights_fragment_maps:I0,lights_fragment_end:V0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:P0,map_fragment:B0,map_pars_fragment:N0,map_particle_fragment:O0,map_particle_pars_fragment:F0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:G0,morphcolor_vertex:z0,morphnormal_vertex:W0,morphtarget_pars_vertex:H0,morphtarget_vertex:Q0,normal_fragment_begin:K0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:J0,normal_vertex:j0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:rg,project_vertex:sg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:dg,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:Ag,specularmap_fragment:vg,specularmap_pars_fragment:Eg,tonemapping_fragment:Mg,tonemapping_pars_fragment:yg,transmission_fragment:Sg,transmission_pars_fragment:xg,uv_pars_fragment:Tg,uv_pars_vertex:wg,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:bg,background_frag:_g,backgroundCube_vert:Ig,backgroundCube_frag:Vg,cube_vert:Lg,cube_frag:Ug,depth_vert:Dg,depth_frag:Pg,distanceRGBA_vert:Bg,distanceRGBA_frag:Ng,equirect_vert:Og,equirect_frag:Fg,linedashed_vert:kg,linedashed_frag:Gg,meshbasic_vert:zg,meshbasic_frag:Wg,meshlambert_vert:Hg,meshlambert_frag:Qg,meshmatcap_vert:Kg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Jg,meshphong_vert:jg,meshphong_frag:Zg,meshphysical_vert:Xg,meshphysical_frag:$g,meshtoon_vert:eA,meshtoon_frag:tA,points_vert:nA,points_frag:iA,shadow_vert:rA,shadow_frag:sA,sprite_vert:aA,sprite_frag:oA},ae={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},jn={basic:{uniforms:hn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:hn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:hn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:hn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:hn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:hn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:hn([ae.points,ae.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:hn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:hn([ae.common,ae.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:hn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:hn([ae.sprite,ae.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:hn([ae.common,ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:hn([ae.lights,ae.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};jn.physical={uniforms:hn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ua={r:0,b:0,g:0};function lA(e,t,n,i,r,s,o){const a=new qe(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function v(m,f){let A=!1,M=f.isScene===!0?f.background:null;M&&M.isTexture&&(M=(f.backgroundBlurriness>0?n:t).get(M)),M===null?g(a,l):M&&M.isColor&&(g(M,1),A=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||A)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),M&&(M.isCubeTexture||M.mapping===ia)?(u===void 0&&(u=new se(new At(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:Wr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=ft.getTransfer(M.colorSpace)!==wt,(h!==M||d!==M.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,p=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new se(new Hi(2,2),new hr({name:"BackgroundMaterial",uniforms:Wr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ft.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,f){m.getRGB(Ua,Cu(e)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:v}}function cA(e,t,n,i){const r=e.getParameter(e.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function h(D,k,K,ne,J){let Y=!1;if(o){const $=g(ne,K,k);c!==$&&(c=$,p(c.object)),Y=f(D,ne,K,J),Y&&A(D,ne,K,J)}else{const $=k.wireframe===!0;(c.geometry!==ne.id||c.program!==K.id||c.wireframe!==$)&&(c.geometry=ne.id,c.program=K.id,c.wireframe=$,Y=!0)}J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,N(D,k,K,ne),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function d(){return i.isWebGL2?e.createVertexArray():s.createVertexArrayOES()}function p(D){return i.isWebGL2?e.bindVertexArray(D):s.bindVertexArrayOES(D)}function v(D){return i.isWebGL2?e.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function g(D,k,K){const ne=K.wireframe===!0;let J=a[D.id];J===void 0&&(J={},a[D.id]=J);let Y=J[k.id];Y===void 0&&(Y={},J[k.id]=Y);let $=Y[ne];return $===void 0&&($=m(d()),Y[ne]=$),$}function m(D){const k=[],K=[],ne=[];for(let J=0;J<r;J++)k[J]=0,K[J]=0,ne[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:ne,object:D,attributes:{},index:null}}function f(D,k,K,ne){const J=c.attributes,Y=k.attributes;let $=0;const ie=K.getAttributes();for(const F in ie)if(ie[F].location>=0){const fe=J[F];let pe=Y[F];if(pe===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),fe===void 0||fe.attribute!==pe||pe&&fe.data!==pe.data)return!0;$++}return c.attributesNum!==$||c.index!==ne}function A(D,k,K,ne){const J={},Y=k.attributes;let $=0;const ie=K.getAttributes();for(const F in ie)if(ie[F].location>=0){let fe=Y[F];fe===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));const pe={};pe.attribute=fe,fe&&fe.data&&(pe.data=fe.data),J[F]=pe,$++}c.attributes=J,c.attributesNum=$,c.index=ne}function M(){const D=c.newAttributes;for(let k=0,K=D.length;k<K;k++)D[k]=0}function C(D){L(D,0)}function L(D,k){const K=c.newAttributes,ne=c.enabledAttributes,J=c.attributeDivisors;K[D]=1,ne[D]===0&&(e.enableVertexAttribArray(D),ne[D]=1),J[D]!==k&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,k),J[D]=k)}function T(){const D=c.newAttributes,k=c.enabledAttributes;for(let K=0,ne=k.length;K<ne;K++)k[K]!==D[K]&&(e.disableVertexAttribArray(K),k[K]=0)}function I(D,k,K,ne,J,Y,$){$===!0?e.vertexAttribIPointer(D,k,K,J,Y):e.vertexAttribPointer(D,k,K,ne,J,Y)}function N(D,k,K,ne){if(i.isWebGL2===!1&&(D.isInstancedMesh||ne.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const J=ne.attributes,Y=K.getAttributes(),$=k.defaultAttributeValues;for(const ie in Y){const F=Y[ie];if(F.location>=0){let j=J[ie];if(j===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){const fe=j.normalized,pe=j.itemSize,_e=n.get(j);if(_e===void 0)continue;const Ve=_e.buffer,je=_e.type,Le=_e.bytesPerElement,ht=i.isWebGL2===!0&&(je===e.INT||je===e.UNSIGNED_INT||j.gpuType===gh);if(j.isInterleavedBufferAttribute){const O=j.data,gn=O.stride,rt=j.offset;if(O.isInstancedInterleavedBuffer){for(let Te=0;Te<F.locationSize;Te++)L(F.location+Te,O.meshPerAttribute);D.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Te=0;Te<F.locationSize;Te++)C(F.location+Te);e.bindBuffer(e.ARRAY_BUFFER,Ve);for(let Te=0;Te<F.locationSize;Te++)I(F.location+Te,pe/F.locationSize,je,fe,gn*Le,(rt+pe/F.locationSize*Te)*Le,ht)}else{if(j.isInstancedBufferAttribute){for(let O=0;O<F.locationSize;O++)L(F.location+O,j.meshPerAttribute);D.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let O=0;O<F.locationSize;O++)C(F.location+O);e.bindBuffer(e.ARRAY_BUFFER,Ve);for(let O=0;O<F.locationSize;O++)I(F.location+O,pe/F.locationSize,je,fe,pe*Le,pe/F.locationSize*O*Le,ht)}}else if($!==void 0){const fe=$[ie];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(F.location,fe);break;case 3:e.vertexAttrib3fv(F.location,fe);break;case 4:e.vertexAttrib4fv(F.location,fe);break;default:e.vertexAttrib1fv(F.location,fe)}}}}T()}function x(){q();for(const D in a){const k=a[D];for(const K in k){const ne=k[K];for(const J in ne)v(ne[J].object),delete ne[J];delete k[K]}delete a[D]}}function R(D){if(a[D.id]===void 0)return;const k=a[D.id];for(const K in k){const ne=k[K];for(const J in ne)v(ne[J].object),delete ne[J];delete k[K]}delete a[D.id]}function H(D){for(const k in a){const K=a[k];if(K[D.id]===void 0)continue;const ne=K[D.id];for(const J in ne)v(ne[J].object),delete ne[J];delete K[D.id]}}function q(){te(),u=!0,c!==l&&(c=l,p(c.object))}function te(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:te,dispose:x,releaseStatesOfGeometry:R,releaseStatesOfProgram:H,initAttributes:M,enableAttribute:C,disableUnusedAttributes:T}}function hA(e,t,n,i){const r=i.isWebGL2;let s;function o(u){s=u}function a(u,h){e.drawArrays(s,u,h),n.update(h,s,1)}function l(u,h,d){if(d===0)return;let p,v;if(r)p=e,v="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](s,u,h,d),n.update(h,s,d)}function c(u,h,d){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<d;v++)this.render(u[v],h[v]);else{p.multiDrawArraysWEBGL(s,u,0,h,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];n.update(v,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function uA(e,t,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,C=o||t.has("OES_texture_float"),L=M&&C,T=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:A,vertexTextures:M,floatFragmentTextures:C,floatVertexTextures:L,maxSamples:T}}function dA(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new ur,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,f=e.get(h);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{const A=s?0:i,M=A*4;let C=f.clippingState||null;l.value=C,C=u(v,d,M,p);for(let L=0;L!==M;++L)C[L]=n[L];f.clippingState=C,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const f=p+g*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,C=p;M!==g;++M,C+=4)o.copy(h[M]).applyMatrix4(A,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function fA(e){let t=new WeakMap;function n(o,a){return a===Xo?o.mapping=Tr:a===$o&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xo||a===$o)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wm(l.height/2);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var pA=class extends bu{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kr=4,Vu=[.125,.215,.35,.446,.526,.582],fr=20,Pl=new pA,Lu=new qe,Bl=null,Nl=0,Ol=0,pr=(1+Math.sqrt(5))/2,qr=1/pr,Uu=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,pr,qr),new V(0,pr,-qr),new V(qr,0,pr),new V(-qr,0,pr),new V(pr,qr,0),new V(-pr,qr,0)],Du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Bl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Nl,Ol),e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:ds,format:kn,colorSpace:ci,depthBuffer:!1},i=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mA(r)),this._blurMaterial=gA(r,e,t)}return i}_compileMaterial(e){const t=new se(this._lodPlanes[0],e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,n,i){const o=new En(90,1,t,n),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Lu),c.toneMapping=Ui,c.autoClear=!1;const d=new pt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new se(new At,d);let v=!1;const g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(Lu),v=!0);for(let m=0;m<6;m++){const f=m%3;f===0?(o.up.set(0,a[m],0),o.lookAt(l[m],0,0)):f===1?(o.up.set(0,0,a[m]),o.lookAt(0,l[m],0)):(o.up.set(0,a[m],0),o.lookAt(0,0,l[m]));const A=this._cubeSize;Da(i,f*A,m>2?A:0,A,A),c.setRenderTarget(i),v&&c.render(p,o),c.render(e,o)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Tr||e.mapping===wr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const a=this._cubeSize;Da(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(s,Pl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),s=Uu[(i-1)%Uu.length];this._blur(e,i-1,i,r,s)}t.autoClear=n}_blur(e,t,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){const a=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new se(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fr-1),v=r/p,g=isFinite(r)?1+Math.floor(c*v):fr;g>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fr}`);const m=[];let f=0;for(let T=0;T<fr;++T){const I=T/v,N=Math.exp(-I*I/2);m.push(N),T===0?f+=N:T<g&&(f+=2*N)}for(let T=0;T<m.length;T++)m[T]=m[T]/f;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:A}=this;h.dTheta.value=p,h.mipInt.value=A-n;const M=this._sizeLods[i],C=3*M*(i>A-Kr?i-A+Kr:0),L=4*(this._cubeSize-M);Da(t,C,L,3*M,2*M),a.setRenderTarget(t),a.render(u,Pl)}};function mA(e){const t=[],n=[],i=[];let r=e;const s=e-Kr+1+Vu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-Kr?l=Vu[o-e+Kr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,v=6,g=3,m=2,f=1,A=new Float32Array(g*v*p),M=new Float32Array(m*v*p),C=new Float32Array(f*v*p);for(let T=0;T<p;T++){const I=T%3*2/3-1,N=T>2?0:-1,x=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];A.set(x,g*v*T),M.set(d,m*v*T);const R=[T,T,T,T,T,T];C.set(R,f*v*T)}const L=new zt;L.setAttribute("position",new Qt(A,g)),L.setAttribute("uv",new Qt(M,m)),L.setAttribute("faceIndex",new Qt(C,f)),t.push(L),r>Kr&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Pu(e,t,n){const i=new ir(e,t,n);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Da(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function gA(e,t,n){const i=new Float32Array(fr),r=new V(0,1,0);return new hr({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bu(){return new hr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Nu(){return new hr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function AA(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Xo||l===$o,u=l===Tr||l===wr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return n===null&&(n=new Du(e)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){n===null&&(n=new Du(e));const d=c?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function vA(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function EA(e,t,n,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(h){const d=h.attributes;for(const v in d)t.update(d[v],e.ARRAY_BUFFER);const p=h.morphAttributes;for(const v in p){const g=p[v];for(let m=0,f=g.length;m<f;m++)t.update(g[m],e.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,v=h.attributes.position;let g=0;if(p!==null){const A=p.array;g=p.version;for(let M=0,C=A.length;M<C;M+=3){const L=A[M+0],T=A[M+1],I=A[M+2];d.push(L,T,T,I,I,L)}}else if(v!==void 0){const A=v.array;g=v.version;for(let M=0,C=A.length/3-1;M<C;M+=3){const L=M+0,T=M+1,I=M+2;d.push(L,T,T,I,I,L)}}else return;const m=new(iu(d)?yu:Mu)(d,1);m.version=g;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function MA(e,t,n,i){const r=i.isWebGL2;let s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,v){e.drawElements(s,v,a,p*l),n.update(v,s,1)}function h(p,v,g){if(g===0)return;let m,f;if(r)m=e,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](s,v,a,p*l,g),n.update(v,s,g)}function d(p,v,g){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/l,v[f]);else{m.multiDrawElementsWEBGL(s,v,0,a,p,0,g);let f=0;for(let A=0;A<g;A++)f+=v[A];n.update(f,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function yA(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function SA(e,t){return e[0]-t[0]}function xA(e,t){return Math.abs(t[1])-Math.abs(e[1])}function TA(e,t,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new Vt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0;let g=s.get(u);if(g===void 0||g.count!==v){let A=function(){te.dispose(),s.delete(u),u.removeEventListener("dispose",A)};g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,C=u.morphAttributes.normal!==void 0,L=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],I=u.morphAttributes.normal||[],N=u.morphAttributes.color||[];let x=0;M===!0&&(x=1),C===!0&&(x=2),L===!0&&(x=3);let R=u.attributes.position.count*x,H=1;R>t.maxTextureSize&&(H=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const q=new Float32Array(R*H*4*v),te=new cu(q,R,H,v);te.type=Bi,te.needsUpdate=!0;const D=x*4;for(let k=0;k<v;k++){const K=T[k],ne=I[k],J=N[k],Y=R*H*4*k;for(let $=0;$<K.count;$++){const ie=$*D;M===!0&&(o.fromBufferAttribute(K,$),q[Y+ie+0]=o.x,q[Y+ie+1]=o.y,q[Y+ie+2]=o.z,q[Y+ie+3]=0),C===!0&&(o.fromBufferAttribute(ne,$),q[Y+ie+4]=o.x,q[Y+ie+5]=o.y,q[Y+ie+6]=o.z,q[Y+ie+7]=0),L===!0&&(o.fromBufferAttribute(J,$),q[Y+ie+8]=o.x,q[Y+ie+9]=o.y,q[Y+ie+10]=o.z,q[Y+ie+11]=J.itemSize===4?o.w:1)}}g={count:v,texture:te,size:new de(R,H)},s.set(u,g),u.addEventListener("dispose",A)}let m=0;for(let A=0;A<d.length;A++)m+=d[A];const f=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(e,"morphTargetBaseInfluence",f),h.getUniforms().setValue(e,"morphTargetInfluences",d),h.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),h.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}else{const p=d===void 0?0:d.length;let v=i[u.id];if(v===void 0||v.length!==p){v=[];for(let M=0;M<p;M++)v[M]=[M,0];i[u.id]=v}for(let M=0;M<p;M++){const C=v[M];C[0]=M,C[1]=d[M]}v.sort(xA);for(let M=0;M<8;M++)M<p&&v[M][1]?(a[M][0]=v[M][0],a[M][1]=v[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(SA);const g=u.morphAttributes.position,m=u.morphAttributes.normal;let f=0;for(let M=0;M<8;M++){const C=a[M],L=C[0],T=C[1];L!==Number.MAX_SAFE_INTEGER&&T?(g&&u.getAttribute("morphTarget"+M)!==g[L]&&u.setAttribute("morphTarget"+M,g[L]),m&&u.getAttribute("morphNormal"+M)!==m[L]&&u.setAttribute("morphNormal"+M,m[L]),r[M]=T,f+=T):(g&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),m&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),r[M]=0)}const A=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(e,"morphTargetBaseInfluence",A),h.getUniforms().setValue(e,"morphTargetInfluences",r)}}return{update:l}}function wA(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Ou=class extends Jn{constructor(e,t,n,i,r,s,o,a,l,c){if(c=c!==void 0?c:tr,c!==tr&&c!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===tr&&(n=Pi),n===void 0&&c===Rr&&(n=er),super(null,i,r,s,o,a,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=a!==void 0?a:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fu=new Jn,ku=new Ou(1,1);ku.compareFunction=eu;var Gu=new cu,zu=new lm,Wu=new _u,Hu=[],Qu=[],Ku=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Yr(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=Hu[r];if(s===void 0&&(s=new Float32Array(r),Hu[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function qt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Pa(e,t){let n=Qu[t];n===void 0&&(n=new Int32Array(t),Qu[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function RA(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function CA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2fv(this.addr,t),qt(n,t)}}function bA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Kt(n,t))return;e.uniform3fv(this.addr,t),qt(n,t)}}function _A(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4fv(this.addr,t),qt(n,t)}}function IA(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qt(n,t)}else{if(Kt(n,i))return;Yu.set(i),e.uniformMatrix2fv(this.addr,!1,Yu),qt(n,i)}}function VA(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qt(n,t)}else{if(Kt(n,i))return;qu.set(i),e.uniformMatrix3fv(this.addr,!1,qu),qt(n,i)}}function LA(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qt(n,t)}else{if(Kt(n,i))return;Ku.set(i),e.uniformMatrix4fv(this.addr,!1,Ku),qt(n,i)}}function UA(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function DA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2iv(this.addr,t),qt(n,t)}}function PA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Kt(n,t))return;e.uniform3iv(this.addr,t),qt(n,t)}}function BA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4iv(this.addr,t),qt(n,t)}}function NA(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function OA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2uiv(this.addr,t),qt(n,t)}}function FA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Kt(n,t))return;e.uniform3uiv(this.addr,t),qt(n,t)}}function kA(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4uiv(this.addr,t),qt(n,t)}}function GA(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);const s=this.type===e.SAMPLER_2D_SHADOW?ku:Fu;n.setTexture2D(t||s,r)}function zA(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||zu,r)}function WA(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Wu,r)}function HA(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Gu,r)}function QA(e){switch(e){case 5126:return RA;case 35664:return CA;case 35665:return bA;case 35666:return _A;case 35674:return IA;case 35675:return VA;case 35676:return LA;case 5124:case 35670:return UA;case 35667:case 35671:return DA;case 35668:case 35672:return PA;case 35669:case 35673:return BA;case 5125:return NA;case 36294:return OA;case 36295:return FA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return GA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return HA}}function KA(e,t){e.uniform1fv(this.addr,t)}function qA(e,t){const n=Yr(t,this.size,2);e.uniform2fv(this.addr,n)}function YA(e,t){const n=Yr(t,this.size,3);e.uniform3fv(this.addr,n)}function JA(e,t){const n=Yr(t,this.size,4);e.uniform4fv(this.addr,n)}function jA(e,t){const n=Yr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ZA(e,t){const n=Yr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function XA(e,t){const n=Yr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $A(e,t){e.uniform1iv(this.addr,t)}function ev(e,t){e.uniform2iv(this.addr,t)}function tv(e,t){e.uniform3iv(this.addr,t)}function nv(e,t){e.uniform4iv(this.addr,t)}function iv(e,t){e.uniform1uiv(this.addr,t)}function rv(e,t){e.uniform2uiv(this.addr,t)}function sv(e,t){e.uniform3uiv(this.addr,t)}function av(e,t){e.uniform4uiv(this.addr,t)}function ov(e,t,n){const i=this.cache,r=t.length,s=Pa(n,r);Kt(i,s)||(e.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||Fu,s[o])}function lv(e,t,n){const i=this.cache,r=t.length,s=Pa(n,r);Kt(i,s)||(e.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||zu,s[o])}function cv(e,t,n){const i=this.cache,r=t.length,s=Pa(n,r);Kt(i,s)||(e.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||Wu,s[o])}function hv(e,t,n){const i=this.cache,r=t.length,s=Pa(n,r);Kt(i,s)||(e.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||Gu,s[o])}function uv(e){switch(e){case 5126:return KA;case 35664:return qA;case 35665:return YA;case 35666:return JA;case 35674:return jA;case 35675:return ZA;case 35676:return XA;case 5124:case 35670:return $A;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return sv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var dv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=QA(t.type)}},fv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},pv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const o=i[r];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Ju(e,t){e.seq.push(t),e.map[t.id]=t}function mv(e,t,n){const i=e.name,r=i.length;for(kl.lastIndex=0;;){const s=kl.exec(i),o=kl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ju(n,c===void 0?new dv(a,e,t):new fv(a,e,t));break}else{let h=n.map[a];h===void 0&&(h=new pv(a),Ju(n,h)),n=h}}}var Ba=class{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);mv(r,s,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){const o=t[r],a=n[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const s=e[i];s.id in t&&n.push(s)}return n}};function ju(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var gv=37297,Av=0;function vv(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function Ev(e){const t=ft.getPrimaries(ft.workingColorSpace),n=ft.getPrimaries(e);let i;switch(t===n?i="":t===ca&&n===la?i="LinearDisplayP3ToLinearSRGB":t===la&&n===ca&&(i="LinearSRGBToLinearDisplayP3"),e){case ci:case aa:return[i,"LinearTransferOETF"];case Jt:case hl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Zu(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+vv(e.getShaderSource(t),o)}else return r}function Mv(e,t){const n=Ev(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function yv(e,t){let n;switch(t){case Vp:n="Linear";break;case Lp:n="Reinhard";break;case Up:n="OptimizedCineon";break;case Dp:n="ACESFilmic";break;case Bp:n="AgX";break;case Pp:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Sv(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Jr).join(`
`)}function xv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Jr).join(`
`)}function Tv(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function wv(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Jr(e){return e!==""}function Xu(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(e){return e.replace(Rv,bv)}var Cv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function bv(e,t){let n=Ge[t];if(n===void 0){const i=Cv.get(t);if(i!==void 0)n=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gl(n)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(e){return e.replace(_v,Iv)}function Iv(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function td(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vv(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===sp?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Tr:case wr:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uv(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function Dv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Zo:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case Ip:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Bv(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Vv(n),c=Lv(n),u=Uv(n),h=Dv(n),d=Pv(n),p=n.isWebGL2?"":Sv(n),v=xv(n),g=Tv(s),m=r.createProgram();let f,A,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jr).join(`
`),f.length>0&&(f+=`
`),A=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jr).join(`
`),A.length>0&&(A+=`
`)):(f=[td(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),A=[p,td(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ui?"#define TONE_MAPPING":"",n.toneMapping!==Ui?Ge.tonemapping_pars_fragment:"",n.toneMapping!==Ui?yv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Mv("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Gl(o),o=Xu(o,n),o=$u(o,n),a=Gl(a),a=Xu(a,n),a=$u(a,n),o=ed(o),a=ed(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,A=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);const C=M+f+o,L=M+A+a,T=ju(r,r.VERTEX_SHADER,C),I=ju(r,r.FRAGMENT_SHADER,L);r.attachShader(m,T),r.attachShader(m,I),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function N(q){if(e.debug.checkShaderErrors){const te=r.getProgramInfoLog(m).trim(),D=r.getShaderInfoLog(T).trim(),k=r.getShaderInfoLog(I).trim();let K=!0,ne=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(K=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,m,T,I);else{const J=Zu(r,T,"vertex"),Y=Zu(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+te+`
`+J+`
`+Y)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(D===""||k==="")&&(ne=!1);ne&&(q.diagnostics={runnable:K,programLog:te,vertexShader:{log:D,prefix:f},fragmentShader:{log:k,prefix:A}})}r.deleteShader(T),r.deleteShader(I),x=new Ba(r,m),R=wv(r,m)}let x;this.getUniforms=function(){return x===void 0&&N(this),x};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let H=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(m,gv)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=I,this}var Nv=0,Ov=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fv(e),t.set(e,n)),n}},Fv=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function kv(e,t,n,i,r,s,o){const a=new fu,l=new Ov,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return x===0?"uv":`uv${x}`}function m(x,R,H,q,te){const D=q.fog,k=te.geometry,K=x.isMeshStandardMaterial?q.environment:null,ne=(x.isMeshStandardMaterial?n:t).get(x.envMap||K),J=ne&&ne.mapping===ia?ne.image.height:null,Y=v[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ie=$!==void 0?$.length:0;let F=0;k.morphAttributes.position!==void 0&&(F=1),k.morphAttributes.normal!==void 0&&(F=2),k.morphAttributes.color!==void 0&&(F=3);let j,fe,pe,_e;if(Y){const An=jn[Y];j=An.vertexShader,fe=An.fragmentShader}else j=x.vertexShader,fe=x.fragmentShader,l.update(x),pe=l.getVertexShaderID(x),_e=l.getFragmentShaderID(x);const Ve=e.getRenderTarget(),je=te.isInstancedMesh===!0,Le=te.isBatchedMesh===!0,ht=!!x.map,O=!!x.matcap,gn=!!ne,rt=!!x.aoMap,Te=!!x.lightMap,be=!!x.bumpMap,ze=!!x.normalMap,et=!!x.displacementMap,Ye=!!x.emissiveMap,_=!!x.metalnessMap,y=!!x.roughnessMap,z=x.anisotropy>0,re=x.clearcoat>0,Z=x.iridescence>0,ee=x.sheen>0,Re=x.transmission>0,he=z&&!!x.anisotropyMap,Ae=re&&!!x.clearcoatMap,xe=re&&!!x.clearcoatNormalMap,We=re&&!!x.clearcoatRoughnessMap,X=Z&&!!x.iridescenceMap,Ht=Z&&!!x.iridescenceThicknessMap,Ze=ee&&!!x.sheenColorMap,Ne=ee&&!!x.sheenRoughnessMap,Ee=!!x.specularMap,Me=!!x.specularColorMap,Xe=!!x.specularIntensityMap,Mt=Re&&!!x.transmissionMap,st=Re&&!!x.thicknessMap,yt=!!x.gradientMap,le=!!x.alphaMap,U=x.alphaTest>0,ce=!!x.alphaHash,ue=!!x.extensions,Ie=!!k.attributes.uv1,we=!!k.attributes.uv2,St=!!k.attributes.uv3;let _t=Ui;return x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(_t=e.toneMapping),{isWebGL2:u,shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:fe,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Le,instancing:je,instancingColor:je&&te.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ve===null?e.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ci,map:ht,matcap:O,envMap:gn,envMapMode:gn&&ne.mapping,envMapCubeUVHeight:J,aoMap:rt,lightMap:Te,bumpMap:be,normalMap:ze,displacementMap:d&&et,emissiveMap:Ye,normalMapObjectSpace:ze&&x.normalMapType===Yp,normalMapTangentSpace:ze&&x.normalMapType===Xh,metalnessMap:_,roughnessMap:y,anisotropy:z,anisotropyMap:he,clearcoat:re,clearcoatMap:Ae,clearcoatNormalMap:xe,clearcoatRoughnessMap:We,iridescence:Z,iridescenceMap:X,iridescenceThicknessMap:Ht,sheen:ee,sheenColorMap:Ze,sheenRoughnessMap:Ne,specularMap:Ee,specularColorMap:Me,specularIntensityMap:Xe,transmission:Re,transmissionMap:Mt,thicknessMap:st,gradientMap:yt,opaque:x.transparent===!1&&x.blending===xr,alphaMap:le,alphaTest:U,alphaHash:ce,combine:x.combine,mapUv:ht&&g(x.map.channel),aoMapUv:rt&&g(x.aoMap.channel),lightMapUv:Te&&g(x.lightMap.channel),bumpMapUv:be&&g(x.bumpMap.channel),normalMapUv:ze&&g(x.normalMap.channel),displacementMapUv:et&&g(x.displacementMap.channel),emissiveMapUv:Ye&&g(x.emissiveMap.channel),metalnessMapUv:_&&g(x.metalnessMap.channel),roughnessMapUv:y&&g(x.roughnessMap.channel),anisotropyMapUv:he&&g(x.anisotropyMap.channel),clearcoatMapUv:Ae&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(x.sheenRoughnessMap.channel),specularMapUv:Ee&&g(x.specularMap.channel),specularColorMapUv:Me&&g(x.specularColorMap.channel),specularIntensityMapUv:Xe&&g(x.specularIntensityMap.channel),transmissionMapUv:Mt&&g(x.transmissionMap.channel),thicknessMapUv:st&&g(x.thicknessMap.channel),alphaMapUv:le&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ze||z),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Ie,vertexUv2s:we,vertexUv3s:St,pointsUvs:te.isPoints===!0&&!!k.attributes.uv&&(ht||le),fog:!!D,useFog:x.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:te.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:F,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&H.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,useLegacyLights:e._useLegacyLights,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ue&&x.extensions.derivatives===!0,extensionFragDepth:ue&&x.extensions.fragDepth===!0,extensionDrawBuffers:ue&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ue&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function f(x){const R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(const H in x.defines)R.push(H),R.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(A(R,x),M(R,x),R.push(e.outputColorSpace)),R.push(x.customProgramCacheKey),R.join()}function A(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapCubeUVHeight),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.morphAttributeCount),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbes),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function M(x,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),x.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function C(x){const R=v[x.type];let H;if(R){const q=jn[R];H=ym.clone(q.uniforms)}else H=x.uniforms;return H}function L(x,R){let H;for(let q=0,te=c.length;q<te;q++){const D=c[q];if(D.cacheKey===R){H=D,++H.usedTimes;break}}return H===void 0&&(H=new Bv(e,R,x,s),c.push(H)),H}function T(x){if(--x.usedTimes===0){const R=c.indexOf(x);c[R]=c[c.length-1],c.pop(),x.destroy()}}function I(x){l.remove(x)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:C,acquireProgram:L,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:N}}function Gv(){let e=new WeakMap;function t(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function n(s){e.delete(s)}function i(s,o,a){e.get(s)[o]=a}function r(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:r}}function zv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function nd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function id(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(h,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},e[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=g,f.group=m),t++,f}function a(h,d,p,v,g,m){const f=o(h,d,p,v,g,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):n.push(f)}function l(h,d,p,v,g,m){const f=o(h,d,p,v,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):n.unshift(f)}function c(h,d){n.length>1&&n.sort(h||zv),i.length>1&&i.sort(d||nd),r.length>1&&r.sort(d||nd)}function u(){for(let h=t,d=e.length;h<d;h++){const p=e[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Wv(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new id,e.set(i,[o])):r>=s.length?(o=new id,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hv(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new V,color:new qe};break;case"SpotLight":n={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Qv(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Kv=0;function qv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yv(e,t){const n=new Hv,i=Qv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new V);const s=new V,o=new gt,a=new gt;function l(u,h){let d=0,p=0,v=0;for(let q=0;q<9;q++)r.probe[q].set(0,0,0);let g=0,m=0,f=0,A=0,M=0,C=0,L=0,T=0,I=0,N=0,x=0;u.sort(qv);const R=h===!0?Math.PI:1;for(let q=0,te=u.length;q<te;q++){const D=u[q],k=D.color,K=D.intensity,ne=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=k.r*K*R,p+=k.g*K*R,v+=k.b*K*R;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(D.sh.coefficients[Y],K);x++}else if(D.isDirectionalLight){const Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*R),D.castShadow){const $=D.shadow,ie=i.get(D);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,r.directionalShadow[g]=ie,r.directionalShadowMap[g]=J,r.directionalShadowMatrix[g]=D.shadow.matrix,C++}r.directional[g]=Y,g++}else if(D.isSpotLight){const Y=n.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar(K*R),Y.distance=ne,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,r.spot[f]=Y;const $=D.shadow;if(D.map&&(r.spotLightMap[I]=D.map,I++,$.updateMatrices(D),D.castShadow&&N++),r.spotLightMatrix[f]=$.matrix,D.castShadow){const ie=i.get(D);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,r.spotShadow[f]=ie,r.spotShadowMap[f]=J,T++}f++}else if(D.isRectAreaLight){const Y=n.get(D);Y.color.copy(k).multiplyScalar(K),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),r.rectArea[A]=Y,A++}else if(D.isPointLight){const Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*R),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const $=D.shadow,ie=i.get(D);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,r.pointShadow[m]=ie,r.pointShadowMap[m]=J,r.pointShadowMatrix[m]=D.shadow.matrix,L++}r.point[m]=Y,m++}else if(D.isHemisphereLight){const Y=n.get(D);Y.skyColor.copy(D.color).multiplyScalar(K*R),Y.groundColor.copy(D.groundColor).multiplyScalar(K*R),r.hemi[M]=Y,M++}}A>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=v;const H=r.hash;(H.directionalLength!==g||H.pointLength!==m||H.spotLength!==f||H.rectAreaLength!==A||H.hemiLength!==M||H.numDirectionalShadows!==C||H.numPointShadows!==L||H.numSpotShadows!==T||H.numSpotMaps!==I||H.numLightProbes!==x)&&(r.directional.length=g,r.spot.length=f,r.rectArea.length=A,r.point.length=m,r.hemi.length=M,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=T+I-N,r.spotLightMap.length=I,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=x,H.directionalLength=g,H.pointLength=m,H.spotLength=f,H.rectAreaLength=A,H.hemiLength=M,H.numDirectionalShadows=C,H.numPointShadows=L,H.numSpotShadows=T,H.numSpotMaps=I,H.numLightProbes=x,r.version=Kv++)}function c(u,h){let d=0,p=0,v=0,g=0,m=0;const f=h.matrixWorldInverse;for(let A=0,M=u.length;A<M;A++){const C=u[A];if(C.isDirectionalLight){const L=r.directional[d];L.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(f),d++}else if(C.isSpotLight){const L=r.spot[v];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(f),L.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(f),v++}else if(C.isRectAreaLight){const L=r.rectArea[g];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(f),a.identity(),o.copy(C.matrixWorld),o.premultiply(f),a.extractRotation(o),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),g++}else if(C.isPointLight){const L=r.point[p];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(f),p++}else if(C.isHemisphereLight){const L=r.hemi[m];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:r}}function rd(e,t){const n=new Yv(e,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(h){i.push(h)}function a(h){r.push(h)}function l(h){n.setup(i,h)}function c(h){n.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jv(e,t){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let l;return a===void 0?(l=new rd(e,t),n.set(s,[l])):o>=a.length?(l=new rd(e,t),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}var jv=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zv=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eE(e,t,n){let i=new Dl;const r=new de,s=new de,o=new Vt,a=new jv({depthPacking:qp}),l=new Zv,c={},u=n.maxTextureSize,h={[Vi]:on,[on]:Vi,[kt]:kt},d=new hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Xv,fragmentShader:$v}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new zt;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new se(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let f=this.type;this.render=function(T,I,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=e.getRenderTarget(),R=e.getActiveCubeFace(),H=e.getActiveMipmapLevel(),q=e.state;q.setBlending(Li),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const te=f!==li&&this.type===li,D=f===li&&this.type!==li;for(let k=0,K=T.length;k<K;k++){const ne=T[k],J=ne.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const Y=J.getFrameExtents();if(r.multiply(Y),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,J.mapSize.y=s.y)),J.map===null||te===!0||D===!0){const ie=this.type!==li?{minFilter:ln,magFilter:ln}:{};J.map!==null&&J.map.dispose(),J.map=new ir(r.x,r.y,ie),J.map.texture.name=ne.name+".shadowMap",J.camera.updateProjectionMatrix()}e.setRenderTarget(J.map),e.clear();const $=J.getViewportCount();for(let ie=0;ie<$;ie++){const F=J.getViewport(ie);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),q.viewport(o),J.updateMatrices(ne,ie),i=J.getFrustum(),C(I,N,J.camera,ne,this.type)}J.isPointLightShadow!==!0&&this.type===li&&A(J,N),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(x,R,H)};function A(T,I){const N=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ir(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(I,null,N,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(I,null,N,p,g,null)}function M(T,I,N,x){let R=null;const H=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)R=H;else if(R=N.isPointLight===!0?l:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const q=R.uuid,te=I.uuid;let D=c[q];D===void 0&&(D={},c[q]=D);let k=D[te];k===void 0&&(k=R.clone(),D[te]=k,I.addEventListener("dispose",L)),R=k}if(R.visible=I.visible,R.wireframe=I.wireframe,x===li?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:h[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,N.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const q=e.properties.get(R);q.light=N}return R}function C(T,I,N,x,R){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===li)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);const te=t.update(T),D=T.material;if(Array.isArray(D)){const k=te.groups;for(let K=0,ne=k.length;K<ne;K++){const J=k[K],Y=D[J.materialIndex];if(Y&&Y.visible){const $=M(T,Y,x,R);T.onBeforeShadow(e,T,I,N,te,$,J),e.renderBufferDirect(N,null,te,$,T,J),T.onAfterShadow(e,T,I,N,te,$,J)}}}else if(D.visible){const k=M(T,D,x,R);T.onBeforeShadow(e,T,I,N,te,k,null),e.renderBufferDirect(N,null,te,k,T,null),T.onAfterShadow(e,T,I,N,te,k,null)}}const q=T.children;for(let te=0,D=q.length;te<D;te++)C(q[te],I,N,x,R)}function L(T){T.target.removeEventListener("dispose",L);for(const N in c){const x=c[N],R=T.target.uuid;R in x&&(x[R].dispose(),delete x[R])}}}function tE(e,t,n){const i=n.isWebGL2;function r(){let U=!1;const ce=new Vt;let ue=null;const Ie=new Vt(0,0,0,0);return{setMask:function(we){ue!==we&&!U&&(e.colorMask(we,we,we,we),ue=we)},setLocked:function(we){U=we},setClear:function(we,St,_t,Yt,An){An===!0&&(we*=Yt,St*=Yt,_t*=Yt),ce.set(we,St,_t,Yt),Ie.equals(ce)===!1&&(e.clearColor(we,St,_t,Yt),Ie.copy(ce))},reset:function(){U=!1,ue=null,Ie.set(-1,0,0,0)}}}function s(){let U=!1,ce=null,ue=null,Ie=null;return{setTest:function(we){we?Le(e.DEPTH_TEST):ht(e.DEPTH_TEST)},setMask:function(we){ce!==we&&!U&&(e.depthMask(we),ce=we)},setFunc:function(we){if(ue!==we){switch(we){case Sp:e.depthFunc(e.NEVER);break;case xp:e.depthFunc(e.ALWAYS);break;case Tp:e.depthFunc(e.LESS);break;case na:e.depthFunc(e.LEQUAL);break;case wp:e.depthFunc(e.EQUAL);break;case Rp:e.depthFunc(e.GEQUAL);break;case Cp:e.depthFunc(e.GREATER);break;case bp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=we}},setLocked:function(we){U=we},setClear:function(we){Ie!==we&&(e.clearDepth(we),Ie=we)},reset:function(){U=!1,ce=null,ue=null,Ie=null}}}function o(){let U=!1,ce=null,ue=null,Ie=null,we=null,St=null,_t=null,Yt=null,An=null;return{setTest:function(ot){U||(ot?Le(e.STENCIL_TEST):ht(e.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!U&&(e.stencilMask(ot),ce=ot)},setFunc:function(ot,ai,oi){(ue!==ot||Ie!==ai||we!==oi)&&(e.stencilFunc(ot,ai,oi),ue=ot,Ie=ai,we=oi)},setOp:function(ot,ai,oi){(St!==ot||_t!==ai||Yt!==oi)&&(e.stencilOp(ot,ai,oi),St=ot,_t=ai,Yt=oi)},setLocked:function(ot){U=ot},setClear:function(ot){An!==ot&&(e.clearStencil(ot),An=ot)},reset:function(){U=!1,ce=null,ue=null,Ie=null,we=null,St=null,_t=null,Yt=null,An=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap;let d={},p={},v=new WeakMap,g=[],m=null,f=!1,A=null,M=null,C=null,L=null,T=null,I=null,N=null,x=new qe(0,0,0),R=0,H=!1,q=null,te=null,D=null,k=null,K=null;const ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,Y=0;const $=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),J=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=Y>=2);let ie=null,F={};const j=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),pe=new Vt().fromArray(j),_e=new Vt().fromArray(fe);function Ve(U,ce,ue,Ie){const we=new Uint8Array(4),St=e.createTexture();e.bindTexture(U,St),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let _t=0;_t<ue;_t++)i&&(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)?e.texImage3D(ce,0,e.RGBA,1,1,Ie,0,e.RGBA,e.UNSIGNED_BYTE,we):e.texImage2D(ce+_t,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return St}const je={};je[e.TEXTURE_2D]=Ve(e.TEXTURE_2D,e.TEXTURE_2D,1),je[e.TEXTURE_CUBE_MAP]=Ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(je[e.TEXTURE_2D_ARRAY]=Ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),je[e.TEXTURE_3D]=Ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Le(e.DEPTH_TEST),l.setFunc(na),Ye(!1),_(lh),Le(e.CULL_FACE),ze(Li);function Le(U){d[U]!==!0&&(e.enable(U),d[U]=!0)}function ht(U){d[U]!==!1&&(e.disable(U),d[U]=!1)}function O(U,ce){return p[U]!==ce?(e.bindFramebuffer(U,ce),p[U]=ce,i&&(U===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=ce),U===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=ce)),!0):!1}function gn(U,ce){let ue=g,Ie=!1;if(U)if(ue=v.get(ce),ue===void 0&&(ue=[],v.set(ce,ue)),U.isWebGLMultipleRenderTargets){const we=U.texture;if(ue.length!==we.length||ue[0]!==e.COLOR_ATTACHMENT0){for(let St=0,_t=we.length;St<_t;St++)ue[St]=e.COLOR_ATTACHMENT0+St;ue.length=we.length,Ie=!0}}else ue[0]!==e.COLOR_ATTACHMENT0&&(ue[0]=e.COLOR_ATTACHMENT0,Ie=!0);else ue[0]!==e.BACK&&(ue[0]=e.BACK,Ie=!0);Ie&&(n.isWebGL2?e.drawBuffers(ue):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ue))}function rt(U){return m!==U?(e.useProgram(U),m=U,!0):!1}const Te={[$i]:e.FUNC_ADD,[op]:e.FUNC_SUBTRACT,[lp]:e.FUNC_REVERSE_SUBTRACT};if(i)Te[dh]=e.MIN,Te[fh]=e.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(Te[dh]=U.MIN_EXT,Te[fh]=U.MAX_EXT)}const be={[cp]:e.ZERO,[hp]:e.ONE,[up]:e.SRC_COLOR,[Jo]:e.SRC_ALPHA,[Ap]:e.SRC_ALPHA_SATURATE,[mp]:e.DST_COLOR,[fp]:e.DST_ALPHA,[dp]:e.ONE_MINUS_SRC_COLOR,[jo]:e.ONE_MINUS_SRC_ALPHA,[gp]:e.ONE_MINUS_DST_COLOR,[pp]:e.ONE_MINUS_DST_ALPHA,[vp]:e.CONSTANT_COLOR,[Ep]:e.ONE_MINUS_CONSTANT_COLOR,[Mp]:e.CONSTANT_ALPHA,[yp]:e.ONE_MINUS_CONSTANT_ALPHA};function ze(U,ce,ue,Ie,we,St,_t,Yt,An,ot){if(U===Li){f===!0&&(ht(e.BLEND),f=!1);return}if(f===!1&&(Le(e.BLEND),f=!0),U!==ap){if(U!==A||ot!==H){if((M!==$i||T!==$i)&&(e.blendEquation(e.FUNC_ADD),M=$i,T=$i),ot)switch(U){case xr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hs:e.blendFunc(e.ONE,e.ONE);break;case hh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case uh:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hs:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case hh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case uh:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}C=null,L=null,I=null,N=null,x.set(0,0,0),R=0,A=U,H=ot}return}we=we||ce,St=St||ue,_t=_t||Ie,(ce!==M||we!==T)&&(e.blendEquationSeparate(Te[ce],Te[we]),M=ce,T=we),(ue!==C||Ie!==L||St!==I||_t!==N)&&(e.blendFuncSeparate(be[ue],be[Ie],be[St],be[_t]),C=ue,L=Ie,I=St,N=_t),(Yt.equals(x)===!1||An!==R)&&(e.blendColor(Yt.r,Yt.g,Yt.b,An),x.copy(Yt),R=An),A=U,H=!1}function et(U,ce){U.side===kt?ht(e.CULL_FACE):Le(e.CULL_FACE);let ue=U.side===on;ce&&(ue=!ue),Ye(ue),U.blending===xr&&U.transparent===!1?ze(Li):ze(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const Ie=U.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Le(e.SAMPLE_ALPHA_TO_COVERAGE):ht(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){q!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),q=U)}function _(U){U!==ip?(Le(e.CULL_FACE),U!==te&&(U===lh?e.cullFace(e.BACK):U===rp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ht(e.CULL_FACE),te=U}function y(U){U!==D&&(J&&e.lineWidth(U),D=U)}function z(U,ce,ue){U?(Le(e.POLYGON_OFFSET_FILL),(k!==ce||K!==ue)&&(e.polygonOffset(ce,ue),k=ce,K=ue)):ht(e.POLYGON_OFFSET_FILL)}function re(U){U?Le(e.SCISSOR_TEST):ht(e.SCISSOR_TEST)}function Z(U){U===void 0&&(U=e.TEXTURE0+ne-1),ie!==U&&(e.activeTexture(U),ie=U)}function ee(U,ce,ue){ue===void 0&&(ie===null?ue=e.TEXTURE0+ne-1:ue=ie);let Ie=F[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},F[ue]=Ie),(Ie.type!==U||Ie.texture!==ce)&&(ie!==ue&&(e.activeTexture(ue),ie=ue),e.bindTexture(U,ce||je[U]),Ie.type=U,Ie.texture=ce)}function Re(){const U=F[ie];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{e.compressedTexImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{e.compressedTexImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{e.texSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{e.texSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{e.texStorage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{e.texStorage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{e.texImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{e.texImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xe(U){pe.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),pe.copy(U))}function Mt(U){_e.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),_e.copy(U))}function st(U,ce){let ue=h.get(ce);ue===void 0&&(ue=new WeakMap,h.set(ce,ue));let Ie=ue.get(U);Ie===void 0&&(Ie=e.getUniformBlockIndex(ce,U.name),ue.set(U,Ie))}function yt(U,ce){const Ie=h.get(ce).get(U);u.get(ce)!==Ie&&(e.uniformBlockBinding(ce,Ie,U.__bindingPointIndex),u.set(ce,Ie))}function le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},ie=null,F={},p={},v=new WeakMap,g=[],m=null,f=!1,A=null,M=null,C=null,L=null,T=null,I=null,N=null,x=new qe(0,0,0),R=0,H=!1,q=null,te=null,D=null,k=null,K=null,pe.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Le,disable:ht,bindFramebuffer:O,drawBuffers:gn,useProgram:rt,setBlending:ze,setMaterial:et,setFlipSided:Ye,setCullFace:_,setLineWidth:y,setPolygonOffset:z,setScissorTest:re,activeTexture:Z,bindTexture:ee,unbindTexture:Re,compressedTexImage2D:he,compressedTexImage3D:Ae,texImage2D:Ee,texImage3D:Me,updateUBOMapping:st,uniformBlockBinding:yt,texStorage2D:Ze,texStorage3D:Ne,texSubImage2D:xe,texSubImage3D:We,compressedTexSubImage2D:X,compressedTexSubImage3D:Ht,scissor:Xe,viewport:Mt,reset:le}}function nE(e,t,n,i,r,s,o){const a=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof ah>"u"?!1:/OculusBrowser/g.test(ah.userAgent),u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(_,y){return p?new OffscreenCanvas(_,y):da("canvas")}function g(_,y,z,re){let Z=1;if((_.width>re||_.height>re)&&(Z=re/Math.max(_.width,_.height)),Z<1||y===!0)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap){const ee=y?ml:Math.floor,Re=ee(Z*_.width),he=ee(Z*_.height);h===void 0&&(h=v(Re,he));const Ae=z?v(Re,he):h;return Ae.width=Re,Ae.height=he,Ae.getContext("2d").drawImage(_,0,0,Re,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+Re+"x"+he+")."),Ae}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),_;return _}function m(_){return nu(_.width)&&nu(_.height)}function f(_){return a?!1:_.wrapS!==Fn||_.wrapT!==Fn||_.minFilter!==ln&&_.minFilter!==In}function A(_,y){return _.generateMipmaps&&y&&_.minFilter!==ln&&_.minFilter!==In}function M(_){e.generateMipmap(_)}function C(_,y,z,re,Z=!1){if(a===!1)return y;if(_!==null){if(e[_]!==void 0)return e[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ee=y;if(y===e.RED&&(z===e.FLOAT&&(ee=e.R32F),z===e.HALF_FLOAT&&(ee=e.R16F),z===e.UNSIGNED_BYTE&&(ee=e.R8)),y===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(ee=e.R8UI),z===e.UNSIGNED_SHORT&&(ee=e.R16UI),z===e.UNSIGNED_INT&&(ee=e.R32UI),z===e.BYTE&&(ee=e.R8I),z===e.SHORT&&(ee=e.R16I),z===e.INT&&(ee=e.R32I)),y===e.RG&&(z===e.FLOAT&&(ee=e.RG32F),z===e.HALF_FLOAT&&(ee=e.RG16F),z===e.UNSIGNED_BYTE&&(ee=e.RG8)),y===e.RGBA){const Re=Z?oa:ft.getTransfer(re);z===e.FLOAT&&(ee=e.RGBA32F),z===e.HALF_FLOAT&&(ee=e.RGBA16F),z===e.UNSIGNED_BYTE&&(ee=Re===wt?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ee}function L(_,y,z){return A(_,z)===!0||_.isFramebufferTexture&&_.minFilter!==ln&&_.minFilter!==In?Math.log2(Math.max(y.width,y.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?y.mipmaps.length:1}function T(_){return _===ln||_===mh||_===nl?e.NEAREST:e.LINEAR}function I(_){const y=_.target;y.removeEventListener("dispose",I),x(y),y.isVideoTexture&&u.delete(y)}function N(_){const y=_.target;y.removeEventListener("dispose",N),H(y)}function x(_){const y=i.get(_);if(y.__webglInit===void 0)return;const z=_.source,re=d.get(z);if(re){const Z=re[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(_),Object.keys(re).length===0&&d.delete(z)}i.remove(_)}function R(_){const y=i.get(_);e.deleteTexture(y.__webglTexture);const z=_.source,re=d.get(z);delete re[y.__cacheKey],o.memory.textures--}function H(_){const y=_.texture,z=i.get(_),re=i.get(y);if(re.__webglTexture!==void 0&&(e.deleteTexture(re.__webglTexture),o.memory.textures--),_.depthTexture&&_.depthTexture.dispose(),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(z.__webglFramebuffer[Z]))for(let ee=0;ee<z.__webglFramebuffer[Z].length;ee++)e.deleteFramebuffer(z.__webglFramebuffer[Z][ee]);else e.deleteFramebuffer(z.__webglFramebuffer[Z]);z.__webglDepthbuffer&&e.deleteRenderbuffer(z.__webglDepthbuffer[Z])}else{if(Array.isArray(z.__webglFramebuffer))for(let Z=0;Z<z.__webglFramebuffer.length;Z++)e.deleteFramebuffer(z.__webglFramebuffer[Z]);else e.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&e.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&e.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Z=0;Z<z.__webglColorRenderbuffer.length;Z++)z.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(z.__webglColorRenderbuffer[Z]);z.__webglDepthRenderbuffer&&e.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(_.isWebGLMultipleRenderTargets)for(let Z=0,ee=y.length;Z<ee;Z++){const Re=i.get(y[Z]);Re.__webglTexture&&(e.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(y[Z])}i.remove(y),i.remove(_)}let q=0;function te(){q=0}function D(){const _=q;return _>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+r.maxTextures),q+=1,_}function k(_){const y=[];return y.push(_.wrapS),y.push(_.wrapT),y.push(_.wrapR||0),y.push(_.magFilter),y.push(_.minFilter),y.push(_.anisotropy),y.push(_.internalFormat),y.push(_.format),y.push(_.type),y.push(_.generateMipmaps),y.push(_.premultiplyAlpha),y.push(_.flipY),y.push(_.unpackAlignment),y.push(_.colorSpace),y.join()}function K(_,y){const z=i.get(_);if(_.isVideoTexture&&et(_),_.isRenderTargetTexture===!1&&_.version>0&&z.__version!==_.version){const re=_.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(z,_,y);return}}n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+y)}function ne(_,y){const z=i.get(_);if(_.version>0&&z.__version!==_.version){pe(z,_,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+y)}function J(_,y){const z=i.get(_);if(_.version>0&&z.__version!==_.version){pe(z,_,y);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+y)}function Y(_,y){const z=i.get(_);if(_.version>0&&z.__version!==_.version){_e(z,_,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+y)}const $={[el]:e.REPEAT,[Fn]:e.CLAMP_TO_EDGE,[tl]:e.MIRRORED_REPEAT},ie={[ln]:e.NEAREST,[mh]:e.NEAREST_MIPMAP_NEAREST,[nl]:e.NEAREST_MIPMAP_LINEAR,[In]:e.LINEAR,[Np]:e.LINEAR_MIPMAP_NEAREST,[us]:e.LINEAR_MIPMAP_LINEAR},F={[Jp]:e.NEVER,[tm]:e.ALWAYS,[jp]:e.LESS,[eu]:e.LEQUAL,[Zp]:e.EQUAL,[em]:e.GEQUAL,[Xp]:e.GREATER,[$p]:e.NOTEQUAL};function j(_,y,z){if(z?(e.texParameteri(_,e.TEXTURE_WRAP_S,$[y.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,$[y.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,$[y.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,ie[y.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,ie[y.minFilter])):(e.texParameteri(_,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(_,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(y.wrapS!==Fn||y.wrapT!==Fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(_,e.TEXTURE_MAG_FILTER,T(y.magFilter)),e.texParameteri(_,e.TEXTURE_MIN_FILTER,T(y.minFilter)),y.minFilter!==ln&&y.minFilter!==In&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,F[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const re=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===ln||y.minFilter!==nl&&y.minFilter!==us||y.type===Bi&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===ds&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(e.texParameterf(_,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function fe(_,y){let z=!1;_.__webglInit===void 0&&(_.__webglInit=!0,y.addEventListener("dispose",I));const re=y.source;let Z=d.get(re);Z===void 0&&(Z={},d.set(re,Z));const ee=k(y);if(ee!==_.__cacheKey){Z[ee]===void 0&&(Z[ee]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Z[ee].usedTimes++;const Re=Z[_.__cacheKey];Re!==void 0&&(Z[_.__cacheKey].usedTimes--,Re.usedTimes===0&&R(y)),_.__cacheKey=ee,_.__webglTexture=Z[ee].texture}return z}function pe(_,y,z){let re=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=e.TEXTURE_3D);const Z=fe(_,y),ee=y.source;n.bindTexture(re,_.__webglTexture,e.TEXTURE0+z);const Re=i.get(ee);if(ee.version!==Re.__version||Z===!0){n.activeTexture(e.TEXTURE0+z);const he=ft.getPrimaries(ft.workingColorSpace),Ae=y.colorSpace===Vn?null:ft.getPrimaries(y.colorSpace),xe=y.colorSpace===Vn||he===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const We=f(y)&&m(y.image)===!1;let X=g(y.image,We,!1,r.maxTextureSize);X=Ye(y,X);const Ht=m(X)||a,Ze=s.convert(y.format,y.colorSpace);let Ne=s.convert(y.type),Ee=C(y.internalFormat,Ze,Ne,y.colorSpace,y.isVideoTexture);j(re,y,Ht);let Me;const Xe=y.mipmaps,Mt=a&&y.isVideoTexture!==!0&&Ee!==Rh,st=Re.__version===void 0||Z===!0,yt=L(y,X,Ht);if(y.isDepthTexture)Ee=e.DEPTH_COMPONENT,a?y.type===Bi?Ee=e.DEPTH_COMPONENT32F:y.type===Pi?Ee=e.DEPTH_COMPONENT24:y.type===er?Ee=e.DEPTH24_STENCIL8:Ee=e.DEPTH_COMPONENT16:y.type===Bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===tr&&Ee===e.DEPTH_COMPONENT&&y.type!==il&&y.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Pi,Ne=s.convert(y.type)),y.format===Rr&&Ee===e.DEPTH_COMPONENT&&(Ee=e.DEPTH_STENCIL,y.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=er,Ne=s.convert(y.type))),st&&(Mt?n.texStorage2D(e.TEXTURE_2D,1,Ee,X.width,X.height):n.texImage2D(e.TEXTURE_2D,0,Ee,X.width,X.height,0,Ze,Ne,null));else if(y.isDataTexture)if(Xe.length>0&&Ht){Mt&&st&&n.texStorage2D(e.TEXTURE_2D,yt,Ee,Xe[0].width,Xe[0].height);for(let le=0,U=Xe.length;le<U;le++)Me=Xe[le],Mt?n.texSubImage2D(e.TEXTURE_2D,le,0,0,Me.width,Me.height,Ze,Ne,Me.data):n.texImage2D(e.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Ze,Ne,Me.data);y.generateMipmaps=!1}else Mt?(st&&n.texStorage2D(e.TEXTURE_2D,yt,Ee,X.width,X.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,X.width,X.height,Ze,Ne,X.data)):n.texImage2D(e.TEXTURE_2D,0,Ee,X.width,X.height,0,Ze,Ne,X.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Mt&&st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,yt,Ee,Xe[0].width,Xe[0].height,X.depth);for(let le=0,U=Xe.length;le<U;le++)Me=Xe[le],y.format!==kn?Ze!==null?Mt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,X.depth,Ze,Me.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,Ee,Me.width,Me.height,X.depth,0,Me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,X.depth,Ze,Ne,Me.data):n.texImage3D(e.TEXTURE_2D_ARRAY,le,Ee,Me.width,Me.height,X.depth,0,Ze,Ne,Me.data)}else{Mt&&st&&n.texStorage2D(e.TEXTURE_2D,yt,Ee,Xe[0].width,Xe[0].height);for(let le=0,U=Xe.length;le<U;le++)Me=Xe[le],y.format!==kn?Ze!==null?Mt?n.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,Me.width,Me.height,Ze,Me.data):n.compressedTexImage2D(e.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?n.texSubImage2D(e.TEXTURE_2D,le,0,0,Me.width,Me.height,Ze,Ne,Me.data):n.texImage2D(e.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Ze,Ne,Me.data)}else if(y.isDataArrayTexture)Mt?(st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,yt,Ee,X.width,X.height,X.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,Ze,Ne,X.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ee,X.width,X.height,X.depth,0,Ze,Ne,X.data);else if(y.isData3DTexture)Mt?(st&&n.texStorage3D(e.TEXTURE_3D,yt,Ee,X.width,X.height,X.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,Ze,Ne,X.data)):n.texImage3D(e.TEXTURE_3D,0,Ee,X.width,X.height,X.depth,0,Ze,Ne,X.data);else if(y.isFramebufferTexture){if(st)if(Mt)n.texStorage2D(e.TEXTURE_2D,yt,Ee,X.width,X.height);else{let le=X.width,U=X.height;for(let ce=0;ce<yt;ce++)n.texImage2D(e.TEXTURE_2D,ce,Ee,le,U,0,Ze,Ne,null),le>>=1,U>>=1}}else if(Xe.length>0&&Ht){Mt&&st&&n.texStorage2D(e.TEXTURE_2D,yt,Ee,Xe[0].width,Xe[0].height);for(let le=0,U=Xe.length;le<U;le++)Me=Xe[le],Mt?n.texSubImage2D(e.TEXTURE_2D,le,0,0,Ze,Ne,Me):n.texImage2D(e.TEXTURE_2D,le,Ee,Ze,Ne,Me);y.generateMipmaps=!1}else Mt?(st&&n.texStorage2D(e.TEXTURE_2D,yt,Ee,X.width,X.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ze,Ne,X)):n.texImage2D(e.TEXTURE_2D,0,Ee,Ze,Ne,X);A(y,Ht)&&M(re),Re.__version=ee.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function _e(_,y,z){if(y.image.length!==6)return;const re=fe(_,y),Z=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+z);const ee=i.get(Z);if(Z.version!==ee.__version||re===!0){n.activeTexture(e.TEXTURE0+z);const Re=ft.getPrimaries(ft.workingColorSpace),he=y.colorSpace===Vn?null:ft.getPrimaries(y.colorSpace),Ae=y.colorSpace===Vn||Re===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const xe=y.isCompressedTexture||y.image[0].isCompressedTexture,We=y.image[0]&&y.image[0].isDataTexture,X=[];for(let le=0;le<6;le++)!xe&&!We?X[le]=g(y.image[le],!1,!0,r.maxCubemapSize):X[le]=We?y.image[le].image:y.image[le],X[le]=Ye(y,X[le]);const Ht=X[0],Ze=m(Ht)||a,Ne=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type),Me=C(y.internalFormat,Ne,Ee,y.colorSpace),Xe=a&&y.isVideoTexture!==!0,Mt=ee.__version===void 0||re===!0;let st=L(y,Ht,Ze);j(e.TEXTURE_CUBE_MAP,y,Ze);let yt;if(xe){Xe&&Mt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Me,Ht.width,Ht.height);for(let le=0;le<6;le++){yt=X[le].mipmaps;for(let U=0;U<yt.length;U++){const ce=yt[U];y.format!==kn?Ne!==null?Xe?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U,0,0,ce.width,ce.height,Ne,ce.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U,Me,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U,0,0,ce.width,ce.height,Ne,Ee,ce.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U,Me,ce.width,ce.height,0,Ne,Ee,ce.data)}}}else{yt=y.mipmaps,Xe&&Mt&&(yt.length>0&&st++,n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Me,X[0].width,X[0].height));for(let le=0;le<6;le++)if(We){Xe?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,X[le].width,X[le].height,Ne,Ee,X[le].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Me,X[le].width,X[le].height,0,Ne,Ee,X[le].data);for(let U=0;U<yt.length;U++){const ue=yt[U].image[le].image;Xe?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U+1,0,0,ue.width,ue.height,Ne,Ee,ue.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U+1,Me,ue.width,ue.height,0,Ne,Ee,ue.data)}}else{Xe?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ne,Ee,X[le]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Me,Ne,Ee,X[le]);for(let U=0;U<yt.length;U++){const ce=yt[U];Xe?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U+1,0,0,Ne,Ee,ce.image[le]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,U+1,Me,Ne,Ee,ce.image[le])}}}A(y,Ze)&&M(e.TEXTURE_CUBE_MAP),ee.__version=Z.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function Ve(_,y,z,re,Z,ee){const Re=s.convert(z.format,z.colorSpace),he=s.convert(z.type),Ae=C(z.internalFormat,Re,he,z.colorSpace);if(!i.get(y).__hasExternalTextures){const We=Math.max(1,y.width>>ee),X=Math.max(1,y.height>>ee);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,ee,Ae,We,X,y.depth,0,Re,he,null):n.texImage2D(Z,ee,Ae,We,X,0,Re,he,null)}n.bindFramebuffer(e.FRAMEBUFFER,_),ze(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Z,i.get(z).__webglTexture,0,be(y)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Z,i.get(z).__webglTexture,ee),n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(_,y,z){if(e.bindRenderbuffer(e.RENDERBUFFER,_),y.depthBuffer&&!y.stencilBuffer){let re=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(z||ze(y)){const Z=y.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Bi?re=e.DEPTH_COMPONENT32F:Z.type===Pi&&(re=e.DEPTH_COMPONENT24));const ee=be(y);ze(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,re,y.width,y.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,re,y.width,y.height)}else e.renderbufferStorage(e.RENDERBUFFER,re,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,_)}else if(y.depthBuffer&&y.stencilBuffer){const re=be(y);z&&ze(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,e.DEPTH24_STENCIL8,y.width,y.height):ze(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,e.DEPTH24_STENCIL8,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,_)}else{const re=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let Z=0;Z<re.length;Z++){const ee=re[Z],Re=s.convert(ee.format,ee.colorSpace),he=s.convert(ee.type),Ae=C(ee.internalFormat,Re,he,ee.colorSpace),xe=be(y);z&&ze(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,Ae,y.width,y.height):ze(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe,Ae,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Le(_,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,_),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const re=i.get(y.depthTexture).__webglTexture,Z=be(y);if(y.depthTexture.format===tr)ze(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(y.depthTexture.format===Rr)ze(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ht(_){const y=i.get(_),z=_.isWebGLCubeRenderTarget===!0;if(_.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Le(y.__webglFramebuffer,_)}else if(z){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]=e.createRenderbuffer(),je(y.__webglDepthbuffer[re],_,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=e.createRenderbuffer(),je(y.__webglDepthbuffer,_,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function O(_,y,z){const re=i.get(_);y!==void 0&&Ve(re.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&ht(_)}function gn(_){const y=_.texture,z=i.get(_),re=i.get(y);_.addEventListener("dispose",N),_.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=y.version,o.memory.textures++);const Z=_.isWebGLCubeRenderTarget===!0,ee=_.isWebGLMultipleRenderTargets===!0,Re=m(_)||a;if(Z){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let Ae=0;Ae<y.mipmaps.length;Ae++)z.__webglFramebuffer[he][Ae]=e.createFramebuffer()}else z.__webglFramebuffer[he]=e.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)z.__webglFramebuffer[he]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ee)if(r.drawBuffers){const he=_.texture;for(let Ae=0,xe=he.length;Ae<xe;Ae++){const We=i.get(he[Ae]);We.__webglTexture===void 0&&(We.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&_.samples>0&&ze(_)===!1){const he=ee?y:[y];z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Ae=0;Ae<he.length;Ae++){const xe=he[Ae];z.__webglColorRenderbuffer[Ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Ae]);const We=s.convert(xe.format,xe.colorSpace),X=s.convert(xe.type),Ht=C(xe.internalFormat,We,X,xe.colorSpace,_.isXRRenderTarget===!0),Ze=be(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze,Ht,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,z.__webglColorRenderbuffer[Ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),je(z.__webglDepthRenderbuffer,_,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),j(e.TEXTURE_CUBE_MAP,y,Re);for(let he=0;he<6;he++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)Ve(z.__webglFramebuffer[he][Ae],_,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae);else Ve(z.__webglFramebuffer[he],_,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);A(y,Re)&&M(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ee){const he=_.texture;for(let Ae=0,xe=he.length;Ae<xe;Ae++){const We=he[Ae],X=i.get(We);n.bindTexture(e.TEXTURE_2D,X.__webglTexture),j(e.TEXTURE_2D,We,Re),Ve(z.__webglFramebuffer,_,We,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,0),A(We,Re)&&M(e.TEXTURE_2D)}n.unbindTexture()}else{let he=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(a?he=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(he,re.__webglTexture),j(he,y,Re),a&&y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)Ve(z.__webglFramebuffer[Ae],_,y,e.COLOR_ATTACHMENT0,he,Ae);else Ve(z.__webglFramebuffer,_,y,e.COLOR_ATTACHMENT0,he,0);A(y,Re)&&M(he),n.unbindTexture()}_.depthBuffer&&ht(_)}function rt(_){const y=m(_)||a,z=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let re=0,Z=z.length;re<Z;re++){const ee=z[re];if(A(ee,y)){const Re=_.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,he=i.get(ee).__webglTexture;n.bindTexture(Re,he),M(Re),n.unbindTexture()}}}function Te(_){if(a&&_.samples>0&&ze(_)===!1){const y=_.isWebGLMultipleRenderTargets?_.texture:[_.texture],z=_.width,re=_.height;let Z=e.COLOR_BUFFER_BIT;const ee=[],Re=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(_),Ae=_.isWebGLMultipleRenderTargets===!0;if(Ae)for(let xe=0;xe<y.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){ee.push(e.COLOR_ATTACHMENT0+xe),_.depthBuffer&&ee.push(Re);const We=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if(We===!1&&(_.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),Ae&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[xe]),We===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Re]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Re])),Ae){const X=i.get(y[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,z,re,0,0,z,re,Z,e.NEAREST),c&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ee)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ae)for(let xe=0;xe<y.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,he.__webglColorRenderbuffer[xe]);const We=i.get(y[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,We,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function be(_){return Math.min(r.maxSamples,_.samples)}function ze(_){const y=i.get(_);return a&&_.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function et(_){const y=o.render.frame;u.get(_)!==y&&(u.set(_,y),_.update())}function Ye(_,y){const z=_.colorSpace,re=_.format,Z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||_.format===dl||z!==ci&&z!==Vn&&(ft.getTransfer(z)===wt?a===!1?t.has("EXT_sRGB")===!0&&re===kn?(_.format=dl,_.minFilter=In,_.generateMipmaps=!1):y=ou.sRGBToLinear(y):(re!==kn||Z!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}this.allocateTextureUnit=D,this.resetTextureUnits=te,this.setTexture2D=K,this.setTexture2DArray=ne,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=O,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=ze}function iE(e,t,n){const i=n.isWebGL2;function r(s,o=Vn){let a;const l=ft.getTransfer(o);if(s===Di)return e.UNSIGNED_BYTE;if(s===Ah)return e.UNSIGNED_SHORT_4_4_4_4;if(s===vh)return e.UNSIGNED_SHORT_5_5_5_1;if(s===Op)return e.BYTE;if(s===Fp)return e.SHORT;if(s===il)return e.UNSIGNED_SHORT;if(s===gh)return e.INT;if(s===Pi)return e.UNSIGNED_INT;if(s===Bi)return e.FLOAT;if(s===ds)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===kp)return e.ALPHA;if(s===kn)return e.RGBA;if(s===Gp)return e.LUMINANCE;if(s===zp)return e.LUMINANCE_ALPHA;if(s===tr)return e.DEPTH_COMPONENT;if(s===Rr)return e.DEPTH_STENCIL;if(s===dl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Wp)return e.RED;if(s===Eh)return e.RED_INTEGER;if(s===Hp)return e.RG;if(s===Mh)return e.RG_INTEGER;if(s===yh)return e.RGBA_INTEGER;if(s===rl||s===sl||s===al||s===ol)if(l===wt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===rl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===rl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ol)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Sh||s===xh||s===Th||s===wh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Th)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Rh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Ch||s===bh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Ch)return l===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===bh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===_h||s===Ih||s===Vh||s===Lh||s===Uh||s===Dh||s===Ph||s===Bh||s===Nh||s===Oh||s===Fh||s===kh||s===Gh||s===zh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===_h)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ih)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Lh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Uh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ph)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Bh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Nh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Oh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Fh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===kh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Gh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ll||s===Wh||s===Hh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===ll)return l===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Wh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Qp||s===Qh||s===Kh||s===qh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===ll)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Qh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Kh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===qh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===er?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[s]!==void 0?e[s]:null}return{convert:r}}var rE=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sE={type:"move"},zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null;const o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},aE=class extends br{constructor(e,t){super();const n=this;let i=null,r=1,s=null,o="local-floor",a=1,l=null,c=null,u=null,h=null,d=null,p=null;const v=t.getContextAttributes();let g=null,m=null;const f=[],A=[],M=new de;let C=null;const L=new En;L.layers.enable(1),L.viewport=new Vt;const T=new En;T.layers.enable(2),T.viewport=new Vt;const I=[L,T],N=new rE;N.layers.enable(1),N.layers.enable(2);let x=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let j=f[F];return j===void 0&&(j=new zl,f[F]=j),j.getTargetRaySpace()},this.getControllerGrip=function(F){let j=f[F];return j===void 0&&(j=new zl,f[F]=j),j.getGripSpace()},this.getHand=function(F){let j=f[F];return j===void 0&&(j=new zl,f[F]=j),j.getHandSpace()};function H(F){const j=A.indexOf(F.inputSource);if(j===-1)return;const fe=f[j];fe!==void 0&&(fe.update(F.inputSource,F.frame,l||s),fe.dispatchEvent({type:F.type,data:F.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",te);for(let F=0;F<f.length;F++){const j=A[F];j!==null&&(A[F]=null,f[F].disconnect(j))}x=null,R=null,e.setRenderTarget(g),d=null,h=null,u=null,i=null,m=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const j={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new ir(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let j=null,fe=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?Rr:tr,fe=v.stencil?er:Pi);const _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(_e),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),m=new ir(h.textureWidth,h.textureHeight,{format:kn,type:Di,depthTexture:new Ou(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});const Ve=e.properties.get(m);Ve.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(a),l=null,s=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function te(F){for(let j=0;j<F.removed.length;j++){const fe=F.removed[j],pe=A.indexOf(fe);pe>=0&&(A[pe]=null,f[pe].disconnect(fe))}for(let j=0;j<F.added.length;j++){const fe=F.added[j];let pe=A.indexOf(fe);if(pe===-1){for(let Ve=0;Ve<f.length;Ve++)if(Ve>=A.length){A.push(fe),pe=Ve;break}else if(A[Ve]===null){A[Ve]=fe,pe=Ve;break}if(pe===-1)break}const _e=f[pe];_e&&_e.connect(fe)}}const D=new V,k=new V;function K(F,j,fe){D.setFromMatrixPosition(j.matrixWorld),k.setFromMatrixPosition(fe.matrixWorld);const pe=D.distanceTo(k),_e=j.projectionMatrix.elements,Ve=fe.projectionMatrix.elements,je=_e[14]/(_e[10]-1),Le=_e[14]/(_e[10]+1),ht=(_e[9]+1)/_e[5],O=(_e[9]-1)/_e[5],gn=(_e[8]-1)/_e[0],rt=(Ve[8]+1)/Ve[0],Te=je*gn,be=je*rt,ze=pe/(-gn+rt),et=ze*-gn;j.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(et),F.translateZ(ze),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();const Ye=je+ze,_=Le+ze,y=Te-et,z=be+(pe-et),re=ht*Le/_*Ye,Z=O*Le/_*Ye;F.projectionMatrix.makePerspective(y,z,re,Z,Ye,_),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function ne(F,j){j===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(j.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;N.near=T.near=L.near=F.near,N.far=T.far=L.far=F.far,(x!==N.near||R!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),x=N.near,R=N.far);const j=F.parent,fe=N.cameras;ne(N,j);for(let pe=0;pe<fe.length;pe++)ne(fe[pe],j);fe.length===2?K(N,L,T):N.projectionMatrix.copy(L.projectionMatrix),J(F,N,j)};function J(F,j,fe){fe===null?F.matrix.copy(j.matrixWorld):(F.matrix.copy(fe.matrixWorld),F.matrix.invert(),F.matrix.multiply(j.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ua*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return a},this.setFoveation=function(F){a=F,h!==null&&(h.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)};let Y=null;function $(F,j){if(c=j.getViewerPose(l||s),p=j,c!==null){const fe=c.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let pe=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,pe=!0);for(let _e=0;_e<fe.length;_e++){const Ve=fe[_e];let je=null;if(d!==null)je=d.getViewport(Ve);else{const ht=u.getViewSubImage(h,Ve);je=ht.viewport,_e===0&&(e.setRenderTargetTextures(m,ht.colorTexture,h.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(m))}let Le=I[_e];Le===void 0&&(Le=new En,Le.layers.enable(_e),Le.viewport=new Vt,I[_e]=Le),Le.matrix.fromArray(Ve.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ve.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(je.x,je.y,je.width,je.height),_e===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),pe===!0&&N.cameras.push(Le)}}for(let fe=0;fe<f.length;fe++){const pe=A[fe],_e=f[fe];pe!==null&&_e!==void 0&&_e.update(pe,j,l||s)}Y&&Y(F,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}const ie=new Iu;ie.setAnimationLoop($),this.setAnimationLoop=function(F){Y=F},this.dispose=function(){}}};function oE(e,t){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Cu(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,A,M,C){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,C)):f.isMeshMatcapMaterial?(s(m,f),v(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===on&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===on&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const A=t.get(f).envMap;if(A&&(m.envMap.value=A,m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const M=e._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*M,n(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=M*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===on&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lE(e,t,n,i){let r={},s={},o=[];const a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,M){const C=M.program;i.uniformBlockBinding(A,C)}function c(A,M){let C=r[A.id];C===void 0&&(v(A),C=u(A),r[A.id]=C,A.addEventListener("dispose",m));const L=M.program;i.updateUBOMapping(A,L);const T=t.render.frame;s[A.id]!==T&&(d(A),s[A.id]=T)}function u(A){const M=h();A.__bindingPointIndex=M;const C=e.createBuffer(),L=A.__size,T=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,L,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,C),C}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const M=r[A.id],C=A.uniforms,L=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let T=0,I=C.length;T<I;T++){const N=Array.isArray(C[T])?C[T]:[C[T]];for(let x=0,R=N.length;x<R;x++){const H=N[x];if(p(H,T,x,L)===!0){const q=H.__offset,te=Array.isArray(H.value)?H.value:[H.value];let D=0;for(let k=0;k<te.length;k++){const K=te[k],ne=g(K);typeof K=="number"||typeof K=="boolean"?(H.__data[0]=K,e.bufferSubData(e.UNIFORM_BUFFER,q+D,H.__data)):K.isMatrix3?(H.__data[0]=K.elements[0],H.__data[1]=K.elements[1],H.__data[2]=K.elements[2],H.__data[3]=0,H.__data[4]=K.elements[3],H.__data[5]=K.elements[4],H.__data[6]=K.elements[5],H.__data[7]=0,H.__data[8]=K.elements[6],H.__data[9]=K.elements[7],H.__data[10]=K.elements[8],H.__data[11]=0):(K.toArray(H.__data,D),D+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,H.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(A,M,C,L){const T=A.value,I=M+"_"+C;if(L[I]===void 0)return typeof T=="number"||typeof T=="boolean"?L[I]=T:L[I]=T.clone(),!0;{const N=L[I];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return L[I]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function v(A){const M=A.uniforms;let C=0;const L=16;for(let I=0,N=M.length;I<N;I++){const x=Array.isArray(M[I])?M[I]:[M[I]];for(let R=0,H=x.length;R<H;R++){const q=x[R],te=Array.isArray(q.value)?q.value:[q.value];for(let D=0,k=te.length;D<k;D++){const K=te[D],ne=g(K),J=C%L;J!==0&&L-J<ne.boundary&&(C+=L-J),q.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=C,C+=ne.storage}}}const T=C%L;return T>0&&(C+=L-T),A.__size=C,A.__cache={},this}function g(A){const M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){const M=A.target;M.removeEventListener("dispose",m);const C=o.indexOf(M.__bindingPointIndex);o.splice(C,1),e.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const A in r)e.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var sd=class{constructor(e={}){const{canvas:t=im(),context:n=null,depth:i=!0,stencil:r=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=s;const d=new Uint32Array(4),p=new Int32Array(4);let v=null,g=null;const m=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=Ui,this.toneMappingExposure=1;const A=this;let M=!1,C=0,L=0,T=null,I=-1,N=null;const x=new Vt,R=new Vt;let H=null;const q=new qe(0);let te=0,D=t.width,k=t.height,K=1,ne=null,J=null;const Y=new Vt(0,0,D,k),$=new Vt(0,0,D,k);let ie=!1;const F=new Dl;let j=!1,fe=!1,pe=null;const _e=new gt,Ve=new de,je=new V,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return T===null?K:1}let O=n;function gn(S,P){for(let W=0;W<S.length;W++){const Q=S[W],G=t.getContext(Q,P);if(G!==null)return G}return null}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",U,!1),O===null){const P=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&P.shift(),O=gn(P,S),O===null)throw gn(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let rt,Te,be,ze,et,Ye,_,y,z,re,Z,ee,Re,he,Ae,xe,We,X,Ht,Ze,Ne,Ee,Me,Xe;function Mt(){rt=new vA(O),Te=new uA(O,rt,e),rt.init(Te),Ee=new iE(O,rt,Te),be=new tE(O,rt,Te),ze=new yA(O),et=new Gv,Ye=new nE(O,rt,be,et,Te,Ee,ze),_=new fA(A),y=new AA(A),z=new bm(O,Te),Me=new cA(O,rt,z,Te),re=new EA(O,z,ze,Me),Z=new wA(O,re,z,ze),Ht=new TA(O,Te,Ye),xe=new dA(et),ee=new kv(A,_,y,rt,Te,Me,xe),Re=new oE(A,et),he=new Wv,Ae=new Jv(rt,Te),X=new lA(A,_,y,be,Z,h,a),We=new eE(A,Z,Te),Xe=new lE(O,ze,Te,be),Ze=new hA(O,rt,ze,Te),Ne=new MA(O,rt,ze,Te),ze.programs=ee.programs,A.capabilities=Te,A.extensions=rt,A.properties=et,A.renderLists=he,A.shadowMap=We,A.state=be,A.info=ze}Mt();const st=new aE(A,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(D,k,!1))},this.getSize=function(S){return S.set(D,k)},this.setSize=function(S,P,W=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,k=P,t.width=Math.floor(S*K),t.height=Math.floor(P*K),W===!0&&(t.style.width=S+"px",t.style.height=P+"px"),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(D*K,k*K).floor()},this.setDrawingBufferSize=function(S,P,W){D=S,k=P,K=W,t.width=Math.floor(S*W),t.height=Math.floor(P*W),this.setViewport(0,0,S,P)},this.getCurrentViewport=function(S){return S.copy(x)},this.getViewport=function(S){return S.copy(Y)},this.setViewport=function(S,P,W,Q){S.isVector4?Y.set(S.x,S.y,S.z,S.w):Y.set(S,P,W,Q),be.viewport(x.copy(Y).multiplyScalar(K).floor())},this.getScissor=function(S){return S.copy($)},this.setScissor=function(S,P,W,Q){S.isVector4?$.set(S.x,S.y,S.z,S.w):$.set(S,P,W,Q),be.scissor(R.copy($).multiplyScalar(K).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(S){be.setScissorTest(ie=S)},this.setOpaqueSort=function(S){ne=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(S=!0,P=!0,W=!0){let Q=0;if(S){let G=!1;if(T!==null){const me=T.texture.format;G=me===yh||me===Mh||me===Eh}if(G){const me=T.texture.type,Se=me===Di||me===Pi||me===il||me===er||me===Ah||me===vh,Ce=X.getClearColor(),Ue=X.getClearAlpha(),Ke=Ce.r,Oe=Ce.g,ke=Ce.b;Se?(d[0]=Ke,d[1]=Oe,d[2]=ke,d[3]=Ue,O.clearBufferuiv(O.COLOR,0,d)):(p[0]=Ke,p[1]=Oe,p[2]=ke,p[3]=Ue,O.clearBufferiv(O.COLOR,0,p))}else Q|=O.COLOR_BUFFER_BIT}P&&(Q|=O.DEPTH_BUFFER_BIT),W&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",U,!1),he.dispose(),Ae.dispose(),et.dispose(),_.dispose(),y.dispose(),Z.dispose(),Me.dispose(),Xe.dispose(),ee.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yt),st.removeEventListener("sessionend",An),pe&&(pe.dispose(),pe=null),ot.stop()};function yt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=ze.autoReset,P=We.enabled,W=We.autoUpdate,Q=We.needsUpdate,G=We.type;Mt(),ze.autoReset=S,We.enabled=P,We.autoUpdate=W,We.needsUpdate=Q,We.type=G}function U(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ce(S){const P=S.target;P.removeEventListener("dispose",ce),ue(P)}function ue(S){Ie(S),et.remove(S)}function Ie(S){const P=et.get(S).programs;P!==void 0&&(P.forEach(function(W){ee.releaseProgram(W)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,W,Q,G,me){P===null&&(P=Le);const Se=G.isMesh&&G.matrixWorld.determinant()<0,Ce=hy(S,P,W,Q,G);be.setMaterial(Q,Se);let Ue=W.index,Ke=1;if(Q.wireframe===!0){if(Ue=re.getWireframeAttribute(W),Ue===void 0)return;Ke=2}const Oe=W.drawRange,ke=W.attributes.position;let Ft=Oe.start*Ke,_n=(Oe.start+Oe.count)*Ke;me!==null&&(Ft=Math.max(Ft,me.start*Ke),_n=Math.min(_n,(me.start+me.count)*Ke)),Ue!==null?(Ft=Math.max(Ft,0),_n=Math.min(_n,Ue.count)):ke!=null&&(Ft=Math.max(Ft,0),_n=Math.min(_n,ke.count));const en=_n-Ft;if(en<0||en===1/0)return;Me.setup(G,Q,Ce,W,Ue);let Ii,It=Ze;if(Ue!==null&&(Ii=z.get(Ue),It=Ne,It.setIndex(Ii)),G.isMesh)Q.wireframe===!0?(be.setLineWidth(Q.wireframeLinewidth*ht()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(G.isLine){let Je=Q.linewidth;Je===void 0&&(Je=1),be.setLineWidth(Je*ht()),G.isLineSegments?It.setMode(O.LINES):G.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else G.isPoints?It.setMode(O.POINTS):G.isSprite&&It.setMode(O.TRIANGLES);if(G.isBatchedMesh)It.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)It.renderInstances(Ft,en,G.count);else if(W.isInstancedBufferGeometry){const Je=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,th=Math.min(W.instanceCount,Je);It.renderInstances(Ft,en,th)}else It.render(Ft,en)};function we(S,P,W){S.transparent===!0&&S.side===kt&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,Qo(S,P,W),S.side=Vi,S.needsUpdate=!0,Qo(S,P,W),S.side=kt):Qo(S,P,W)}this.compile=function(S,P,W=null){W===null&&(W=S),g=Ae.get(W),g.init(),f.push(g),W.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights(A._useLegacyLights);const Q=new Set;return S.traverse(function(G){const me=G.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Ce=me[Se];we(Ce,W,G),Q.add(Ce)}else we(me,W,G),Q.add(me)}),f.pop(),g=null,Q},this.compileAsync=function(S,P,W=null){const Q=this.compile(S,P,W);return new Promise(G=>{function me(){if(Q.forEach(function(Se){et.get(Se).currentProgram.isReady()&&Q.delete(Se)}),Q.size===0){G(S);return}ea(me,10)}rt.get("KHR_parallel_shader_compile")!==null?me():ea(me,10)})};let St=null;function _t(S){St&&St(S)}function Yt(){ot.stop()}function An(){ot.start()}const ot=new Iu;ot.setAnimationLoop(_t),typeof oh<"u"&&ot.setContext(oh),this.setAnimationLoop=function(S){St=S,st.setAnimationLoop(S),S===null?ot.stop():ot.start()},st.addEventListener("sessionstart",Yt),st.addEventListener("sessionend",An),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,P,T),g=Ae.get(S,f.length),g.init(),f.push(g),_e.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),F.setFromProjectionMatrix(_e),fe=this.localClippingEnabled,j=xe.init(this.clippingPlanes,fe),v=he.get(S,m.length),v.init(),m.push(v),ai(S,P,0,A.sortObjects),v.finish(),A.sortObjects===!0&&v.sort(ne,J),this.info.render.frame++,j===!0&&xe.beginShadows();const W=g.state.shadowsArray;if(We.render(W,S,P),j===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),X.render(v,S),g.setupLights(A._useLegacyLights),P.isArrayCamera){const Q=P.cameras;for(let G=0,me=Q.length;G<me;G++){const Se=Q[G];oi(v,S,Se,Se.viewport)}}else oi(v,S,P);T!==null&&(Ye.updateMultisampleRenderTarget(T),Ye.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(A,S,P),Me.resetDefaultState(),I=-1,N=null,f.pop(),f.length>0?g=f[f.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ai(S,P,W,Q){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||F.intersectsSprite(S)){Q&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);const Se=Z.update(S),Ce=S.material;Ce.visible&&v.push(S,Se,Ce,W,je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||F.intersectsObject(S))){const Se=Z.update(S),Ce=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),je.copy(Se.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){const Ue=Se.groups;for(let Ke=0,Oe=Ue.length;Ke<Oe;Ke++){const ke=Ue[Ke],Ft=Ce[ke.materialIndex];Ft&&Ft.visible&&v.push(S,Se,Ft,W,je.z,ke)}}else Ce.visible&&v.push(S,Se,Ce,W,je.z,null)}}const me=S.children;for(let Se=0,Ce=me.length;Se<Ce;Se++)ai(me[Se],P,W,Q)}function oi(S,P,W,Q){const G=S.opaque,me=S.transmissive,Se=S.transparent;g.setupLightsView(W),j===!0&&xe.setGlobalState(A.clippingPlanes,W),me.length>0&&cy(G,me,P,W),Q&&be.viewport(x.copy(Q)),G.length>0&&Ho(G,P,W),me.length>0&&Ho(me,P,W),Se.length>0&&Ho(Se,P,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function cy(S,P,W,Q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;const me=Te.isWebGL2;pe===null&&(pe=new ir(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?ds:Di,minFilter:us,samples:me?4:0})),A.getDrawingBufferSize(Ve),me?pe.setSize(Ve.x,Ve.y):pe.setSize(ml(Ve.x),ml(Ve.y));const Se=A.getRenderTarget();A.setRenderTarget(pe),A.getClearColor(q),te=A.getClearAlpha(),te<1&&A.setClearColor(16777215,.5),A.clear();const Ce=A.toneMapping;A.toneMapping=Ui,Ho(S,W,Q),Ye.updateMultisampleRenderTarget(pe),Ye.updateRenderTargetMipmap(pe);let Ue=!1;for(let Ke=0,Oe=P.length;Ke<Oe;Ke++){const ke=P[Ke],Ft=ke.object,_n=ke.geometry,en=ke.material,Ii=ke.group;if(en.side===kt&&Ft.layers.test(Q.layers)){const It=en.side;en.side=on,en.needsUpdate=!0,If(Ft,W,Q,_n,en,Ii),en.side=It,en.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ye.updateMultisampleRenderTarget(pe),Ye.updateRenderTargetMipmap(pe)),A.setRenderTarget(Se),A.setClearColor(q,te),A.toneMapping=Ce}function Ho(S,P,W){const Q=P.isScene===!0?P.overrideMaterial:null;for(let G=0,me=S.length;G<me;G++){const Se=S[G],Ce=Se.object,Ue=Se.geometry,Ke=Q===null?Se.material:Q,Oe=Se.group;Ce.layers.test(W.layers)&&If(Ce,P,W,Ue,Ke,Oe)}}function If(S,P,W,Q,G,me){S.onBeforeRender(A,P,W,Q,G,me),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(A,P,W,Q,S,me),G.transparent===!0&&G.side===kt&&G.forceSinglePass===!1?(G.side=on,G.needsUpdate=!0,A.renderBufferDirect(W,P,Q,G,S,me),G.side=Vi,G.needsUpdate=!0,A.renderBufferDirect(W,P,Q,G,S,me),G.side=kt):A.renderBufferDirect(W,P,Q,G,S,me),S.onAfterRender(A,P,W,Q,G,me)}function Qo(S,P,W){P.isScene!==!0&&(P=Le);const Q=et.get(S),G=g.state.lights,me=g.state.shadowsArray,Se=G.state.version,Ce=ee.getParameters(S,G.state,me,P,W),Ue=ee.getProgramCacheKey(Ce);let Ke=Q.programs;Q.environment=S.isMeshStandardMaterial?P.environment:null,Q.fog=P.fog,Q.envMap=(S.isMeshStandardMaterial?y:_).get(S.envMap||Q.environment),Ke===void 0&&(S.addEventListener("dispose",ce),Ke=new Map,Q.programs=Ke);let Oe=Ke.get(Ue);if(Oe!==void 0){if(Q.currentProgram===Oe&&Q.lightsStateVersion===Se)return Lf(S,Ce),Oe}else Ce.uniforms=ee.getUniforms(S),S.onBuild(W,Ce,A),S.onBeforeCompile(Ce,A),Oe=ee.acquireProgram(Ce,Ue),Ke.set(Ue,Oe),Q.uniforms=Ce.uniforms;const ke=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=xe.uniform),Lf(S,Ce),Q.needsLights=dy(S),Q.lightsStateVersion=Se,Q.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.directionalShadowMap.value=G.state.directionalShadowMap,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotShadowMap.value=G.state.spotShadowMap,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMap.value=G.state.pointShadowMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=Oe,Q.uniformsList=null,Oe}function Vf(S){if(S.uniformsList===null){const P=S.currentProgram.getUniforms();S.uniformsList=Ba.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function Lf(S,P){const W=et.get(S);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function hy(S,P,W,Q,G){P.isScene!==!0&&(P=Le),Ye.resetTextureUnits();const me=P.fog,Se=Q.isMeshStandardMaterial?P.environment:null,Ce=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ci,Ue=(Q.isMeshStandardMaterial?y:_).get(Q.envMap||Se),Ke=Q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!W.morphAttributes.position,Ft=!!W.morphAttributes.normal,_n=!!W.morphAttributes.color;let en=Ui;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(en=A.toneMapping);const Ii=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,It=Ii!==void 0?Ii.length:0,Je=et.get(Q),th=g.state.lights;if(j===!0&&(fe===!0||S!==N)){const On=S===N&&Q.id===I;xe.setState(Q,S,On)}let Dt=!1;Q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==th.state.version||Je.outputColorSpace!==Ce||G.isBatchedMesh&&Je.batching===!1||!G.isBatchedMesh&&Je.batching===!0||G.isInstancedMesh&&Je.instancing===!1||!G.isInstancedMesh&&Je.instancing===!0||G.isSkinnedMesh&&Je.skinning===!1||!G.isSkinnedMesh&&Je.skinning===!0||G.isInstancedMesh&&Je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Je.instancingColor===!1&&G.instanceColor!==null||Je.envMap!==Ue||Q.fog===!0&&Je.fog!==me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==xe.numPlanes||Je.numIntersection!==xe.numIntersection)||Je.vertexAlphas!==Ke||Je.vertexTangents!==Oe||Je.morphTargets!==ke||Je.morphNormals!==Ft||Je.morphColors!==_n||Je.toneMapping!==en||Te.isWebGL2===!0&&Je.morphTargetsCount!==It)&&(Dt=!0):(Dt=!0,Je.__version=Q.version);let vr=Je.currentProgram;Dt===!0&&(vr=Qo(Q,P,G));let Uf=!1,$s=!1,nh=!1;const an=vr.getUniforms(),Er=Je.uniforms;if(be.useProgram(vr.program)&&(Uf=!0,$s=!0,nh=!0),Q.id!==I&&(I=Q.id,$s=!0),Uf||N!==S){an.setValue(O,"projectionMatrix",S.projectionMatrix),an.setValue(O,"viewMatrix",S.matrixWorldInverse);const On=an.map.cameraPosition;On!==void 0&&On.setValue(O,je.setFromMatrixPosition(S.matrixWorld)),Te.logarithmicDepthBuffer&&an.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&an.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),N!==S&&(N=S,$s=!0,nh=!0)}if(G.isSkinnedMesh){an.setOptional(O,G,"bindMatrix"),an.setOptional(O,G,"bindMatrixInverse");const On=G.skeleton;On&&(Te.floatVertexTextures?(On.boneTexture===null&&On.computeBoneTexture(),an.setValue(O,"boneTexture",On.boneTexture,Ye)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(an.setOptional(O,G,"batchingTexture"),an.setValue(O,"batchingTexture",G._matricesTexture,Ye));const ih=W.morphAttributes;if((ih.position!==void 0||ih.normal!==void 0||ih.color!==void 0&&Te.isWebGL2===!0)&&Ht.update(G,W,vr),($s||Je.receiveShadow!==G.receiveShadow)&&(Je.receiveShadow=G.receiveShadow,an.setValue(O,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Er.envMap.value=Ue,Er.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$s&&(an.setValue(O,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&uy(Er,nh),me&&Q.fog===!0&&Re.refreshFogUniforms(Er,me),Re.refreshMaterialUniforms(Er,Q,K,k,pe),Ba.upload(O,Vf(Je),Er,Ye)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ba.upload(O,Vf(Je),Er,Ye),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&an.setValue(O,"center",G.center),an.setValue(O,"modelViewMatrix",G.modelViewMatrix),an.setValue(O,"normalMatrix",G.normalMatrix),an.setValue(O,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const On=Q.uniformsGroups;for(let rh=0,fy=On.length;rh<fy;rh++)if(Te.isWebGL2){const Df=On[rh];Xe.update(Df,vr),Xe.bind(Df,vr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vr}function uy(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function dy(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,P,W){et.get(S.texture).__webglTexture=P,et.get(S.depthTexture).__webglTexture=W;const Q=et.get(S);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=W===void 0,Q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,P){const W=et.get(S);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,W=0){T=S,C=P,L=W;let Q=!0,G=null,me=!1,Se=!1;if(S){const Ue=et.get(S);Ue.__useDefaultFramebuffer!==void 0?(be.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1):Ue.__webglFramebuffer===void 0?Ye.setupRenderTarget(S):Ue.__hasExternalTextures&&Ye.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);const Ke=S.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Se=!0);const Oe=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[P])?G=Oe[P][W]:G=Oe[P],me=!0):Te.isWebGL2&&S.samples>0&&Ye.useMultisampledRTT(S)===!1?G=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[W]:G=Oe,x.copy(S.viewport),R.copy(S.scissor),H=S.scissorTest}else x.copy(Y).multiplyScalar(K).floor(),R.copy($).multiplyScalar(K).floor(),H=ie;if(be.bindFramebuffer(O.FRAMEBUFFER,G)&&Te.drawBuffers&&Q&&be.drawBuffers(S,G),be.viewport(x),be.scissor(R),be.setScissorTest(H),me){const Ue=et.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,Ue.__webglTexture,W)}else if(Se){const Ue=et.get(S.texture),Ke=P||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,W||0,Ke)}I=-1},this.readRenderTargetPixels=function(S,P,W,Q,G,me,Se){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){be.bindFramebuffer(O.FRAMEBUFFER,Ce);try{const Ue=S.texture,Ke=Ue.format,Oe=Ue.type;if(Ke!==kn&&Ee.convert(Ke)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ke=Oe===ds&&(rt.has("EXT_color_buffer_half_float")||Te.isWebGL2&&rt.has("EXT_color_buffer_float"));if(Oe!==Di&&Ee.convert(Oe)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Oe===Bi&&(Te.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-Q&&W>=0&&W<=S.height-G&&O.readPixels(P,W,Q,G,Ee.convert(Ke),Ee.convert(Oe),me)}finally{const Ue=T!==null?et.get(T).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(S,P,W=0){const Q=Math.pow(2,-W),G=Math.floor(P.image.width*Q),me=Math.floor(P.image.height*Q);Ye.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,S.x,S.y,G,me),be.unbindTexture()},this.copyTextureToTexture=function(S,P,W,Q=0){const G=P.image.width,me=P.image.height,Se=Ee.convert(W.format),Ce=Ee.convert(W.type);Ye.setTexture2D(W,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment),P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Q,S.x,S.y,G,me,Se,Ce,P.image.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Q,S.x,S.y,P.mipmaps[0].width,P.mipmaps[0].height,Se,P.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,Q,S.x,S.y,Se,Ce,P.image),Q===0&&W.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(S,P,W,Q,G=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const me=S.max.x-S.min.x+1,Se=S.max.y-S.min.y+1,Ce=S.max.z-S.min.z+1,Ue=Ee.convert(Q.format),Ke=Ee.convert(Q.type);let Oe;if(Q.isData3DTexture)Ye.setTexture3D(Q,0),Oe=O.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)Ye.setTexture2DArray(Q,0),Oe=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);const ke=O.getParameter(O.UNPACK_ROW_LENGTH),Ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),_n=O.getParameter(O.UNPACK_SKIP_PIXELS),en=O.getParameter(O.UNPACK_SKIP_ROWS),Ii=O.getParameter(O.UNPACK_SKIP_IMAGES),It=W.isCompressedTexture?W.mipmaps[G]:W.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,It.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,S.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,S.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,S.min.z),W.isDataTexture||W.isData3DTexture?O.texSubImage3D(Oe,G,P.x,P.y,P.z,me,Se,Ce,Ue,Ke,It.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Oe,G,P.x,P.y,P.z,me,Se,Ce,Ue,It.data)):O.texSubImage3D(Oe,G,P.x,P.y,P.z,me,Se,Ce,Ue,Ke,It),O.pixelStorei(O.UNPACK_ROW_LENGTH,ke),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,_n),O.pixelStorei(O.UNPACK_SKIP_ROWS,en),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ii),G===0&&Q.generateMipmaps&&O.generateMipmap(Oe),be.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?Ye.setTextureCube(S,0):S.isData3DTexture?Ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ye.setTexture2DArray(S,0):Ye.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){C=0,L=0,T=null,be.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===hl?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?nr:Zh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===nr?Jt:ci}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cE=class extends sd{};cE.prototype.isWebGL1Renderer=!0;var hE=class Wf{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(t),this.density=n}clone(){return new Wf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},uE=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},dE=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new V,ad=class Hf{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)un.fromBufferAttribute(this,n),un.applyMatrix4(t),this.setXYZ(n,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)un.fromBufferAttribute(this,n),un.applyNormalMatrix(t),this.setXYZ(n,un.x,un.y,un.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)un.fromBufferAttribute(this,n),un.transformDirection(t),this.setXYZ(n,un.x,un.y,un.z);return this}setX(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=ui(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=ui(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=ui(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=ui(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Qt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Na=class extends Wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,Es=new V,Zr=new V,Xr=new V,$r=new de,Ms=new de,od=new gt,Oa=new V,ys=new V,Fa=new V,ld=new de,Wl=new de,cd=new de,Hl=class extends cn{constructor(e=new Na){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dE(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new ad(n,3,0,!1)),jr.setAttribute("uv",new ad(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Xr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;ka(Oa.set(-.5,-.5,0),Xr,s,Zr,i,r),ka(ys.set(.5,-.5,0),Xr,s,Zr,i,r),ka(Fa.set(.5,.5,0),Xr,s,Zr,i,r),ld.set(0,0),Wl.set(1,0),cd.set(1,1);let o=e.ray.intersectTriangle(Oa,ys,Fa,!1,Es);if(o===null&&(ka(ys.set(-.5,.5,0),Xr,s,Zr,i,r),Wl.set(0,1),o=e.ray.intersectTriangle(Oa,Fa,ys,!1,Es),o===null))return;const a=e.ray.origin.distanceTo(Es);a<e.near||a>e.far||t.push({distance:a,point:Es.clone(),uv:As.getInterpolation(Es,Oa,ys,Fa,ld,Wl,cd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ka(e,t,n,i,r,s){$r.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(Ms.x=s*$r.x-r*$r.y,Ms.y=r*$r.x+s*$r.y):Ms.copy($r),e.copy(t),e.x+=Ms.x,e.y+=Ms.y,e.applyMatrix4(od)}var hd=class extends Qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new gt,ud=new gt,Ga=[],dd=new sr,fE=new gt,Ss=new se,xs=new lr,za=class extends se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hd(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),dd.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(dd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),xs.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,es),ud.multiplyMatrices(n,es),Ss.matrixWorld=ud,Ss.raycast(e,Ga);for(let s=0,o=Ga.length;s<o;s++){const a=Ga[s];a.instanceId=r,a.object=this,t.push(a)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hd(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},fd=class extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pd=new V,md=new V,gd=new gt,Ql=new wl,Wa=new lr,pE=class extends cn{constructor(e=new zt,t=new fd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)pd.fromBufferAttribute(t,i-1),md.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pd.distanceTo(md);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(i),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;gd.copy(i).invert(),Ql.copy(e.ray).applyMatrix4(gd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=new V,c=new V,u=new V,h=new V,d=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){const m=Math.max(0,s.start),f=Math.min(p.count,s.start+s.count);for(let A=m,M=f-1;A<M;A+=d){const C=p.getX(A),L=p.getX(A+1);if(l.fromBufferAttribute(g,C),c.fromBufferAttribute(g,L),Ql.distanceSqToSegment(l,c,h,u)>a)continue;h.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(h);I<e.near||I>e.far||t.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,s.start),f=Math.min(g.count,s.start+s.count);for(let A=m,M=f-1;A<M;A+=d){if(l.fromBufferAttribute(g,A),c.fromBufferAttribute(g,A+1),Ql.distanceSqToSegment(l,c,h,u)>a)continue;h.applyMatrix4(this.matrixWorld);const L=e.ray.origin.distanceTo(h);L<e.near||L>e.far||t.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Ha=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ad=new gt,Kl=new wl,Qa=new lr,Ka=new V,ql=class extends cn{constructor(e=new zt,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Ad.copy(i).invert(),Kl.copy(e.ray).applyMatrix4(Ad);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);for(let p=h,v=d;p<v;p++){const g=l.getX(p);Ka.fromBufferAttribute(u,g),vd(Ka,g,a,i,e,t,this)}}else{const h=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=h,v=d;p<v;p++)Ka.fromBufferAttribute(u,p),vd(Ka,p,a,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(e,t,n,i,r,s,o){const a=Kl.distanceSqToPoint(e);if(a<n){const l=new V;Kl.closestPointToPoint(e,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var mE=class extends Jn{constructor(e,t,n,i,r,s,o,a,l){super(e,t,n,i,r,s,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let s;t?s=t:s=e*n[r-1];let o=0,a=r-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=n[i]-s,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===s)return i/(r-1);const c=n[i],h=n[i+1]-c,d=(s-c)/h;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),o=this.getPoint(r),a=t||(s.isVector2?new de:new V);return a.copy(o).sub(s).normalize(),a}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new V,i=[],r=[],s=[],o=new V,a=new gt;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new V)}r[0]=new V,s[0]=new V;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),s[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(tn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(o,p))}s[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(tn(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),s[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yl=class extends Zn{constructor(e=0,t=0,n=1,i=1,r=0,s=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=a}getPoint(e,t){const n=t||new de,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gE=class extends Yl{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let e=0,t=0,n=0,i=0;function r(s,o,a,l){e=s,t=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return e+t*s+n*o+i*a}}}var qa=new V,jl=new Jl,Zl=new Jl,Xl=new Jl,AE=class extends Zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e;let o=Math.floor(s),a=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:a===0&&o===r-1&&(o=r-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%r]:(qa.subVectors(i[0],i[1]).add(i[0]),l=qa);const u=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(qa.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=qa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),jl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,v,g),Zl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,v,g),Xl.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,v,g)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Zl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Xl.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return n.set(jl.calc(a),Zl.calc(a),Xl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(e,t,n,i,r){const s=(i-t)*.5,o=(r-n)*.5,a=e*e,l=e*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*e+n}function vE(e,t){const n=1-e;return n*n*t}function EE(e,t){return 2*(1-e)*e*t}function ME(e,t){return e*e*t}function Ts(e,t,n,i){return vE(e,t)+EE(e,n)+ME(e,i)}function yE(e,t){const n=1-e;return n*n*n*t}function SE(e,t){const n=1-e;return 3*n*n*e*t}function xE(e,t){return 3*(1-e)*e*e*t}function TE(e,t){return e*e*e*t}function ws(e,t,n,i,r){return yE(e,t)+SE(e,n)+xE(e,i)+TE(e,r)}var Md=class extends Zn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(ws(e,i.x,r.x,s.x,o.x),ws(e,i.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wE=class extends Zn{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(ws(e,i.x,r.x,s.x,o.x),ws(e,i.y,r.y,s.y,o.y),ws(e,i.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends Zn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},RE=class extends Zn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends Zn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ts(e,i.x,r.x,s.x),Ts(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},CE=class extends Zn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ts(e,i.x,r.x,s.x),Ts(e,i.y,r.y,s.y),Ts(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),o=r-s,a=i[s===0?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(Ed(o,a.x,l.x,c.x,u.x),Ed(o,a.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:gE,CatmullRomCurve3:AE,CubicBezierCurve:Md,CubicBezierCurve3:wE,EllipseCurve:Yl,LineCurve:yd,LineCurve3:RE,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:CE,SplineCurve:xd}),bE=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Td[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const s=i[r]-n,o=this.curves[r],a=o.getLength(),l=a===0?0:1-s/a;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,a=s.getPoints(o);for(let l=0;l<a.length;l++){const c=a[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Td[i.type]().fromJSON(i))}return this}},_E=class extends bE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yd(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Sd(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){const o=new Md(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){const o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,o,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,r,s,o,a),this}absellipse(e,t,n,i,r,s,o,a){const l=new Yl(e,t,n,i,r,s,o,a);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},IE=class Qf extends zt{constructor(t=[new de(0,-.5),new de(.5,0),new de(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=tn(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,h=new V,d=new de,p=new V,v=new V,g=new V;let m=0,f=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,f=t[A+1].y-t[A].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[A+1].x-t[A].x,f=t[A+1].y-t[A].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let A=0;A<=n;A++){const M=i+A*u*r,C=Math.sin(M),L=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*C,h.y=t[T].y,h.z=t[T].x*L,o.push(h.x,h.y,h.z),d.x=A/n,d.y=T/(t.length-1),a.push(d.x,d.y);const I=l[3*T+0]*C,N=l[3*T+1],x=l[3*T+0]*L;c.push(I,N,x)}}for(let A=0;A<n;A++)for(let M=0;M<t.length-1;M++){const C=M+A*t.length,L=C,T=C+t.length,I=C+t.length+1,N=C+1;s.push(L,T,N),s.push(I,N,T)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qf(t.points,t.segments,t.phiStart,t.phiLength)}},Rs=class Kf extends IE{constructor(t=1,n=1,i=4,r=8){const s=new _E;s.absarc(0,-n/2,t,Math.PI*1.5,0),s.absarc(0,n/2,t,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:i,radialSegments:r}}static fromJSON(t){return new Kf(t.radius,t.length,t.capSegments,t.radialSegments)}},ts=class qf extends zt{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new V,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=i+h/n*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qf(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ai=class Yf extends zt{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let v=0;const g=[],m=i/2;let f=0;A(),o===!1&&(t>0&&M(!0),n>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function A(){const C=new V,L=new V;let T=0;const I=(n-t)/i;for(let N=0;N<=s;N++){const x=[],R=N/s,H=R*(n-t)+t;for(let q=0;q<=r;q++){const te=q/r,D=te*l+a,k=Math.sin(D),K=Math.cos(D);L.x=H*k,L.y=-R*i+m,L.z=H*K,h.push(L.x,L.y,L.z),C.set(k,I,K).normalize(),d.push(C.x,C.y,C.z),p.push(te,1-R),x.push(v++)}g.push(x)}for(let N=0;N<r;N++)for(let x=0;x<s;x++){const R=g[x][N],H=g[x+1][N],q=g[x+1][N+1],te=g[x][N+1];u.push(R,H,te),u.push(H,q,te),T+=6}c.addGroup(f,T,0),f+=T}function M(C){const L=v,T=new de,I=new V;let N=0;const x=C===!0?t:n,R=C===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),v++;const H=v;for(let q=0;q<=r;q++){const D=q/r*l+a,k=Math.cos(D),K=Math.sin(D);I.x=x*K,I.y=m*R,I.z=x*k,h.push(I.x,I.y,I.z),d.push(0,R,0),T.x=k*.5+.5,T.y=K*.5*R+.5,p.push(T.x,T.y),v++}for(let q=0;q<r;q++){const te=L+q,D=H+q;C===!0?u.push(D,D+1,te):u.push(D+1,D,te),N+=3}c.addGroup(f,N,C===!0?1:2),f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},VE=class Jf extends Ai{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Jf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},LE=class jf extends zt{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const M=new V,C=new V,L=new V;for(let T=0;T<n.length;T+=3)p(n[T+0],M),p(n[T+1],C),p(n[T+2],L),l(M,C,L,A)}function l(A,M,C,L){const T=L+1,I=[];for(let N=0;N<=T;N++){I[N]=[];const x=A.clone().lerp(C,N/T),R=M.clone().lerp(C,N/T),H=T-N;for(let q=0;q<=H;q++)q===0&&N===T?I[N][q]=x:I[N][q]=x.clone().lerp(R,q/H)}for(let N=0;N<T;N++)for(let x=0;x<2*(T-N)-1;x++){const R=Math.floor(x/2);x%2===0?(d(I[N][R+1]),d(I[N+1][R]),d(I[N][R])):(d(I[N][R+1]),d(I[N+1][R+1]),d(I[N+1][R]))}}function c(A){const M=new V;for(let C=0;C<s.length;C+=3)M.x=s[C+0],M.y=s[C+1],M.z=s[C+2],M.normalize().multiplyScalar(A),s[C+0]=M.x,s[C+1]=M.y,s[C+2]=M.z}function u(){const A=new V;for(let M=0;M<s.length;M+=3){A.x=s[M+0],A.y=s[M+1],A.z=s[M+2];const C=m(A)/2/Math.PI+.5,L=f(A)/Math.PI+.5;o.push(C,1-L)}v(),h()}function h(){for(let A=0;A<o.length;A+=6){const M=o[A+0],C=o[A+2],L=o[A+4],T=Math.max(M,C,L),I=Math.min(M,C,L);T>.9&&I<.1&&(M<.2&&(o[A+0]+=1),C<.2&&(o[A+2]+=1),L<.2&&(o[A+4]+=1))}}function d(A){s.push(A.x,A.y,A.z)}function p(A,M){const C=A*3;M.x=t[C+0],M.y=t[C+1],M.z=t[C+2]}function v(){const A=new V,M=new V,C=new V,L=new V,T=new de,I=new de,N=new de;for(let x=0,R=0;x<s.length;x+=9,R+=6){A.set(s[x+0],s[x+1],s[x+2]),M.set(s[x+3],s[x+4],s[x+5]),C.set(s[x+6],s[x+7],s[x+8]),T.set(o[R+0],o[R+1]),I.set(o[R+2],o[R+3]),N.set(o[R+4],o[R+5]),L.copy(A).add(M).add(C).divideScalar(3);const H=m(L);g(T,R+0,A,H),g(I,R+2,M,H),g(N,R+4,C,H)}}function g(A,M,C,L){L<0&&A.x===1&&(o[M]=A.x-1),C.x===0&&C.z===0&&(o[M]=L/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jf(t.vertices,t.indices,t.radius,t.details)}},UE=class Zf extends LE{constructor(t=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Zf(t.radius,t.detail)}},$l=class Xf extends zt{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=t;const d=(n-t)/r,p=new V,v=new de;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/n+1)/2,v.y=(p.y/n+1)/2,u.push(v.x,v.y)}h+=d}for(let g=0;g<r;g++){const m=g*(i+1);for(let f=0;f<i;f++){const A=f+m,M=A,C=A+i+1,L=A+i+2,T=A+1;a.push(M,C,T),a.push(C,L,T)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Zt=class $f extends zt{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new V,d=new V,p=[],v=[],g=[],m=[];for(let f=0;f<=i;f++){const A=[],M=f/i;let C=0;f===0&&o===0?C=.5/n:f===i&&l===Math.PI&&(C=-.5/n);for(let L=0;L<=n;L++){const T=L/n;h.x=-t*Math.cos(r+T*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(r+T*s)*Math.sin(o+M*a),v.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(T+C,1-M),A.push(c++)}u.push(A)}for(let f=0;f<i;f++)for(let A=0;A<n;A++){const M=u[f][A+1],C=u[f][A],L=u[f+1][A],T=u[f+1][A+1];(f!==0||o>0)&&p.push(M,C,T),(f!==i-1||l<Math.PI)&&p.push(C,L,T)}this.setIndex(p),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $f(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ya=class ep extends zt{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new V,h=new V,d=new V;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){const g=v/r*s,m=p/i*Math.PI*2;h.x=(t+n*Math.cos(m))*Math.cos(g),h.y=(t+n*Math.cos(m))*Math.sin(g),h.z=n*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){const g=(r+1)*p+v-1,m=(r+1)*(p-1)+v-1,f=(r+1)*(p-1)+v,A=(r+1)*p+v;o.push(g,m,A),o.push(m,f,A)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ep(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},He=class extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ja(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function DE(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ja=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}s=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){const o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},PE=class extends ja{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,s=e+1,o=i[r],a=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,o=2*t-n;break;case jh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Jh:s=e,a=2*n-t;break;case jh:s=1,a=n+i[1]-i[0];break;default:s=e-1,a=t}const l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,f=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,A=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let C=0;C!==o;++C)r[C]=m*s[c+C]+f*s[l+C]+A*s[a+C]+M*s[u+C];return r}},BE=class extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==o;++h)r[h]=s[l+h]*u+s[a+h]*c;return r}},NE=class extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new NE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new BE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new PE(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){const a=n[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(s!==null&&s>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,s),e=!1;break}s=a}if(i!==void 0&&DE(i))for(let o=0,a=i.length;o!==a;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===cl,r=e.length-1;let s=1;for(let o=1;o<r;++o){let a=!1;const l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{const u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[h+p]||v!==t[d+p]){a=!0;break}}}if(a){if(o!==s){e[s]=e[o];const u=o*n,h=s*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,a=s*n,l=0;l!==n;++l)t[a+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vi.prototype.TimeBufferType=Float32Array,vi.prototype.ValueBufferType=Float32Array,vi.prototype.DefaultInterpolation=sa;var Cs=class extends vi{};Cs.prototype.ValueTypeName="bool",Cs.prototype.ValueBufferType=Array,Cs.prototype.DefaultInterpolation=ra,Cs.prototype.InterpolantFactoryMethodLinear=void 0,Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var OE=class extends vi{};OE.prototype.ValueTypeName="color";var FE=class extends vi{};FE.prototype.ValueTypeName="number";var kE=class extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t);let l=e*o;for(let c=l+o;l!==c;l+=4)rr.slerpFlat(r,0,s,l-o,s,l,a);return r}},ec=class extends vi{InterpolantFactoryMethodLinear(e){return new kE(this.times,this.values,this.getValueSize(),e)}};ec.prototype.ValueTypeName="quaternion",ec.prototype.DefaultInterpolation=sa,ec.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends vi{};bs.prototype.ValueTypeName="string",bs.prototype.ValueBufferType=Array,bs.prototype.DefaultInterpolation=ra,bs.prototype.InterpolantFactoryMethodLinear=void 0,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var GE=class extends vi{};GE.prototype.ValueTypeName="vector";var zE=class{constructor(e,t,n){const i=this;let r=!1,s=0,o=0,a;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,s,o),r=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){const u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},WE=new zE,HE=class{constructor(e){this.manager=e!==void 0?e:WE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};HE.DEFAULT_MATERIAL_NAME="__DEFAULT";var tc=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},nc=new gt,wd=new V,Rd=new V,Cd=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},QE=class extends Cd{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ua*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},KE=class extends tc{constructor(e,t,n=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new QE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bd=new gt,_s=new V,ic=new V,qE=class extends Cd{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(e.matrixWorld),n.position.copy(_s),ic.copy(n.position),ic.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ic),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}},YE=class extends tc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},JE=class extends tc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},rc="\\[\\]\\.:\\/",jE=new RegExp("["+rc+"]","g"),sc="[^"+rc+"]",ZE="[^"+rc.replace("\\.","")+"]",XE=/((?:WC+[\/:])*)/.source.replace("WC",sc),$E=/(WCOD+)?/.source.replace("WCOD",ZE),eM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),tM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),nM=new RegExp("^"+XE+$E+eM+tM+"$"),iM=["material","materials","bones","map"],rM=class{constructor(e,t,n){const i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class cs{constructor(t,n,i){this.path=n,this.parsedPath=i||cs.parseTrackName(n),this.node=cs.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new cs.Composite(t,n,i):new cs(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jE,"")}static parseTrackName(t){const n=nM.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);iM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){const i=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===n||a.uuid===n)return a;const l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node;const n=this.parsedPath,i=n.objectName,r=n.propertyName;let s=n.propertyIndex;if(t||(t=cs.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[r];if(o===void 0){const c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=rM,Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray],Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}})),typeof yr<"u"&&(yr.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):yr.__THREE__=Yo);var B=V,sn=rr,ve=(e,t,n)=>e<t?t:e>n?n:e,Mn=(e,t,n)=>e+(t-e)*n,De=(e,t)=>e+Math.random()*(t-e),ac=(e,t,n)=>{const i=ve((n-e)/(t-e),0,1);return i*i*(3-2*i)},Is=new B(0,1,0),oc=e=>Math.round(e).toLocaleString("en-US"),Qi=e=>e>=1e6?(e/1e3).toLocaleString("en-US",{maximumFractionDigits:0})+" km":e>=1e4?(e/1e3).toFixed(1)+" km":Math.round(e)+" m";function Ei(e,t,n,i){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1440662683)^Math.imul(i|0,1274126177);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}function Ki(e,t,n,i){const r=Math.floor(e),s=Math.floor(t),o=Math.floor(n);let a=e-r,l=t-s,c=n-o;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);const u=Ei(r,s,o,i),h=Ei(r+1,s,o,i),d=Ei(r,s+1,o,i),p=Ei(r+1,s+1,o,i),v=Ei(r,s,o+1,i),g=Ei(r+1,s,o+1,i),m=Ei(r,s+1,o+1,i),f=Ei(r+1,s+1,o+1,i),A=u+(h-u)*a,M=d+(p-d)*a,C=v+(g-v)*a,L=m+(f-m)*a,T=A+(M-A)*l,I=C+(L-C)*l;return(T+(I-T)*c)*2-1}function lc(e,t,n,i,r,s=.5){let o=0,a=1,l=0;for(let c=0;c<r;c++)o+=Ki(e,t,n,i+c*17)*a,l+=a,a*=s,e*=2.03,t*=2.03,n*=2.03;return o/l}function ns(e){let t=e>>>0||1;return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769>>>0,t^=t>>>13,t=Math.imul(t,3266489909)>>>0,((t^t>>>16)>>>0)/4294967296)}var Rt=new sd({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});Rt.setPixelRatio(Math.min(devicePixelRatio,1.5)),Rt.setSize(innerWidth,innerHeight),Rt.xr.enabled=!0,Rt.xr.setReferenceSpaceType("local-floor"),vn.body.appendChild(Rt.domElement);var Tt=new uE;Tt.background=new qe(0),Tt.fog=new hE(0,0);var tt=new En(72,innerWidth/innerHeight,.05,1e8);tt.rotation.order="YXZ";var Xt=new xt;Xt.add(tt),tt.position.set(0,1.6,0);var vt=()=>Rt.xr.isPresenting;Sr("resize",()=>{tt.aspect=innerWidth/innerHeight,tt.updateProjectionMatrix(),Rt.setSize(innerWidth,innerHeight)}),Rt.xr.addEventListener("sessionstart",()=>{tt.position.set(0,0,0),tt.rotation.set(0,0,0)}),Rt.xr.addEventListener("sessionend",()=>{tt.position.set(0,1.6,0)});var _d=[0,1].map(e=>{const t=Rt.xr.getControllerGrip(e);Xt.add(t);const n=new xt;t.add(n);const i={grip:t,hand:n,src:null,k:null};return t.addEventListener("connected",r=>{i.src=r.data,i.k=r.data.handedness==="left"?"L":"R"}),t.addEventListener("disconnected",()=>{i.src=null,i.k=null}),i}),Vs=e=>_d.find(t=>t.k===e&&t.src),Ls={L:new xt,R:new xt};Ls.L.position.set(-.2,-.22,-.45),Ls.R.position.set(.2,-.22,-.45),tt.add(Ls.L,Ls.R);function Xn(e,t){const n=vn.createElement("canvas");n.width=e,n.height=t;const i=new mE(n);return i.colorSpace=Jt,{c:n,x:n.getContext("2d"),t:i}}function $n(e,t,n,i={}){const r=Math.round(t*400),s=Math.round(n*400),o=Xn(r,s),a=o.x;i.bg&&(a.fillStyle=i.bg,a.fillRect(0,0,r,s)),a.fillStyle=i.col||"#e8f0f8";let l=i.px||Math.round(s*.62);a.font=`bold ${l}px system-ui,Arial`;const c=a.measureText(e).width;return c>r*.94&&(l=Math.floor(l*r*.94/c),a.font=`bold ${l}px system-ui,Arial`),a.textAlign="center",a.textBaseline="middle",a.fillText(e,r/2,s/2),o.t.needsUpdate=!0,new se(new Hi(t,n),new pt({map:o.t,transparent:!0,depthWrite:!1}))}var ei={name:"Sun",R:6e4,pos:new B},sM=new se(new Zt(ei.R,48,24),new pt({color:16773832,fog:!1}));Tt.add(sM);{const e=Xn(256,256),t=e.x.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"rgba(255,240,200,1)"),t.addColorStop(.25,"rgba(255,200,120,.5)"),t.addColorStop(1,"rgba(255,150,60,0)"),e.x.fillStyle=t,e.x.fillRect(0,0,256,256),e.t.needsUpdate=!0;const n=new Hl(new Na({map:e.t,blending:hs,depthWrite:!1,fog:!1,transparent:!0}));n.scale.setScalar(ei.R*9),Tt.add(n)}Tt.add(new YE(16777215,3.4,0,0)),Tt.add(new JE(4871272,.55));var Us=new KE(16774368,0,45,.55,.4,1.2);tt.add(Us),Us.position.set(0,.05,0),Us.target.position.set(0,0,-1),tt.add(Us.target);var Id=(()=>{const t=new Float32Array(27e3),n=new Float32Array(9e3*3),i=ns(4);for(let o=0;o<9e3;o++){const a=new B(i()*2-1,i()*2-1,i()*2-1).normalize().multiplyScalar(4e7);t.set([a.x,a.y,a.z],o*3);const l=.35+Math.pow(i(),3)*.65,c=i();n.set([l*(c>.8?.8:1),l*.92,l*(c<.2?.75:1)],o*3)}const r=new zt;r.setAttribute("position",new Qt(t,3)),r.setAttribute("color",new Qt(n,3));const s=new ql(r,new Ha({size:1.7,sizeAttenuation:!1,vertexColors:!0,fog:!1,transparent:!0,depthWrite:!1}));return s.frustumCulled=!1,Tt.add(s),s})(),dn=[],qi=(e,t,n)=>new B(e*Math.cos(t),n||0,e*Math.sin(t));function Cn(e){if(e.pos=e.p,delete e.p,e.sink=Math.min(25,e.R*.004),e.cr){const t=ns(e.seed*7+1);e.crs=[];for(let n=0;n<e.cr;n++){const i=new B(t()*2-1,t()*2-1,t()*2-1).normalize(),r=.008+Math.pow(t(),3)*.09;e.crs.push([i.x,i.y,i.z,r,Math.cos(r*1.4),e.amp*(.3+t()*.5)*Math.min(1,r*14)])}}return dn.push(e),e}var Sy=Cn({name:"Mercury",p:qi(12e5,.6,9e3),R:4e3,g:3.7,solid:1,amp:300,fq:4,seed:11,cr:70,col:[[.28,.26,.25],[.62,.58,.55]],hot:1,haz:"No air. Sunlit ground burns, shade freezes."}),aM=Cn({name:"Venus",p:qi(2e6,2.3,-12e3),R:9500,g:8.9,solid:1,amp:900,fq:3,seed:23,col:[[.45,.32,.18],[.78,.62,.38]],atm:{h:15e3,d:3,c:[.85,.62,.3]},venus:1,haz:"Crushing acid atmosphere. Suits cook in seconds."}),Ut=Cn({name:"Earth",p:qi(28e5,4.1,0),R:1e4,g:9.8,solid:1,amp:1500,fq:3,seed:5,earth:1,sea:1,atm:{h:6e3,d:1,c:[.36,.6,.95]},breath:4e3,haz:"Home. Breathable air below 4 km."}),xy=Cn({name:"Moon",p:Ut.pos.clone().add(new B(6e4,9e3,24e3)),R:2700,g:1.6,solid:1,amp:220,fq:4,seed:31,cr:90,col:[[.33,.33,.34],[.7,.7,.7]],haz:"No air. Low gravity — huge jumps."}),Vd=Cn({name:"Mars",p:qi(4e6,4.9,15e3),R:5300,g:3.7,solid:1,amp:900,fq:3.5,seed:41,cr:25,col:[[.45,.2,.1],[.8,.45,.25]],caps:1,atm:{h:4e3,d:.25,c:[.78,.5,.35]},haz:"Thin cold air. Dust and old craters."}),Ty=Cn({name:"Phobos",p:Vd.pos.clone().add(new B(14e3,2e3,-7e3)),R:700,g:.4,solid:1,amp:160,fq:2.5,seed:53,cr:30,col:[[.22,.2,.19],[.42,.38,.35]],haz:"Tiny lumpy moon. Almost no gravity."}),Ld=Cn({name:"Jupiter",p:qi(8e6,5.6,-3e4),R:6e4,g:24.8,gas:1,seed:61,atm:{h:25e3,d:2,c:[.8,.65,.45]},bands:[[.86,.76,.6],[.62,.42,.28],[.92,.87,.76],[.72,.52,.36]],spot:1,haz:"No surface. Crushing depths below the clouds."}),wy=Cn({name:"Io",p:Ld.pos.clone().add(new B(14e4,6e3,5e4)),R:3600,g:1.8,solid:1,amp:400,fq:4,seed:71,col:[[.75,.65,.2],[.95,.9,.55]],io:1,haz:"Sulfur volcano moon. No air."}),Ry=Cn({name:"Europa",p:Ld.pos.clone().add(new B(-1e5,-4e3,18e4)),R:3100,g:1.3,solid:1,amp:120,fq:3,seed:83,col:[[.8,.78,.72],[.96,.96,.97]],cracks:1,haz:"Ice shell over a hidden ocean."}),Ds=Cn({name:"Saturn",p:qi(11e6,.2,4e4),R:5e4,g:10.4,gas:1,seed:97,atm:{h:22e3,d:1.6,c:[.85,.75,.55]},bands:[[.9,.82,.62],[.8,.7,.5],[.94,.89,.73]],rings:1,tilt:.47,haz:"Rings full of ice chunks. No surface."}),Cy=Cn({name:"Titan",p:Ds.pos.clone().add(new B(2e4,12e3,-21e4)),R:5e3,g:1.35,solid:1,amp:500,fq:3,seed:103,col:[[.35,.25,.12],[.62,.46,.25]],atm:{h:9e3,d:1.5,c:[.8,.55,.2]},haz:"Thick orange haze, frozen dunes."}),by=Cn({name:"Uranus",p:qi(14e6,1.4,-6e4),R:25e3,g:8.9,gas:1,seed:109,atm:{h:15e3,d:1.2,c:[.55,.85,.9]},bands:[[.62,.88,.92],[.55,.82,.88],[.66,.9,.93]],tilt:1.7,haz:"Freezing cyan giant, tipped on its side."}),_y=Cn({name:"Neptune",p:qi(17e6,3,3e4),R:24e3,g:11.2,gas:1,seed:113,atm:{h:15e3,d:1.4,c:[.25,.4,.95]},bands:[[.25,.4,.9],[.2,.32,.75],[.35,.5,.95]],haz:"Supersonic winds. Darkest, coldest giant."});function Ps(e,t,n,i){if(e.gas)return 0;let r=lc(t*e.fq+3.1,n*e.fq,i*e.fq,e.seed,6,.46)*e.amp;if(e.crs)for(const s of e.crs){const o=t*s[0]+n*s[1]+i*s[2];if(o>s[4]){const a=Math.acos(Math.min(1,o))/s[3];r+=a<1?s[5]*(a*a-1)+s[5]*.3*a*a*a*a:s[5]*.3*Math.pow(Math.max(0,1-(a-1)/.4),2)}}if(e.pad){const s=t*e.pad.x+n*e.pad.y+i*e.pad.z;if(s>.99){const o=Math.acos(Math.min(1,s))*e.R;o<1100&&(r=Mn(e.padH,r,ac(300,1100,o)))}}return r}var Za=(e,t)=>{const n=Ps(e,t.x,t.y,t.z);return e.R+(e.sea?Math.max(n,0):n)};{const e=ei.pos.clone().sub(Ut.pos).normalize(),t=ns(77);let n=null;for(let i=0;i<3e3&&!n;i++){const r=e.clone().add(new B(t()-.5,t()-.5,t()-.5).multiplyScalar(1.3)).normalize(),s=Ps(Ut,r.x,r.y,r.z);s>90&&s<350&&r.dot(e)>.55&&(n=r)}n||(n=e),Ut.padH=Math.max(60,Ps(Ut,n.x,n.y,n.z)),Ut.pad=n}function Ud(e,t,n,i,r,s){const o=Ki(n*60,i*60,r*60,e.seed+5)*.5+.5;if(e.earth){if(t<0){const d=ve(-t/600,0,1);s[0]=.04,s[1]=.2-.12*d,s[2]=.5-.22*d;return}const u=t/e.amp,h=Math.abs(i);if(u>.42||h>.9-u*.3){s[0]=s[1]=s[2]=.9;return}if(u<.03){s[0]=.78,s[1]=.72,s[2]=.52;return}if(u<.25){s[0]=.16+.1*o,s[1]=.38+.12*o,s[2]=.12;return}s[0]=.42+.1*o,s[1]=.36+.08*o,s[2]=.28;return}const a=ve(t/(e.amp||1)*.9+.5,0,1)*.75+o*.25,l=e.col[0],c=e.col[1];s[0]=l[0]+(c[0]-l[0])*a,s[1]=l[1]+(c[1]-l[1])*a,s[2]=l[2]+(c[2]-l[2])*a,e.caps&&Math.abs(i)>.88&&(s[0]=s[1]=s[2]=.92),e.cracks&&Math.abs(Ki(n*14,i*14,r*14,e.seed+9)+Ki(n*31,i*31,r*31,e.seed+4)*.5)<.06&&(s[0]=.55,s[1]=.35,s[2]=.22),e.io&&o>.82&&(s[0]=.6,s[1]=.2,s[2]=.05)}function oM(e){const i=Xn(512,256),r=i.x.createImageData(512,256),s=e.bands.length;for(let o=0;o<256;o++){const a=o/256;for(let l=0;l<512;l++){const c=l/512*Math.PI*2,u=Math.cos(c)*3,h=Math.sin(c)*3,d=lc(u,h,a*10,e.seed,4)*.06,p=(a+d)*s*3.3,v=Math.floor(p),g=p-v,m=e.bands[(v%s+s)%s],f=e.bands[((v+1)%s+s)%s],A=ac(.7,1,g),M=Ki(u*4,h*4,a*40,e.seed+3)*.05;let C=Mn(m[0],f[0],A)+M,L=Mn(m[1],f[1],A)+M,T=Mn(m[2],f[2],A)+M;if(e.spot){const N=Math.pow((c-1)/.22,2)+Math.pow((a-.64)/.035,2);if(N<1){const x=1-N;C=Mn(C,.78,x),L=Mn(L,.36,x),T=Mn(T,.22,x)}}const I=(o*512+l)*4;r.data[I]=ve(C,0,1)*255,r.data[I+1]=ve(L,0,1)*255,r.data[I+2]=ve(T,0,1)*255,r.data[I+3]=255}}return i.x.putImageData(r,0,0),i.t.needsUpdate=!0,i.t}function lM(){const n=Xn(512,256),i=n.x.createImageData(512,256);for(let r=0;r<256;r++){const s=(r/256-.5)*Math.PI;for(let o=0;o<512;o++){const a=o/512*Math.PI*2,l=Math.cos(s)*Math.cos(a)*3,c=Math.sin(s)*3,u=Math.cos(s)*Math.sin(a)*3,h=lc(l,c,u,900,5),d=ac(.02,.3,h),p=(r*512+o)*4;i.data[p]=i.data[p+1]=i.data[p+2]=255,i.data[p+3]=d*230}}return n.x.putImageData(i,0,0),n.t.needsUpdate=!0,n.t}function cM(e){const t=new xt;if(t.position.copy(e.pos),Tt.add(t),e.grp=t,e.gas){const n=new se(new Zt(e.R,96,48),new He({map:oM(e),side:kt}));if(e.tilt&&(n.rotation.z=e.tilt),t.add(n),e.rings){const i=new $l(e.R*1.25,e.R*2.3,160,2),r=i.attributes.position,s=i.attributes.uv;for(let c=0;c<r.count;c++)s.setXY(c,(Math.hypot(r.getX(c),r.getY(c))-e.R*1.25)/(e.R*1.05),.5);const o=Xn(512,4);for(let c=0;c<512;c++){const u=ve(.25+Ki(c/9,0,0,5)*.5+Ki(c/40,1,0,6)*.4,0,1)*(c<20||c>500?0:1)*(c>300&&c<330?.1:1);o.x.fillStyle=`rgba(255,255,255,${u})`,o.x.fillRect(c,0,1,4)}o.t.needsUpdate=!0;const a=new se(i,new pt({map:o.t,color:14207144,transparent:!0,side:kt,depthWrite:!1}));a.rotation.x=-Math.PI/2;const l=new xt;l.rotation.z=e.tilt,l.add(a),t.add(l),e.ringN=new B(0,1,0).applyAxisAngle(new B(0,0,1),e.tilt)}}else{const n=e.R>=5e3?200:140,i=new Zt(1,n,n/2),r=i.attributes.position,s=new Float32Array(r.count*3),o=[0,0,0];for(let a=0;a<r.count;a++){const l=r.getX(a),c=r.getY(a),u=r.getZ(a),h=Ps(e,l,c,u),d=e.R+(e.sea?Math.max(h,0):h)-e.sink;r.setXYZ(a,l*d,c*d,u*d),Ud(e,h,l,c,u,o),s[a*3]=o[0],s[a*3+1]=o[1],s[a*3+2]=o[2]}if(i.setAttribute("color",new Qt(s,3)),i.computeVertexNormals(),t.add(new se(i,new He({vertexColors:!0}))),e.earth){const a=new se(new Zt(e.R+2500,128,64),new He({map:lM(),transparent:!0,depthWrite:!1,side:kt}));t.add(a),e.clouds=a}}if(e.atm){const n=e.R+e.atm.h*(e.gas?1:1.4),i=e.atm.c,r=new se(new Zt(n,64,32),new pt({color:new qe(i[0],i[1],i[2]),transparent:!0,opacity:.15,side:on,depthWrite:!1,fog:!1}));t.add(r),e.halo=r,e.haloR=n}}dn.forEach(cM);{const t=new Float32Array(48e3),n=ns(12);for(let s=0;s<16e3;s++){const o=n()*Math.PI*2,a=5e6+n()*8e5;t.set([Math.cos(o)*a,(n()-.5)*4e4,Math.sin(o)*a],s*3)}const i=new zt;i.setAttribute("position",new Qt(t,3));const r=new ql(i,new Ha({color:5919816,size:1,sizeAttenuation:!1,fog:!1}));r.frustumCulled=!1,Tt.add(r)}function Un(e){let t=null,n=1e18;for(const i of dn){const r=e.distanceTo(i.pos)-i.R;r<n&&(n=r,t=i)}return[t,n]}function Xa(e,t){t.set(0,0,0);const[n]=Un(e);if(!n)return t;t.subVectors(n.pos,e);const i=t.length();return i>n.R*8||i<1?t.set(0,0,0):t.multiplyScalar(n.g*n.R*n.R/(i*i*i))}function cc(e,t){if(!e||!e.atm)return 0;if(t<0)return e.atm.d*(1-t/3e3);const n=ve(1-t/e.atm.h,0,1);return e.atm.d*n*n}function hc(e){const[t,n]=Un(e);return t===Ut&&n<Ut.breath?1:0}var Dd=e=>{const t=Math.hypot(e.x,e.z);return t>495e4&&t<585e4&&Math.abs(e.y)<3e4},uc=new B,Pd=e=>{uc.subVectors(e,Ds.pos);const t=uc.dot(Ds.ringN);if(Math.abs(t)>500)return!1;const n=Math.sqrt(Math.max(0,uc.lengthSq()-t*t));return n>Ds.R*1.25&&n<Ds.R*2.3},yn={mesh:null,body:null,center:new B};function hM(e,t){const r=new B().crossVectors(t,Math.abs(t.y)<.9?Is:new B(1,0,0)).normalize(),s=new B().crossVectors(t,r).normalize(),o=e.pos.clone().addScaledVector(t,e.R),a=9797,l=new Float32Array(a*3),c=new Float32Array(a*3),u=[0,0,0],h=new B,d=new B,p=[],v=(A,M,C,L)=>{h.copy(o).addScaledVector(r,M).addScaledVector(s,C),d.subVectors(h,e.pos).normalize();const T=Ps(e,d.x,d.y,d.z),I=e.R+(e.sea?Math.max(T,0):T)-(L||0);h.copy(e.pos).addScaledVector(d,I).sub(o),l.set([h.x,h.y,h.z],A*3),Ud(e,T,d.x,d.y,d.z,u),c.set(u,A*3)};for(let A=0;A<=96;A++)for(let M=0;M<=96;M++)v(A*97+M,(M/96-.5)*2400,(A/96-.5)*2400);for(let A=0;A<96;A++)for(let M=0;M<96;M++){const C=A*97+M,L=C+1,T=C+96+1,I=T+1;p.push(C,T,L,L,T,I)}let g=9409;const m=[[A=>A,0],[A=>9312+A,0],[A=>A*97,0],[A=>A*97+96,0]];for(let A=0;A<4;A++){const M=g;for(let C=0;C<=96;C++){const L=m[A][0](C),T=L%97/96-.5,I=Math.floor(L/97)/96-.5;v(g++,T*2400,I*2400,80)}for(let C=0;C<96;C++){const L=m[A][0](C),T=m[A][0](C+1),I=M+C,N=M+C+1;p.push(L,T,I,T,N,I,L,I,T,T,I,N)}}const f=new zt;f.setAttribute("position",new Qt(l,3)),f.setAttribute("color",new Qt(c,3)),f.setIndex(p),f.computeVertexNormals(),yn.mesh&&(Tt.remove(yn.mesh),yn.mesh.geometry.dispose()),yn.mesh=new se(f,new He({vertexColors:!0,side:kt})),yn.mesh.position.copy(o),Tt.add(yn.mesh),yn.body=e,yn.center.copy(o)}function uM(e){const[t,n]=Un(e);if(!t||!t.solid||n>7e3){yn.mesh&&(yn.mesh.visible=!1);return}const i=e.clone().sub(t.pos).normalize(),r=t.pos.clone().addScaledVector(i,t.R);if(yn.mesh&&yn.body===t&&r.distanceTo(yn.center)<450){yn.mesh.visible=!0;return}hM(t,i)}var Bd=(()=>{const e=new UE(1,2),t=e.attributes.position,n=new B;for(let i=0;i<t.count;i++){n.fromBufferAttribute(t,i);const r=1+Ki(n.x*2,n.y*2,n.z*2,9)*.35;t.setXYZ(i,n.x*r,n.y*r,n.z*r)}return e.computeVertexNormals(),e})(),at={key:"",rocks:[],org:new B,reg:null,belt:new za(Bd,new He({color:8024168}),600),ice:new za(Bd,new He({color:13625074,emissive:1317924}),600)};at.belt.count=at.ice.count=0,at.belt.frustumCulled=at.ice.frustumCulled=!1,Tt.add(at.belt,at.ice);function dM(e){let t=Dd(e)?"b":Pd(e)?"r":null;if(at.reg=t,!t){at.key&&(at.key="",at.rocks.length=0,at.belt.count=at.ice.count=0);return}const n=t==="b"?5e3:2500,i=Math.floor(e.x/n),r=Math.floor(e.y/n),s=Math.floor(e.z/n),o=t+i+","+r+","+s;if(o===at.key)return;at.key=o,at.org.set((i+.5)*n,(r+.5)*n,(s+.5)*n);const a=t==="b"?at.belt:at.ice;(t==="b"?at.ice:at.belt).count=0,a.position.copy(at.org),at.rocks=[];let l=0;const c=new gt,u=new sn,h=new B,d=new B;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){const m=ns(Math.floor(Ei(i+p,r+v,s+g,t==="b"?5:9)*4294967295)),f=t==="b"?6+Math.floor(m()*10):20+Math.floor(m()*20);for(let A=0;A<f&&l<600;A++){const M=new B((i+p+m())*n,(r+v+m())*n,(s+g+m())*n),C=t==="b"?15+Math.pow(m(),3)*450:2+Math.pow(m(),2)*40;(t==="b"?Dd(M):Pd(M))&&(at.rocks.push({c:M,r:C*.92}),u.setFromEuler(new Pr(m()*6,m()*6,m()*6)),h.set(C,C*(.7+m()*.5),C*(.8+m()*.4)),c.compose(d.subVectors(M,at.org),u,h),a.setMatrixAt(l++,c))}}a.count=l,a.instanceMatrix.needsUpdate=!0}var Pe={g:new xt};Tt.add(Pe.g);var ge={hull:new He({color:13620442,emissive:2303532}),dark:new He({color:3949132,emissive:1382429}),floor:new He({color:5528420,emissive:1711136}),trim:new He({color:16742938,emissive:3807232}),door:new He({color:9081758,emissive:2501168}),strip:new pt({color:14675711}),glass:new pt({color:10469600,transparent:!0,opacity:.1,depthWrite:!1,side:kt}),eng:new pt({color:16751168,transparent:!0,opacity:0,depthWrite:!1,blending:hs}),lift:new pt({color:8438015,transparent:!0,opacity:0,depthWrite:!1,blending:hs}),chest:new He({color:3103290,emissive:792592}),seat:new He({color:2237996,emissive:658189})},mr=[];function Be(e,t,n,i,r,s,o,a=!0){const l=new se(new At(t-e,i-n,s-r),o);return l.position.set((e+t)/2,(n+i)/2,(r+s)/2),Pe.g.add(l),a&&mr.push({min:new B(e,n,r),max:new B(t,i,s)}),l}function Nd(e,t,n,i,r,s,o="z"){const a=new se(new Ai(e,e,t,16),s);return a.position.set(n,i,r),o==="z"&&(a.rotation.x=Math.PI/2),o==="x"&&(a.rotation.z=Math.PI/2),Pe.g.add(a),a}function Dn(e,t,n,i,r,s,o){return e.position.set(t,n,i),e.lookAt(t+r,n+s,i+o),Pe.g.add(e),e}function Mi(e,t,n,i,r){if(!r){Be(e,t,0,3,n,i,ge.hull);return}Be(e,t,0,1.2,n,i,ge.hull),Be(e,t,2.2,3,n,i,ge.hull),Be(e,t,1.2,2.2,n,i,ge.glass)}Be(-2.75,2.75,-.25,0,-13.25,9.75,ge.floor),Be(-2.75,2.75,3,3.25,-13.25,9.75,ge.hull),Mi(-2.75,-2.5,-13.25,-4),Mi(-2.75,-2.5,-4,-2,1),Mi(-2.75,-2.5,-2,2),Mi(-2.75,-2.5,2,4,1),Mi(-2.75,-2.5,4,9.75),Mi(2.5,2.75,-13.25,-4),Mi(2.5,2.75,-4,-2,1),Mi(2.5,2.75,-2,7),Be(2.5,2.75,0,.2,7,8.6,ge.hull),Be(2.5,2.75,2.4,3,7,8.6,ge.hull),Mi(2.5,2.75,8.6,9.75),Be(-2.5,2.5,0,.9,-13.25,-13,ge.hull),Be(-2.5,2.5,.9,3,-13.25,-13,ge.glass),Be(-2.5,2.5,0,3,9.5,9.75,ge.hull);for(const e of[-6,0,6])Be(-2.5,-.7,0,3,e-.1,e+.1,ge.dark),Be(.7,2.5,0,3,e-.1,e+.1,ge.dark),Be(-.7,.7,2.2,3,e-.1,e+.1,ge.dark);Be(-2.5,2.5,-.25,.9,-15,-13.25,ge.hull),Be(-1.6,1.6,.9,1.25,-14.2,-13.25,ge.hull,!1),Be(-7,-2.75,.25,.55,-1,7,ge.hull),Be(2.75,7,.25,.55,-1,7,ge.hull),Be(-7.2,-6.8,.2,.6,-1,7.2,ge.trim,!1),Be(6.8,7.2,.2,.6,-1,7.2,ge.trim,!1),Be(-.12,.12,3.25,5,4,9.5,ge.hull),Be(-1.9,-1.1,.8,1.6,9.75,11.6,ge.dark),Be(1.1,1.9,.8,1.6,9.75,11.6,ge.dark),Be(-.4,.4,1.8,2.6,9.75,11.6,ge.dark);var Od=[];for(const[e,t]of[[-1.5,1.2],[1.5,1.2],[0,2.2]]){Nd(.55,1.6,e,t,10.6,ge.dark);const n=new se(new ts(.5,20),ge.eng);Dn(n,e,t,11.62,0,0,1),Od.push(n);const i=new se(new VE(.45,4,16,1,!0),ge.eng);i.rotation.x=-Math.PI/2,i.position.set(e,t,13.6),Pe.g.add(i),Od.push(i)}for(const[e,t]of[[-2.2,-9],[2.2,-9],[-2.2,6],[2.2,6]]){Be(e-.08,e+.08,-1.3,-.25,t-.08,t+.08,ge.dark,!1),Be(e-.35,e+.35,-1.4,-1.3,t-.35,t+.35,ge.dark,!1);const n=new se(new ts(.4,16),ge.lift);Dn(n,e*.6,-.27,t+1.2,0,-1,0)}var Fd=[];for(const[e,t]of[[-7,16719904],[7,2162496]]){const n=new se(new Zt(.12,8,6),new pt({color:t}));n.position.set(e,.4,7.3),Pe.g.add(n),Fd.push(n)}for(const e of[-1,1]){const t=$n("DEAD ORBIT",3.2,.5,{col:"#20242a"});Dn(t,e*2.77,2.2,-6,e,0,0)}for(const[e,t]of[[-12.5,-6.5],[-5.5,-.5],[.5,5.5],[6.5,9]])Be(-.25,.25,2.96,3,e,t,ge.strip,!1);for(const e of[-1,1])for(const[t,n]of[[-5.8,-4.1],[-1.9,-.2],[.2,5.8]]){const i=Nd(.025,n-t,e*2.4,1.05,(t+n)/2,ge.trim)}for(const[e,t]of[[-6.12,"COCKPIT"],[-.12,"QUARTERS"],[5.88,"STORAGE"]])Dn($n(t,1.2,.22,{col:"#9fc4ff"}),0,2.6,e,0,0,-1);for(const[e,t]of[[-5.88,"QUARTERS"],[.12,"STORAGE"],[6.12,"AIRLOCK"]])Dn($n(t,1.2,.22,{col:"#9fc4ff"}),0,2.6,e,0,0,1);Be(-2.4,2.4,0,.9,-13,-12.3,ge.dark),Be(-.35,.35,0,.45,-11.3,-10.7,ge.seat,!1),Be(-.35,.35,.45,1.3,-10.75,-10.6,ge.seat,!1),Be(-.4,-.33,.45,.7,-11.3,-10.7,ge.seat,!1),Be(.33,.4,.45,.7,-11.3,-10.7,ge.seat,!1),Be(-2.5,-1.9,0,1,-9.5,-7.5,ge.dark),Be(1.9,2.5,0,1,-9.5,-7.5,ge.dark);var $a=[new B(-2.05,.1,-4.95),new B(-2.05,1.6,-4.95),new B(-2.05,.1,-1.05),new B(-2.05,1.6,-1.05)];for(const e of $a){Be(-2.5,-1.6,e.y-.08,e.y,e.z-.75,e.z+.75,ge.seat,e.y>.5),Be(-2.5,-1.6,e.y+1.25,e.y+1.32,e.z-.75,e.z+.75,ge.dark,!1),Be(-2.5,-1.6,e.y,e.y+1.25,e.z-.78,e.z-.72,ge.dark,!1),Be(-2.5,-1.6,e.y,e.y+1.25,e.z+.72,e.z+.78,ge.dark,!1);const t=new se(new At(.5,.12,.9),new He({color:6962316,emissive:1575970}));t.position.set(-2.2,e.y+.06,e.z),Pe.g.add(t)}Be(1.9,2.5,0,1,-5.7,-3.9,ge.dark),Be(-2.5,-1.7,0,.8,1,2.2,ge.chest),Be(-2.5,-1.7,0,.8,3,4.2,ge.chest),Be(1.7,2.5,0,.8,1,2.2,ge.chest),Be(1.7,2.5,0,.8,3,4.2,ge.chest);var Yi=[];function eo(e,t,n,i,r,s,o,a,l){const c=new se(new At(n-t,r-i,o-s),ge.door);Pe.g.add(c);const u={min:new B(t,i,s),max:new B(n,r,o),door:e};mr.push(u);const h=new se(new At(a==="x"?.08:.14,r-i-.1,a==="x"?o-s+.02:.08),ge.trim);c.add(h),h.position.set(a==="x"?-(n-t)/2+.06:0,0,a==="x"?0:-(o-s)/2+.06);const d=new He({color:16764992,emissive:3153920}),p=[];for(const v of[-1,1]){const g=new se(new At(a==="x"?.035:.05,.3,a==="x"?.05:.035),d),m=a==="x"?new B(-(n-t)/2+.12,-.1,v*.085):new B(v*.12,-.15,(o-s)/2-.13);g.position.copy(m),c.add(g),p.push(m)}Yi.push({i:e,m:c,s:u,base:{min:u.min.clone(),max:u.max.clone()},axis:a,off:l,t:0,prev:0,crushCd:0,hOff:p,spd:0,lastT:0})}var kd=e=>e.hOff.map(t=>e.m.position.clone().add(t));function fM(e,t){let n=null,i=t;for(const r of Yi)for(const s of kd(r)){const o=s.distanceTo(e);o<i&&(i=o,n=r)}return n}var to=e=>e===3?w.doors[2]>.05&&!w.ovr:e===2?w.doors[3]>.05&&!w.ovr:!1,dc=e=>e===3?"HATCH LOCKED — inner door is open (or use OVERRIDE)":"DOOR LOCKED — outer hatch is open (or use OVERRIDE)";eo(0,-.72,.72,0,2.2,-6.05,-5.95,"x",1.45),eo(1,-.72,.72,0,2.2,-.05,.05,"x",1.45),eo(2,-.72,.72,0,2.2,5.95,6.05,"x",1.45),eo(3,2.56,2.69,.2,2.4,7,8.6,"z",-1.6);var no={min:new B(-7.3,-1.6,-15.3),max:new B(7.3,5.2,15.6)},Gd={min:new B(-2.5,0,-13),max:new B(2.5,3,9.5)},io=(e,t,n=0)=>e.x>t.min.x-n&&e.x<t.max.x+n&&e.y>t.min.y-n&&e.y<t.max.y+n&&e.z>t.min.z-n&&e.z<t.max.z+n,ro=(e,t)=>{const n=Math.max(t.min.x-e.x,0,e.x-t.max.x),i=Math.max(t.min.y-e.y,0,e.y-t.max.y),r=Math.max(t.min.z-e.z,0,e.z-t.max.z);return Math.sqrt(n*n+i*i+r*r)},yi=e=>io(e,Gd)?e.z<6?"cab":"lock":"out",Pn=new B(2.3,2.35,7.8),Hn=new B(2.2,1.5,9.38),so=30,pM=new B(0,0,-11),fc=[],pc=[];function fn(e,t,n,i,r,s,o=3112959){const a=new se(new Ai(.05,.05,.03,16),new pt({color:o}));a.position.set(e,t,n),a.quaternion.setFromUnitVectors(Is,i),Pe.g.add(a);const l=$n(r,.42,.08,{px:24,bg:"rgba(0,0,0,.55)"});Math.abs(i.y)>.9?Dn(l,e,t+.06,n+.08,0,1,1.5):Dn(l,e,t+.09,n,i.x,i.y,i.z),l.position.addScaledVector(i,.012);const u={p:new B(e,t,n),n:i,text:r,act:s,m:a,col:o,arm:1,cd:0};return fc.push(u),u}var mM=new B(0,0,1),mc=new B(0,0,-1),ao=new B(1,0,0),gc=new B(-1,0,0),Qn=new B(0,1,0);function Bs(e,t,n,i,r,s,o){pc.push({p:new B(e,t,n),r:i,type:r});const a=$n(s,.5,.1,{px:26,col:"#ffe9a0",bg:"rgba(0,0,0,.5)"});Dn(a,e+o.x*.02,t+.35,n+o.z*.02,o.x,o.y,o.z)}function oo(e,t,n,i,r,s,o=.9,a=.45){const l=Xn(512,256),c=new se(new Hi(o,a),new pt({map:l.t}));return Dn(c,e,t,n,i,r,s),l}fn(-.9,.92,-12.45,Qn,"AUTO LAUNCH",()=>Ct({k:"auto"}),16744496),fn(-.45,.92,-12.45,Qn,"CRUISE",()=>Vo(),4243711),fn(0,.92,-12.45,Qn,"FLIGHT ASSIST",()=>Bc(),4259728),fn(.45,.92,-12.45,Qn,"TARGET <",()=>os(-1)),fn(.9,.92,-12.45,Qn,"TARGET >",()=>os(1));var Iy=fn(.22,.47,-11.27,Qn,"SIT / STAND",()=>Ks(),16764992),Sn={piv:new B(.52,.6,-11.12),g:new xt,yaw0:0};{const e=new se(new At(.14,.6,.14),ge.seat);e.position.set(.52,.3,-11.12),Pe.g.add(e),Sn.g.position.copy(Sn.piv),Pe.g.add(Sn.g);const t=new se(new Ai(.016,.022,.26,10),ge.dark);t.position.y=.13,Sn.g.add(t);const n=new se(new Zt(.045,10,6,0,6.3,0,1.6),ge.seat);Sn.g.add(n);const i=new se(new Rs(.03,.08,4,8),new He({color:1710618,emissive:526344}));i.position.y=.3,Sn.g.add(i);const r=new se(new Zt(.012,8,6),new pt({color:16724016}));r.position.set(0,.37,-.012),Sn.g.add(r),Dn($n("FLIGHT STICK",.22,.05,{px:24,col:"#ffd060"}),.52,.61,-10.98,0,1,1.5)}var zd=()=>(Sn.g.updateMatrix(),new B(0,.3,0).applyMatrix4(Sn.g.matrix)),xn={z0:-10.92,z1:-11.32,x:-.52,y:.78,t:.08,g:new xt};{const e=new se(new At(.12,.66,.5),ge.seat);e.position.set(-.52,.33,-11.12),Pe.g.add(e);const t=new se(new At(.02,.01,.42),ge.dark);t.position.set(-.52,.665,-11.12),Pe.g.add(t);const n=new se(new At(.022,.12,.022),ge.dark);n.position.y=-.06,xn.g.add(n);const i=new se(new At(.1,.045,.055),ge.trim);xn.g.add(i),Pe.g.add(xn.g),Dn($n("THROTTLE",.22,.05,{px:24,col:"#ffd060"}),-.52,.68,-10.84,0,1,1.5)}var Wd=()=>xn.g.position.clone(),gM=e=>e<.08?-60:Math.pow((e-.08)/.92,2)*1500,AM=e=>e<0?.03:.08+.92*Math.sqrt(Math.min(1,e/1500)),ti={L:null,R:null},bn={L:null,R:null},Hd=oo(-1.45,1.25,-12.75,.45,.15,1,1,.5),Qd=oo(-2.18,1.55,-8.5,1,0,0),Kd=oo(2.18,1.55,-8.5,-1,0,0);fn(-2.1,1.02,-8.1,Qn,"AIRLOCK OVERRIDE",()=>Ct({k:"ovr"}),16724016),fn(-2.1,1.02,-8.9,Qn,"LIGHTS",()=>{vc=!vc},14540253),fn(2.1,1.02,-8.1,Qn,"TARGET <",()=>os(-1)),fn(2.1,1.02,-8.9,Qn,"TARGET >",()=>os(1)),fn(-1.2,1.5,9.47,mc,"CYCLE AIR",()=>Ct({k:"cycle"}),4243711),fn(.6,1.5,9.47,mc,"OVERRIDE",()=>Ct({k:"ovr"}),16724016),fn(1.2,1.5,9.47,mc,"REEL ROPE",()=>Ct({k:"reel"}),4259728);var qd=oo(-.2,2.3,9.47,0,0,-1,1.2,.5);fn(2.78,1.3,6.6,ao,"CYCLE AIR",()=>Ct({k:"cycle"}),4243711),$a.forEach((e,t)=>fn(-1.65,e.y+.7,e.z+.6,ao,"SLEEP",()=>{E.pod=t,Fe("Pod "+(t+1)+" set as your respawn point")},10510591)),Bs(2.25,1.15,-5.3,.25,"food","FOOD",gc),Bs(2.25,1.15,-4.4,.25,"water","WATER",gc);{const e=new se(new At(.3,.4,.3),new He({color:9067056,emissive:2101256}));e.position.set(2.32,1.15,-5.3),Pe.g.add(e);const t=new se(new At(.3,.4,.3),new He({color:2779816,emissive:529440}));t.position.set(2.32,1.15,-4.4),Pe.g.add(t)}Bs(-2.1,.95,1.6,.42,"plate","PLATES",ao),Bs(-2.1,.95,3.6,.42,"hammer","HAMMERS",ao),Bs(2.1,.95,1.6,.42,"tape","DUCT TAPE",gc);{const e=new se(new Ya(.06,.015,6,12),ge.trim);e.position.copy(Hn).add(new B(0,.08,0)),Pe.g.add(e);const t=new se(new Zt(.06,8,6),ge.trim);t.position.copy(Pn),Pe.g.add(t),Dn($n("TETHER",.4,.08,{px:26,col:"#ffe9a0"}),Hn.x,Hn.y+.25,Hn.z-.02,0,0,-1)}var Yd=new zt().setFromPoints([new B,new B]),lo=new pE(Yd,new fd({color:16764992}));lo.frustumCulled=!1,Pe.g.add(lo);var Ac=new se(new Ya(.05,.016,6,12),new pt({color:16764992}));Pe.g.add(Ac);var Bn=new xt;Tt.add(Bn);function Jd(){const e=Ut.pad.clone(),t=new B().crossVectors(e,Is).normalize();t.lengthSq()<.1&&t.set(1,0,0);const n=t.clone().negate(),i=new B().crossVectors(e,n).normalize();return new gt().makeBasis(i,e,n)}{const e=Jd(),t=new sn().setFromRotationMatrix(e),n=Ut.pos.clone().addScaledVector(Ut.pad,Ut.R+Ut.padH);Bn.position.copy(n),Bn.quaternion.copy(t);const i=new He({color:9079430,emissive:1118481}),r=new He({color:11546656,emissive:2098180}),s=new se(new Ai(30,34,3,32),i);s.position.y=-1.4,Bn.add(s);for(let u=0;u<44;u+=4){const h=new se(new At(4,.4,4),r);h.position.set(13,u,0),Bn.add(h)}for(const[u,h]of[[11.2,-1.8],[14.8,-1.8],[11.2,1.8],[14.8,1.8]]){const d=new se(new At(.4,46,.4),r);d.position.set(u,22,h),Bn.add(d)}const o=new se(new At(8,.6,1.2),r);o.position.set(8,3,-4),Bn.add(o);const a=new se(new Zt(.4,8,6),new pt({color:16719904}));a.position.set(13,46.5,0),Bn.add(a),Bn.userData.beacon=a;const l=$n("DEAD ORBIT LAUNCH COMPLEX 39",14,1.6,{col:"#ffffff",bg:"rgba(20,30,50,.9)"});l.material.side=kt,l.position.set(-22,6,0),l.rotation.y=Math.PI/2,Bn.add(l);const c=new se(new At(.4,6,.4),i);c.position.set(-22,3,0),Bn.add(c)}var vc=!0,w={doors:[0,0,0,0],dv:[0,0,0,0],dgT:[0,0,0,0],ovr:0,cab:1,lock:1,cyc:0,vent:0,br:[],hull:100,pilot:null,auto:0,autoC:0,clip:{h:null,a:null,f:null},reel:0,gen:0,dead:0,brId:1},b={pos:new B,vel:new B,q:new sn,av:new B,thr:0,fa:1,cr:0,crV:0,landed:1,heat:0,pa:new B,main:0,lift:0,body:Ut,alt:0,tgt:new B,tv:new B,tq:new sn,hasT:0,crashAcc:0},Qe={pitch:0,yaw:0,roll:0,thr:0,thrRaw:0,lat:0,vert:0},is=dn.indexOf(Vd);function jd(){const e=Jd();b.q.setFromRotationMatrix(e),b.pos.copy(Ut.pos).addScaledVector(Ut.pad,Ut.R+Ut.padH+1.4),b.vel.set(0,0,0),b.av.set(0,0,0),b.thr=0,b.cr=0,b.crV=0,b.landed=1,b.heat=0,b.fa=1,b.pa.set(0,0,0)}jd();var Bt={c:null},vM="data:audio/mpeg;base64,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0P/6lUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3TEyoPUCI7sLWDPCAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3TEegPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";function Ec(){if(!Bt.c)try{const e=new(yr.AudioContext||yr.webkitAudioContext);Bt.c=e;const t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),n=t.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;Bt.nb=t;const i=(r,s)=>{const o=e.createBufferSource();o.buffer=t,o.loop=!0;const a=e.createBiquadFilter();a.type=r,a.frequency.value=s;const l=e.createGain();return l.gain.value=0,o.connect(a),a.connect(l),l.connect(e.destination),o.start(),{f:a,g:l}};Bt.eng=i("lowpass",110),Bt.hiss=i("highpass",2500),Bt.br=i("bandpass",650),Bt.wind=i("lowpass",500),fetch(vM).then(r=>r.arrayBuffer()).then(r=>e.decodeAudioData(r)).then(r=>{Bt.crush=r}).catch(()=>{})}catch{}}function Zd(e){const t=Bt.c;if(!t||!Bt.crush||e<=0)return;const n=t.createBufferSource();n.buffer=Bt.crush;const i=t.createGain();i.gain.value=ve(e,0,1),n.connect(i),i.connect(t.destination),n.start()}function Si(e,t,n="sine",i=.3,r=0){const s=Bt.c;if(!s)return;const o=s.createOscillator(),a=s.createGain();o.type=n,o.frequency.value=e,r&&o.frequency.linearRampToValueAtTime(Math.max(20,e+r),s.currentTime+t),a.gain.setValueAtTime(i,s.currentTime),a.gain.exponentialRampToValueAtTime(.001,s.currentTime+t),o.connect(a),a.connect(s.destination),o.start(),o.stop(s.currentTime+t)}function rs(e,t,n=.3,i="lowpass"){const r=Bt.c;if(!r)return;const s=r.createBufferSource();s.buffer=Bt.nb;const o=r.createBiquadFilter();o.type=i,o.frequency.value=t;const a=r.createGain();a.gain.setValueAtTime(n,r.currentTime),a.gain.exponentialRampToValueAtTime(.001,r.currentTime+e),s.connect(o),o.connect(a),a.connect(r.destination),s.start(),s.stop(r.currentTime+e)}var nt={door:()=>{Si(70,.3,"square",.22,-30),rs(.2,900,.35)},clang:()=>{Si(950,.3,"triangle",.25),Si(1430,.2,"square",.06),rs(.08,4e3,.2,"highpass")},alarm:()=>Si(880,.16,"square",.07),splat:()=>{rs(.3,500,.5),Si(90,.2,"sine",.3,-40)},boom:()=>{rs(2,180,.9),Si(45,1.6,"sawtooth",.4,-25)},thud:()=>Si(110,.15,"sine",.45,-40),beep:()=>Si(1200,.08,"sine",.12),eat:()=>rs(.25,1500,.15,"bandpass"),hiss:()=>rs(.6,3e3,.25,"highpass"),deny:()=>Si(200,.25,"square",.12)};function Xd(e,t,n){const i=new Zt(1,6,4),r=new za(i,new He({color:n,emissive:2228224}),t);return r.count=0,r.frustumCulled=!1,e.add(r),{m:r,n:t,list:[]}}var co=Xd(Pe.g,240,9043976),$d=Xd(Tt,120,9043976),gr=(()=>{const e=new za(new ts(1,10),new He({color:6946822,emissive:1703936,side:kt}),180);return e.count=0,e.frustumCulled=!1,Pe.g.add(e),{m:e,list:[]}})();function Ji(e,t,n,i=1.5){const r=e==="s"?co:$d;for(let s=0;s<n;s++)r.list.length>=r.n&&r.list.shift(),r.list.push({p:t.clone(),v:new B(De(-1,1),De(-1,1),De(-1,1)).normalize().multiplyScalar(De(.2,i)),s:De(.012,.04),l:De(12,25)})}function ef(e,t,n){gr.list.length>=180&&gr.list.shift(),gr.list.push({p:e.clone(),n:t.clone(),s:n*2.2})}var ho=new gt,Mc=new sn,uo=new B,tf=new B,Nn=(()=>{const t=new zt,n=new Float32Array(300*3);t.setAttribute("position",new Qt(n,3));const i=new ql(t,new Ha({color:14544639,size:.09,transparent:!0,opacity:.6,depthWrite:!1}));return i.frustumCulled=!1,Pe.g.add(i),{m:i,g:t,p:n,n:300,list:[]}})();function nf(e,t){Nn.list.length>=Nn.n&&Nn.list.shift(),Nn.list.push({p:e.clone(),v:t,l:De(.6,1.4)})}var fo=[];function EM(e){const t=new se(new Zt(1,24,12),new pt({color:16752704,transparent:!0,opacity:1,depthWrite:!1,fog:!1}));t.position.copy(e),Tt.add(t),fo.push({m:t,t:0}),nt.boom()}var ni=[],yc={hammer:()=>{const e=new xt,t=new se(new Ai(.018,.018,.34,8),new He({color:5913120}));t.rotation.x=Math.PI/2,t.position.z=-.1,e.add(t);const n=new se(new At(.13,.05,.05),new He({color:10134186,emissive:2105376}));return n.position.z=-.28,e.add(n),e},plate:()=>new se(new At(.5,.5,.02),new He({color:10134186,emissive:1842204})),tape:()=>new se(new Ya(.05,.022,8,14),new He({color:9080466})),o2:()=>{const e=new se(new Ai(.05,.05,.28,12),new He({color:3190864,emissive:532496}));e.rotation.x=Math.PI/2;const t=new xt;return t.add(e),t},food:()=>new se(new At(.12,.04,.16),new He({color:10512944,emissive:2101254})),water:()=>new se(new At(.1,.16,.04),new He({color:3836632,emissive:530480})),clip:()=>new se(new Ya(.05,.016,6,12),new pt({color:16764992})),leg:()=>{const e=new xt,t=new se(new Rs(.085,.55,4,8),new He({color:15132390,emissive:1710618}));t.rotation.x=Math.PI/2,e.add(t);const n=new se(new At(.13,.1,.22),new He({color:2763306}));n.position.set(0,-.04,-.36),e.add(n);const i=new se(new ts(.085,10),new pt({color:9043976,side:kt}));return i.position.z=.37,e.add(i),e},arm:()=>{const e=new xt,t=new se(new Rs(.045,.3,4,8),new He({color:15132390,emissive:1710618}));t.rotation.x=Math.PI/2,e.add(t);const n=new se(new Zt(.055,8,6),new He({color:16742938}));n.position.z=-.22,e.add(n);const i=new se(new ts(.045,10),new pt({color:9043976,side:kt}));return i.position.z=.2,e.add(i),e}};function xi(e,t,n,i,r){const s=yc[e]();(t==="s"?Pe.g:Tt).add(s),s.position.copy(n);const o={type:e,mesh:s,f:t,pos:n.clone(),vel:i?i.clone():new B,spin:new B(De(-2,2),De(-2,2),De(-2,2)),held:null,age:0,ghost:r,thrown:!!r,owner:r?null:"me"};return ni.push(o),o}function po(e){e.mesh.parent&&e.mesh.parent.remove(e.mesh);const t=ni.indexOf(e);t>=0&&ni.splice(t,1)}var E={f:"s",pos:new B(.4,0,-3),vel:new B,yaw:0,pitch:0,wq:new sn,hp:100,o2:100,food:85,water:85,arms:{L:1,R:1},visor:0,bleed:0,dead:0,deadT:0,ground:0,near:9,seat:0,pod:0,cause:"",pushCd:0,lampOn:0,visited:new Set};try{JSON.parse(ta.getItem("deadorbit_log")||"[]").forEach(e=>E.visited.add(e))}catch{}var ye={};for(const e of["L","R"])ye[e]={k:e,held:null,anc:null,pos:new B,prev:new B,vel:new B,hpos:new B,hprev:new B,hvel:new B,cd:0,glove:null,pinit:0};for(const e of["L","R"]){const t=new xt,n=new se(new Zt(.045,10,8),new He({color:16742938,emissive:3149824}));n.scale.set(1,.7,1.3),t.add(n);const i=new se(new Ai(.04,.045,.08,10),new He({color:15132390,emissive:1710618}));i.rotation.x=Math.PI/2,i.position.z=.07,t.add(i),ye[e].glove=t}var rf=()=>E.f==="s"?Pe.g:Tt,Vy=new sn,mo=new sn,sf=new B;function Ns(e){return e.set(0,1,0),E.f==="w"&&e.applyQuaternion(E.wq),e}function Sc(){const e=rf();Xt.parent!==e&&e.add(Xt),Xt.position.copy(E.pos),E.lowY&&Xt.position.addScaledVector(Ns(sf),-E.lowY),mo.setFromAxisAngle(Is,E.yaw),E.f==="s"?Xt.quaternion.copy(mo):Xt.quaternion.copy(E.wq).multiply(mo),Xt.updateMatrixWorld(!0)}var go=new B;function Ao(e,t){return t.copy(e),E.f==="s"&&Pe.g.worldToLocal(t),t}function MM(e,t){return t.copy(e),E.f==="s"&&t.applyQuaternion(Ti),t}var Ti=new sn;function ji(e){return tt.getWorldPosition(go),Ao(go,e)}function Os(e){return tt.getWorldDirection(go),MM(go,e)}function ss(e){if(vt()){const t=Vs(e);if(t)return t.hand}return Ls[e]}var wi=[];function Fe(e,t=4,n){wi.push({t:e,e:performance.now()+t*1e3,w:n}),wi.length>5&&wi.shift(),af()}var xc=Xn(1024,256),vo=new se(new Hi(.9,.225),new pt({map:xc.t,transparent:!0,depthTest:!1,depthWrite:!1}));vo.position.set(0,.18,-1.2),vo.renderOrder=999,tt.add(vo);function af(){const e=performance.now();for(let n=wi.length-1;n>=0;n--)wi[n].e<e&&wi.splice(n,1);vn.getElementById("msgs").innerHTML=wi.map(n=>`<div class="${n.w?"w":""}">${n.t}</div>`).join("");const t=xc.x;t.clearRect(0,0,1024,256),t.font="bold 34px system-ui,Arial",t.textAlign="center",wi.slice(-4).forEach((n,i)=>{t.fillStyle="rgba(0,0,0,.55)";const r=t.measureText(n.t).width+30;t.fillRect(512-r/2,10+i*60,r,50),t.fillStyle=n.w?"#ff7060":"#e8f0f8",t.fillText(n.t,512,48+i*60)}),xc.t.needsUpdate=!0,vo.visible=vt()&&wi.length>0}var Eo=new se(new Hi(2,2),new pt({color:11141120,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));Eo.position.z=-.2,Eo.renderOrder=1e3,tt.add(Eo);var Tc=Xn(512,512);{const e=Tc.x;e.strokeStyle="rgba(230,240,255,.75)",e.lineWidth=2;const t=ns(9);for(let n=0;n<14;n++){let i=300,r=220;e.beginPath(),e.moveTo(i,r);const s=t()*6.28;for(let o=0;o<8;o++)i+=Math.cos(s+t()-.5)*40,r+=Math.sin(s+t()-.5)*40,e.lineTo(i,r);e.stroke()}Tc.t.needsUpdate=!0}var Fs=new se(new Hi(.5,.5),new pt({map:Tc.t,transparent:!0,depthTest:!1,depthWrite:!1}));Fs.position.z=-.15,Fs.renderOrder=1001,Fs.visible=!1,tt.add(Fs);var ks=new se(new Hi(2,2),new pt({color:1048576,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));ks.position.z=-.19,ks.renderOrder=1002,tt.add(ks);var wc=Xn(320,200),Gs=new se(new Hi(.13,.081),new pt({map:wc.t}));Gs.position.set(0,.045,.06),Gs.rotation.x=-1.1;function of(){const e=Xn(512,128),t=new Hl(new Na({map:e.t,depthTest:!1,depthWrite:!1,transparent:!0,fog:!1}));return t.renderOrder=998,t.scale.set(4,1,1),Tt.add(t),t.userData.C=e,t.userData.last="",t}var Mo=of(),yo=of();function lf(e,t,n){if(e.userData.last===t)return;e.userData.last=t;const i=e.userData.C.x;i.clearRect(0,0,512,128),i.strokeStyle=n,i.lineWidth=5,i.beginPath(),i.arc(256,40,22,0,6.28),i.stroke(),i.fillStyle=n,i.font="bold 36px system-ui,Arial",i.textAlign="center",i.fillText(t,256,110),e.userData.C.t.needsUpdate=!0}var $t=new Map;function yM(e){const t=new xt,n=new He({color:15263976,emissive:2105376}),i=new He({color:16742938,emissive:3149824}),r=new xt;t.add(r);const s=new se(new Zt(.19,14,10),n);r.add(s);const o=new se(new Zt(.15,14,10),new He({color:1054752,emissive:662064}));o.scale.set(1,.8,.6),o.position.z=-.1,r.add(o);const a=new xt;t.add(a);const l=new se(new Rs(.22,.42,4,10),n);l.position.y=-.5,a.add(l);const c=new se(new At(.34,.42,.16),n);c.position.set(0,-.45,.24),a.add(c);const u=new se(new At(.4,.06,.3),i);u.position.y=-.78,a.add(u);for(const m of[-1,1]){const f=new se(new Rs(.09,.5,4,8),n);f.position.set(m*.11,-1.12,0),a.add(f),(a.userData.legs||(a.userData.legs=[])).push(f);const A=new se(new Zt(.1,8,6),n);A.position.set(m*.25,-.28,0),a.add(A)}const h=()=>{const m=new xt,f=new se(new Zt(.055,8,6),i);return f.scale.set(1,.7,1.3),m.add(f),t.add(m),m},d=h(),p=h(),v=$n(e,.7,.14,{px:40,bg:"rgba(0,0,0,.5)"}),g=new Hl(new Na({map:v.material.map,depthWrite:!1}));return g.scale.set(.6,.12,1),g.position.y=.36,r.add(g),{g:t,head:r,torso:a,hL:d,hR:p,heldL:null,heldR:null,tL:"",tR:"",suit:n}}var Rc=new B,Cc=new sn;function SM(e,t){if(e===oe.myId)return;let n=$t.get(e);n||(n={av:yM(t.n||"Crew"),s:t,init:0,age:0},$t.set(e,n)),n.s=t,n.age=0}function xM(e){for(const[t,n]of $t){const i=n.s,r=n.av,s=i.f==="s"?Pe.g:Tt;n.age+=e,r.g.parent!==s&&(s.add(r.g),n.init=0),Rc.set(i.r[0],i.r[1],i.r[2]),Cc.set(i.r[3],i.r[4],i.r[5],i.r[6]),n.init?(r.g.position.lerp(Rc,ve(e*12,0,1)),r.g.quaternion.slerp(Cc,ve(e*12,0,1))):(r.g.position.copy(Rc),r.g.quaternion.copy(Cc),n.init=1),r.head.position.set(i.h[0],i.h[1],i.h[2]),r.head.quaternion.set(i.h[3],i.h[4],i.h[5],i.h[6]);const o=new Pr().setFromQuaternion(r.head.quaternion,"YXZ");r.torso.position.copy(r.head.position),r.torso.rotation.set(i.d?1.2:0,o.y,0),r.hL.position.set(i.l[0],i.l[1],i.l[2]),r.hR.position.set(i.rr[0],i.rr[1],i.rr[2]),r.hL.visible=!!(i.a&1),r.hR.visible=!!(i.a&2);for(const a of r.torso.userData.legs)a.visible=!(i.a&4);for(const[a,l]of[["L",r.hL],["R",r.hR]]){const c=a==="L"?i.il:i.ir;r["t"+a]!==c&&(r["held"+a]&&l.remove(r["held"+a]),r["held"+a]=c&&yc[c]?yc[c]():null,r["held"+a]&&l.add(r["held"+a]),r["t"+a]=c)}r.suit.color.setHex(i.d?8929344:15263976)}}function Kn(e,t,n){const i=e.av;return t==="head"?i.head.getWorldPosition(n):t==="mid"?(n.set(0,-.5,0),i.torso.localToWorld(n)):t==="belt"?(n.set(0,-.78,0),i.torso.localToWorld(n)):t==="L"?i.hL.getWorldPosition(n):i.hR.getWorldPosition(n)}var oe={peer:null,isHost:!0,online:!1,myId:"h",conns:new Map,hostConn:null,code:"",pt:0,st:0,yt:0,name:"Crew"};function ii(e){oe.online&&Pt.emit(e)}function Ly(){}function Et(e){xo(e,oe.myId),ii({t:"ev",e,from:oe.myId})}function cf(e){oe.conns.delete(e);const t=$t.get(e);t&&(t.av.g.parent&&t.av.g.parent.remove(t.av.g),$t.delete(e),Fe((t.s.n||"A crew member")+" left",3)),w.pilot===e&&(w.pilot=null,Zi()),(w.clip.h===e||w.clip.a===e)&&(w.clip={h:null,a:null,f:null},Zi())}function bc(){const e=t=>+t.toFixed(3);return{t:"sh",p:[b.pos.x,b.pos.y,b.pos.z],v:[e(b.vel.x),e(b.vel.y),e(b.vel.z)],q:[e(b.q.x),e(b.q.y),e(b.q.z),e(b.q.w)],av:[e(b.av.x),e(b.av.y),e(b.av.z)],pa:[e(b.pa.x),e(b.pa.y),e(b.pa.z)],thr:b.thr,fa:b.fa,cr:b.cr,crV:b.crV,ld:b.landed,ht:e(b.heat),m:e(b.main),l:e(b.lift),g:w.gen}}function hf(e,t){e.g!==w.gen&&!t||(b.tgt.set(e.p[0],e.p[1],e.p[2]),b.tv.set(e.v[0],e.v[1],e.v[2]),b.tq.set(e.q[0],e.q[1],e.q[2],e.q[3]),b.av.set(e.av[0],e.av[1],e.av[2]),b.pa.set(e.pa[0],e.pa[1],e.pa[2]),b.thr=e.thr,b.fa=e.fa,b.cr=e.cr,b.crV=e.crV,b.landed=e.ld,b.heat=e.ht,b.main=e.m,b.lift=e.l,b.vel.copy(b.tv),(t||!b.hasT||b.pos.distanceTo(b.tgt)>5e3)&&(b.pos.copy(b.tgt),b.q.copy(b.tq)),b.hasT=1)}function uf(){return{t:"sys",S:{doors:w.doors.map(e=>+e.toFixed(3)),ovr:w.ovr,cab:+w.cab.toFixed(3),lock:+w.lock.toFixed(3),cyc:w.cyc,vent:w.vent,br:w.br,hull:+w.hull.toFixed(1),pilot:w.pilot,auto:w.auto,autoC:w.autoC,clip:w.clip,reel:w.reel,gen:w.gen,dead:w.dead}}}function Zi(){oe.isHost&&ii(uf())}function df(e){const t=e.gen!==w.gen;Object.assign(w,e),e.clip&&e.clip.f?dt.sim={p:new B(e.clip.f[0],e.clip.f[1],e.clip.f[2]),v:new B(e.clip.f[3],e.clip.f[4],e.clip.f[5])}:dt.sim=null,t&&(b.hasT=0)}function _c(e,t,n){switch(e.t){case"hello":{if(!oe.isHost)return;n.send({t:"welcome",id:t,sys:uf().S,sh:bc()}),Et({k:"msg",m:(e.n||"Crew")+" boarded the ship"});break}case"welcome":{oe.myId=e.id,df(e.sys),hf(e.sh,!0),oe._cb&&(oe._cb(null),oe._cb=null);break}case"p":{const i=oe.isHost?t:e.id;SM(i,e),oe.isHost&&(e.id=t,void 0);break}case"sh":{(w.pilot||"h")!==oe.myId&&hf(e),oe.isHost&&void 0;break}case"sys":{oe.isHost||df(e.S);break}case"req":{oe.isHost&&wo(e.r,t);break}case"ev":{xo(e.e,e.from||t),oe.isHost&&void 0;break}case"hit":{e.to===oe.myId&&wM(e);break}case"tome":{xo(e.e,"h");break}}}function Ct(e){Ec(),oe.isHost?wo(e,oe.myId):ii({t:"req",r:e})}function TM(e,t){if(e===oe.myId)xo(t,"h");else{const n=oe.conns.get(e);n&&n.open&&n.send({t:"tome",e:t})}}function So(e,t,n,i){const r={t:"hit",to:e,dmg:t,head:n?1:0,why:i,from:oe.name};if(oe.isHost){const s=oe.conns.get(e);s&&s.open&&s.send(r)}else ii(r)}function wM(e){qn(e.dmg,e.why+" by "+e.from,e.head),nt.thud()}function xo(e,t){switch(e.k){case"msg":Fe(e.m,e.s||4,e.w),e.snd&&nt[e.snd]&&nt[e.snd]();break;case"gore":if(t===oe.myId)break;{const n=new B(...e.p);Ji(e.f,n,e.n),e.arm&&xi("arm",e.f,n,new B(...e.v),1),e.f==="s"&&Ic(n,"s",12)&&nt.splat()}break;case"throw":if(t===oe.myId)break;xi(e.ty,e.f,new B(...e.p),new B(...e.v),1);break;case"boom":{const n=new B(...e.p);EM(n);const i=tt.getWorldPosition(new B);!E.dead&&(E.f==="s"||i.distanceTo(n)<150)&&Mf("Ship destroyed — "+e.w);break}case"crush":{if(t===oe.myId)break;const n=new B(...e.p);Ji("s",n,90,3);for(const r of[-1,1])xi("leg","s",n.clone().add(new B(r*.12,0,0)),new B(De(-.8,.8),De(.2,1),De(-.8,.8)),1);const i=E.f==="s"?E.pos.distanceTo(n):999;Zd(1-i/35),Fe("☠ "+e.n+" got crushed under a door",4,1);break}case"blast":E.f==="s"&&!E.dead&&yi(Xi.copy(E.pos).setY(E.pos.y+1))==="lock"&&(E.vel.x+=9*e.p,E.vel.y+=1,Fe("Explosive decompression!",3,1)),nt.hiss();break;case"snd":nt[e.s]&&(!e.p||Ic(new B(...e.p),"s",25))&&nt[e.s]();break}}function Ic(e,t,n){return E.f!==t?!1:E.pos.distanceTo(e)<n}var To=()=>oe.name;function zs(e,t){TM(e,{k:"msg",m:t,w:1,snd:"deny"})}function wo(e,t){switch(e.k){case"dpos":{const n=e.i;if(w.dead)break;let i=ve(+e.v||0,0,1);if(to(n)&&w.doors[n]<=.03&&i>w.doors[n]&&(i=w.doors[n],e.rel))return zs(t,dc(n));w.doors[n]=i,w.dv[n]=e.rel?ve(+e.vel||0,-4,4):0,w.dgT[n]=e.rel?0:.3,i>.05&&(w.cyc=0);break}case"dshove":{const n=e.i;if(w.dead)break;if(e.v>0&&to(n)&&w.doors[n]<=.03)return zs(t,dc(n));w.dv[n]=ve(e.v,-4,4),w.dgT[n]=0,w.cyc=0;break}case"ovr":w.ovr^=1,Et({k:"msg",m:w.ovr?"⚠ AIRLOCK SAFETY OVERRIDE ENABLED":"Airlock safety restored",w:w.ovr,snd:"beep"});break;case"cycle":if(w.doors[2]>.05||w.doors[3]>.05)return zs(t,"Close both airlock doors to cycle");w.cyc=1,Et({k:"snd",s:"hiss"});break;case"seat":if(e.on){if(w.pilot&&w.pilot!==t)return zs(t,"Pilot seat is taken");w.pilot=t}else w.pilot===t&&(w.pilot=null);break;case"auto":if(!b.landed)return zs(t,"Auto launch only works from the ground");if(w.auto)break;w.auto=1,w.autoC=10,Et({k:"msg",m:"AUTO LAUNCH — T-10. Hold on to something.",s:4});break;case"autoDone":w.auto=0,Et({k:"msg",m:"Ascent complete. You have the ship.",s:5,snd:"beep"});break;case"plate":{const n=w.br.find(i=>i.id===e.id);n&&!n.pl&&(n.pl=1,Et({k:"snd",s:"thud"}));break}case"hammer":{const n=w.br.find(i=>i.id===e.id);n&&n.pl&&(n.h++,n.h>=5&&(w.br=w.br.filter(i=>i!==n),Et({k:"msg",m:"Breach sealed ✔",snd:"beep"})));break}case"crash":w.hull-=e.d;for(let n=0;n<e.n;n++)Vc();w.hull<=0&&Ro("Hull failure");break;case"destroy":Ro(e.w);break;case"clipTake":(!w.clip.h||w.clip.h===t)&&(w.clip={h:t,a:null,f:null});break;case"clipThrow":w.clip.h===t&&(w.clip={h:null,a:null,f:e.f},dt.sim={p:new B(e.f[0],e.f[1],e.f[2]),v:new B(e.f[3],e.f[4],e.f[5])});break;case"clipAttach":w.clip.h||(w.clip={h:null,a:e.id,f:null},dt.sim=null,Et({k:"msg",m:"Tether clipped onto "+(e.n||"crew")+"!"}));break;case"clipSelf":w.clip.h===t&&(w.clip={h:null,a:t,f:null});break;case"clipDetach":w.clip.a===t&&(w.clip={h:null,a:null,f:e.f},dt.sim={p:new B(e.f[0],e.f[1],e.f[2]),v:new B});break;case"reel":w.reel^=1;break}Zi()}function Vc(){if(w.br.length>=6)return;const e=Math.random();let t,n;if(e<.4)t=[De(-2.3,2.3),3.25,De(-12.5,9.2)],n=[0,1,0];else if(e<.7)t=[-2.75,De(.4,2.8),De(-12.5,9.2)],n=[-1,0,0];else{let i=De(-12.5,9.2);i>6.5&&i<9&&(i=De(-12.5,5.5)),t=[2.75,De(.4,2.8),i],n=[1,0,0]}w.br.push({id:w.brId++,p:t,n,pl:0,h:0,z:t[2]>6?"l":"c"}),Et({k:"msg",m:"⚠ HULL BREACH — "+(n[1]?"roof":n[0]<0?"left side":"right side"),w:1,snd:"clang"})}function Ro(e){w.dead||(w.dead=1,w.deadT=7,w.pilot=null,w.auto=0,Et({k:"boom",p:[b.pos.x,b.pos.y,b.pos.z],w:e}),Zi())}function RM(){w.dead=0,w.gen++,w.hull=100,w.br=[],w.doors=[0,0,0,0],w.dv=[0,0,0,0],w.dgT=[0,0,0,0],w.cab=1,w.lock=1,w.cyc=0,w.vent=0,w.ovr=0,w.clip={h:null,a:null,f:null},w.reel=0,w.auto=0,dt.sim=null,jd(),Zi(),ii(bc()),Et({k:"msg",m:"A new ship is waiting on the Earth launch pad",s:5})}var Lc=60,Uc=0,Dc=0,ff={outWas:!1};function CM(e){if(w.dead){w.deadT-=e,w.deadT<=0&&RM();return}for(let a=0;a<4;a++){if(w.dgT[a]>0){w.dgT[a]-=e;continue}if(Math.abs(w.dv[a])<.002){w.dv[a]=0;continue}if(w.dv[a]>0&&to(a)&&w.doors[a]<=.03){w.dv[a]=0;continue}let l=w.doors[a]+w.dv[a]*e;if(l<=0){if(w.dv[a]<-.9){const c=Yi[a];Et({k:"snd",s:"door",p:[c.m.position.x,c.m.position.y,c.m.position.z]})}w.dv[a]=w.dv[a]<-1.6?-w.dv[a]*.08:0,l=0}l>=1&&(l=1,w.dv[a]=w.dv[a]>1?-w.dv[a]*.12:0),w.dv[a]*=Math.exp(-1.4*e),w.doors[a]=l}const t=w.doors[3]>.05;if(t&&!ff.outWas){const a=hc(b.pos);w.lock>.15&&a<.5&&Et({k:"blast",p:w.lock}),w.lock=a,w.cyc=0}ff.outWas=t;const n=w.doors[2]>.05,i=w.doors[3]>.05,r=hc(b.pos);let s=0,o=0;for(const a of w.br)a.pl&&a.h>=3||(a.z==="l"?o++:s++);if(i&&(w.lock=Mn(w.lock,r,ve(e*2,0,1)),n&&(w.cab=Mn(w.cab,r,ve(e*.25,0,1)))),w.vent=i&&n&&w.cab>.04&&r<.5?1:0,n&&!i){const a=(w.cab*5+w.lock)/6;w.cab=Mn(w.cab,a,ve(e*3,0,1)),w.lock=Mn(w.lock,a,ve(e*3,0,1))}if(w.cab=Math.max(0,w.cab-s*.012*e),w.lock=Math.max(0,w.lock-o*.03*e),s===0&&!(n&&i)&&(w.cab=Math.min(1,w.cab+.025*e)),w.cyc&&!n&&!i&&(w.lock=Math.min(1,w.lock+e*.3),w.lock>=1&&(w.cyc=0)),w.auto===1&&(Uc+=e,Uc>=1&&(Uc=0,w.autoC--,w.autoC<=5&&w.autoC>0&&Et({k:"msg",m:"T-"+w.autoC,s:1.2,snd:"beep"}),w.autoC<=0&&(w.auto=2,Et({k:"msg",m:"LIFTOFF!",s:3})))),!b.landed&&!w.dead&&cc(b.body,b.alt)<.01){const a=at.reg==="b"?.045454545454545456:at.reg==="r"?.0625:.0038461538461538464;Lc-=e*a*60,Lc<=0&&(Lc=60*De(.6,1.4),w.hull-=3,Vc(),w.hull<=0&&Ro("Hull shredded by debris"))}dt.sim&&(w.clip.f=[dt.sim.p.x,dt.sim.p.y,dt.sim.p.z,dt.sim.v.x,dt.sim.v.y,dt.sim.v.z],w.reel&&dt.sim.p.distanceTo(Pn)<1&&(w.clip={h:null,a:null,f:null},dt.sim=null,w.reel=0,Zi())),Dc-=e,Dc<=0&&(Dc=w.dv.some(a=>Math.abs(a)>.01)||w.dgT.some(a=>a>0)?.066:.25,Zi())}var Ws=new B,Co=new B,bo=new B,it=new B,Nt=new B,Wt=new B,_o=new sn,as=new sn,pf=new B,Xi=new B,Hs=[[2.2,-1.4,-9],[-2.2,-1.4,-9],[2.2,-1.4,6],[-2.2,-1.4,6],[2.75,-.25,-15],[-2.75,-.25,-15],[2.75,-.25,9.75],[-2.75,-.25,9.75],[2.75,3.25,-13.25],[-2.75,3.25,-13.25],[2.75,3.25,9.75],[-2.75,3.25,9.75],[7,.4,0],[-7,.4,0],[7,.4,7],[-7,.4,7],[0,5,9],[0,1.2,11.6],[0,.3,-15]];function Qs(e){oe.isHost?Ro(e):ii({t:"req",r:{k:"destroy",w:e}}),b.cr=0}function Io(e,t){oe.isHost?wo({k:"crash",d:e,n:t},oe.myId):ii({t:"req",r:{k:"crash",d:e,n:t}})}function bM(e){if(w.dead)return;const[t,n]=Un(b.pos);b.body=t,b.alt=n;const i=Math.min(n,b.pos.length()-ei.R);_o.copy(b.q).invert(),Xa(b.pos,Ws);let r=Qe.pitch,s=Qe.yaw,o=Qe.roll,a=Qe.lat,l=Qe.vert;const c=Wt.subVectors(b.pos,t.pos).normalize();let u=null;if(w.auto===2){r=s=o=a=0,b.landed=0;const f=new B(0,1,0).applyQuaternion(b.q),A=new B().crossVectors(f,c),M=A.length();b.av.set(0,0,0),M>1e-4&&(as.setFromAxisAngle(A.normalize(),Math.min(Math.asin(Math.min(1,M)),e*.4)),b.q.premultiply(as)),u=Math.min(20+Math.max(0,n-Ut.padH)*.028,2500),b.thr=0,n>16e3&&(w.auto=0,oe.isHost?wo({k:"autoDone"},oe.myId):ii({t:"req",r:{k:"autoDone"}}))}const h=Xi.set(r*.8,s*.6,o*1.2);if(b.landed&&h.set(0,0,0),b.av.lerp(h,ve(e*3,0,1)),b.av.lengthSq()>1e-9&&(as.setFromAxisAngle(Nt.copy(b.av).normalize(),b.av.length()*e),b.q.multiply(as).normalize()),_o.copy(b.q).invert(),b.thr=ve(b.thr+Qe.thr*e*(b.thr>200?500:80),-60,1500),Co.copy(b.vel).applyQuaternion(_o),bo.copy(Ws).applyQuaternion(_o),b.fa||u!==null){const f=u!==null?u:l*30;it.set((a*25-Co.x)*1.5-bo.x,(f-Co.y)*1.5-bo.y,(-b.thr-Co.z)*.8-bo.z)}else it.set(a*15,l*25,-Qe.thrRaw*40);it.x=ve(it.x,-15,15),it.y=ve(it.y,-25,32),it.z=ve(it.z,-40,25),b.landed&&(l>.15||w.auto===2?b.landed=0:it.set(0,0,0)),b.main=Math.max(0,-it.z)/40+(b.cr?.4:0),b.lift=Math.max(0,it.y)/32;const d=cc(t,n),p=b.vel.length();Nt.copy(it).applyQuaternion(b.q),pf.copy(b.vel).multiplyScalar(-p*d*44e-5),b.landed?(b.vel.set(0,0,0),b.av.set(0,0,0),b.pa.copy(Ws).negate()):(b.pa.copy(Nt).add(pf),b.vel.addScaledVector(b.pa,e).addScaledVector(Ws,e));const v=new B(0,0,-1).applyQuaternion(b.q);if(b.cr)if(i<15e3){b.cr=0;const f=Math.min(b.crV,600);b.vel.copy(v).multiplyScalar(f),b.thr=f,b.crV=0,Fe("Cruise dropped — entering a gravity well",4,1)}else{const f=Math.min(15e4,i*.25);b.crV+=(f-b.crV)*Math.min(1,e*.5),b.pos.addScaledVector(v,b.crV*e),b.vel.multiplyScalar(Math.pow(.3,e))}b.pos.addScaledVector(b.vel,e);let g=-7*e;d>.02&&p>700&&(g+=(p-700)*d*.06*e);const m=b.pos.length();if(m<ei.R*4&&(g+=(ei.R*4-m)/ei.R*22*e),b.heat=ve(b.heat+g,0,120),b.heat>55&&!b.hw&&(b.hw=1,Et({k:"msg",m:"⚠ HULL OVERHEATING — slow down!",w:1,snd:"alarm"})),b.heat<30&&(b.hw=0),b.heat>=100)return Qs("burned up");if(m<ei.R*1.05)return Qs("fell into the Sun");if(t.gas&&n<0){if(n<-6e3)return Qs("crushed inside "+t.name);b.crashAcc+=-n/1200*e}b.crashAcc>2&&(Io(b.crashAcc,0),b.crashAcc=0),t.gas&&n<t.atm.h&&Pc(t),_M(t),IM()}function _M(e){if(!e.solid||b.pos.distanceTo(e.pos)-e.R>e.amp+80)return;let n=0,i=!0,r=!1;const s=new B,o=new B;for(let h=0;h<Hs.length;h++){s.set(Hs[h][0],Hs[h][1],Hs[h][2]).applyQuaternion(b.q).add(b.pos);const d=s.distanceTo(e.pos);o.subVectors(s,e.pos).divideScalar(d);const p=Za(e,o)-d;p>0&&(r=!0,h>3&&(i=!1),p>n&&(n=p))}if(!r)return;const a=new B().subVectors(b.pos,e.pos).normalize();b.pos.addScaledVector(a,n);const l=-b.vel.dot(a),c=new B().copy(b.vel).addScaledVector(a,l).length(),u=new B(0,1,0).applyQuaternion(b.q).dot(a);if(i&&u>.85&&l<7&&c<8)b.landed||(b.landed=1,b.cr=0,Fe("Touchdown on "+e.name+(l>4?" — hard landing!":""),4),Pc(e),nt.thud(),l>4&&Io(2,0)),b.vel.set(0,0,0),b.av.set(0,0,0);else if(l>0){const h=Math.max(0,l-6)*2.4+Math.max(0,c-15)*.4;if(b.vel.addScaledVector(a,l*1.3).multiplyScalar(.5),b.av.add(new B(De(-1,1),De(-1,1),De(-1,1)).multiplyScalar(Math.min(2,l*.05))),l>55)return Qs("smashed into "+e.name);h>1&&(Io(h,Math.floor(h/10)+(h>4?1:0)),Et({k:"snd",s:"boom"}))}}function IM(){if(!at.rocks.length)return;const e=new B;for(const t of at.rocks){if(b.pos.distanceTo(t.c)>t.r+20)continue;let i=0,r=new B;for(const o of Hs){e.set(o[0],o[1],o[2]).applyQuaternion(b.q).add(b.pos);const a=e.distanceTo(t.c);a<t.r&&t.r-a>i&&(i=t.r-a,r.subVectors(e,t.c).normalize())}if(!i)continue;b.pos.addScaledVector(r,i);const s=-b.vel.dot(r);if(s>0){b.vel.addScaledVector(r,s*1.4).multiplyScalar(.6),b.cr&&(b.cr=0,b.crV=0);const o=Math.max(0,s-4)*2.5;if(s>60)return Qs("hit an asteroid");o>1&&(Io(o,1+Math.floor(o/12)),Et({k:"snd",s:"boom"}))}}}function VM(e){if(!b.hasT)return;b.tgt.addScaledVector(b.tv,e);const t=Nt.set(0,0,-1).applyQuaternion(b.tq);b.cr&&b.tgt.addScaledVector(t,b.crV*e),b.av.lengthSq()>1e-9&&(as.setFromAxisAngle(Wt.copy(b.av).normalize(),b.av.length()*e),b.tq.multiply(as)),b.pos.addScaledVector(b.tv,e),b.cr&&b.pos.addScaledVector(t,b.crV*e),b.pos.lerp(b.tgt,ve(e*6,0,1)),b.q.slerp(b.tq,ve(e*8,0,1));const[n,i]=Un(b.pos);b.body=n,b.alt=i}function Pc(e){if(!E.visited.has(e.name)){E.visited.add(e.name);try{ta.setItem("deadorbit_log",JSON.stringify([...E.visited]))}catch{}Fe("🪐 Logbook: "+e.name+" explored ("+E.visited.size+"/"+dn.length+")",5),nt.beep()}}function Vo(){if(!(w.pilot===oe.myId))return Fe("Only the pilot can engage cruise",3,1);if(b.cr){b.cr=0,b.vel.set(0,0,-1).applyQuaternion(b.q).multiplyScalar(Math.min(b.crV,1500)),b.thr=Math.min(b.crV,1500),b.crV=0,Fe("Cruise disengaged");return}const[t,n]=Un(b.pos);b.body=t,b.alt=n;const i=Math.min(n,b.pos.length()-ei.R);if(i<15e3)return Fe("Too close to "+(i===n?t.name:"the Sun")+" for cruise (need 15 km)",3,1);if(b.landed)return Fe("Take off first",3,1);b.cr=1,b.crV=b.vel.length(),Fe("CRUISE DRIVE ENGAGED"),nt.beep()}function Bc(){if(w.pilot!==oe.myId)return Fe("Only the pilot can change flight assist",3,1);b.fa=b.fa?0:1,Fe("Flight assist "+(b.fa?"ON":"OFF — pure Newtonian, good luck"),3,!b.fa)}function os(e){is=(is+e+dn.length)%dn.length,Fe("Target: "+dn[is].name,2),nt.beep()}function Ks(){if(E.seat)E.seat=0,bn.L=bn.R=null,Ct({k:"seat",on:0}),E.pos.set(.6,0,-10.4),Fe("Left the pilot seat");else{if(w.pilot&&w.pilot!==oe.myId)return Fe("Seat taken",2,1);E.seat=1,Ct({k:"seat",on:1}),E.vel.set(0,0,0),E.yaw=0,Fe("Pilot seat. "+(vt()?"Y":"X")+" to stand up.",4)}}var dt={sim:null,throwT:0},LM=new B;function UM(e){const t=w.clip;if(t.h){if(t.h===oe.myId){for(const i of["L","R"])if(ye[i].held&&ye[i].held.type==="clip")return Nc(ye[i].held.mesh.getWorldPosition(e),e);return e.copy(Hn)}const n=$t.get(t.h);if(n){const i=n.s.il==="clip"?"L":"R";return Nc(Kn(n,i,e),e)}return e.copy(Hn)}if(t.a){if(t.a===oe.myId)return e.copy(E.pos).addScaledVector(Ns(LM),1),E.f==="w"&&Pe.g.worldToLocal(e),e;const n=$t.get(t.a);return n?Nc(Kn(n,"belt",e),e):e.copy(Hn)}return dt.sim?e.copy(dt.sim.p):e.copy(Hn)}function Nc(e,t){return t.copy(e),Pe.g.worldToLocal(t),t}function DM(e){if(dt.sim){const i=dt.sim;if(Do(Nt,"s"),i.v.addScaledVector(Nt,e),w.reel){const s=Wt.subVectors(Pn,i.p);s.length()>.3&&i.v.lerp(s.normalize().multiplyScalar(4),ve(e*3,0,1))}if(i.p.addScaledVector(i.v,e),i.p.distanceTo(Pn)>so){const s=Wt.subVectors(i.p,Pn).normalize();i.p.copy(Pn).addScaledVector(s,so);const o=i.v.dot(s);o>0&&i.v.addScaledVector(s,-o)}for(const s of mr)if(io(i.p,s,.02)&&!io(i.p,Gd)){i.v.multiplyScalar(-.3);break}if(dt.throwT>0){dt.throwT-=e;const s=Pe.g.localToWorld(Xi.copy(i.p));for(const[o,a]of $t)if(Kn(a,"mid",it).distanceTo(s)<.7){Ct({k:"clipAttach",id:o,n:a.s.n}),dt.throwT=0;break}}}const t=UM(new B),n=!w.clip.h&&!w.clip.a&&!dt.sim;if(Ac.visible=w.clip.h!==oe.myId,Ac.position.copy(n?Hn:t),lo.visible=!n,lo.visible){const i=Yd.attributes.position;i.setXYZ(0,Pn.x,Pn.y,Pn.z),i.setXYZ(1,t.x,t.y,t.z),i.needsUpdate=!0}}var Lo=()=>w.clip.h===oe.myId||w.clip.a===oe.myId,Ri=[new B,new B,new B],mf=[.2,.27,.22],Uo=new B,Ot=new B,ri=new B,lt=new B,pn=new B,gf=e=>e?e.atm?e.atm.h:2500:0,Af=new B;function vf(e,t){const[n,i]=Un(e);return!n||i>gf(n)?t.set(0,0,0):Xa(e,t)}function Do(e,t){if(t==="s"){e.copy(b.pa).negate(),!b.landed&&b.body&&b.alt>gf(b.body)&&(Xa(b.pos,Af),e.sub(Af));const n=e.length();return n>30&&e.multiplyScalar(30/n),e.applyQuaternion(Ti)}return vf(E.pos,e)}function PM(){Ns(Uo),ji(Ot),Ri[0].copy(E.pos).addScaledVector(Uo,.22),Ri[2].copy(Ot),Ri[1].addVectors(Ri[0],Ri[2]).multiplyScalar(.5)}function qs(e,t,n,i){const r=ve(e.x,n.min.x,n.max.x),s=ve(e.y,n.min.y,n.max.y),o=ve(e.z,n.min.z,n.max.z),a=e.x-r,l=e.y-s,c=e.z-o,u=a*a+l*l+c*c;if(u>t*t)return-Math.sqrt(u)+t;if(u>1e-10){const p=Math.sqrt(u);return i.set(a/p,l/p,c/p),t-p}const h=[e.x-n.min.x,n.max.x-e.x,e.y-n.min.y,n.max.y-e.y,e.z-n.min.z,n.max.z-e.z];let d=0;for(let p=1;p<6;p++)h[p]<h[d]&&(d=p);return i.set(0,0,0),i.setComponent(d>>1,d&1?1:-1),t+h[d]}var mn=new B;function Oc(e,t,n){E.pos.addScaledVector(e,t);for(const r of Ri)r.addScaledVector(e,t);const i=E.vel.dot(e);if(i<0){const r=-i;r>6.5?qn((r-6.5)*7,"Slammed into something at "+r.toFixed(0)+" m/s",n===2&&r>9):r>2.5&&nt.thud();const s=mn.lengthSq()>0;E.vel.addScaledVector(e,-i*(s?1:1.2))}mn.lengthSq()>0&&e.dot(mn)>.6&&(E.ground=1)}function BM(){E.ground=0;let e=9;for(let t=0;t<2;t++)for(let n=0;n<3;n++){const i=Ri[n],r=mf[n];if(E.f==="s"&&ro(i,no)<2)for(const a of mr){const l=qs(i,r,a,ri);l>0?Oc(ri,l,n):n===1&&-l+r<e&&(e=-l+r)}lt.copy(i),E.f==="s"&&Pe.g.localToWorld(lt);const[s,o]=Un(lt);if(s&&s.solid&&o<s.amp+50){const a=lt.distanceTo(s.pos);pn.subVectors(lt,s.pos).divideScalar(a);const l=Za(s,pn),c=l+r-a;n===1&&a-l-r<e&&(e=a-l-r),c>0&&(E.f==="s"&&pn.applyQuaternion(Ti),Oc(pn,c,n),E.f,Pc(s))}for(const a of at.rocks){const l=lt.distanceTo(a.c);l<a.r+r+.5&&(n===1&&l-a.r-r<e&&(e=l-a.r-r),l<a.r+r&&(pn.subVectors(lt,a.c).normalize(),E.f==="s"&&pn.applyQuaternion(Ti),Oc(pn,a.r+r-l,n)))}}E.near=e}function NM(){if(E.f==="s"&&!E.seat){if(ro(E.pos,no)>42&&!Lo()){const e=Pe.g.localToWorld(E.pos.clone()),t=E.vel.clone().applyQuaternion(b.q).add(b.vel);b.cr&&t.addScaledVector(new B(0,0,-1).applyQuaternion(b.q),b.crV),E.wq.copy(b.q),E.pos.copy(e),E.vel.copy(t),E.f="w",Fe("You drifted away from the ship!",4,1)}}else if(E.f==="w"){const e=Pe.g.worldToLocal(E.pos.clone());if(ro(e,no)<38&&!w.dead){const t=E.vel.clone().sub(b.vel).applyQuaternion(Ti),n=Ti.clone().multiply(E.wq).multiply(mo.setFromAxisAngle(Is,E.yaw)),i=new Pr().setFromQuaternion(n,"YXZ");E.yaw=i.y,E.pos.copy(e),E.vel.copy(t),E.f="s",Fe("Back near the ship",2)}}}var bt={L:{},R:{}},Fc={L:{},R:{}},ct=new Set,Ys=[0,0,0],kc=[0,0,0],Po=0,Bo=0,Gc=0,zc=0;function OM(e){const t={grip:0,trig:0,x:0,y:0,a:0,b:0,st:0},n=Vs(e);if(!n||!n.src.gamepad)return t;const i=n.src.gamepad,r=i.buttons,s=i.axes;return t.trig=r[0]?r[0].value:0,t.grip=r[1]?r[1].value:0,t.st=r[3]&&r[3].pressed?1:0,t.a=r[4]&&r[4].pressed?1:0,t.b=r[5]&&r[5].pressed?1:0,t.x=s.length>=4?s[2]:s[0]||0,t.y=s.length>=4?s[3]:s[1]||0,t}var Ci=(e,t)=>bt[e][t]>.5&&!(Fc[e][t]>.5),Wc=(e,t)=>!(bt[e][t]>.5)&&Fc[e][t]>.5,No=0;function FM(e){if(E.dead){E.deadT-=e,E.deadT<=0&&!w.dead&&Ef();return}if(E.seat){E.f="s",E.pos.copy(pM),E.vel.set(0,0,0),E.yaw=0,w.pilot&&w.pilot!==oe.myId&&(E.seat=0);return}Do(it,E.f),mn.copy(it).negate();const t=mn.length();if(t>.3?mn.divideScalar(t):mn.set(0,0,0),E.f==="w"&&t>.3){const h=new B(0,1,0).applyQuaternion(E.wq),d=new sn().setFromUnitVectors(h,mn).multiply(E.wq);E.wq.slerp(d,ve(e*2,0,1))}const n=ye.L.anc||ye.R.anc;if(n||E.vel.addScaledVector(it,e),E.f==="s"&&w.vent){const h=yi(Xi.copy(E.pos).setY(E.pos.y+1));if(h!=="out"){const p=(h==="cab"?new B(0,1.1,6.2):new B(3.2,1.3,7.8)).sub(E.pos);p.length()>.2&&E.vel.addScaledVector(p.normalize(),22*w.cab*e)}}if(Lo()&&E.f==="s"){const h=E.pos.clone().add(new B(0,1,0)),d=h.distanceTo(Pn),p=vt()?bt.R.b:ct.has("KeyR");if(w.reel||p){const v=Wt.subVectors(Pn,h).normalize();E.vel.lerp(v.multiplyScalar(2.8),ve(e*3,0,1))}if(d>so){const v=Wt.subVectors(h,Pn).normalize();E.pos.addScaledVector(v,so-d);const g=E.vel.dot(v);g>0&&E.vel.addScaledVector(v,-g*1.1)}}let i=0,r=0,s=0,o=0,a=0;vt()?(i=bt.L.x,r=-bt.L.y,s=bt.L.st,o=Ci("R","a"),Math.abs(bt.R.x)>.7&&No<=0&&(E.yaw-=Math.sign(bt.R.x)*Math.PI/6,No=.3),Math.abs(bt.R.x)<.3&&(No=0)):(i=(ct.has("KeyD")?1:0)-(ct.has("KeyA")?1:0),r=(ct.has("KeyW")?1:0)-(ct.has("KeyS")?1:0),s=ct.has("ShiftLeft"),o=ct.has("Space")&&!E._jd,E._jd=ct.has("Space"),a=ct.has("KeyG")),No-=e,E.pushCd-=e;const l=Os(new B),c=new B;Ns(Uo),c.crossVectors(l,Uo).normalize();const u=E.f==="s"&&w.vent&&yi(Xi.copy(E.pos).setY(E.pos.y+1))!=="out";if(E.legless&&(s=0,o=0,i*=.25,r*=.25),t>.5&&E.ground&&!u){const h=l.clone().addScaledVector(mn,-l.dot(mn)).normalize(),d=new B().crossVectors(h,mn).normalize(),p=h.multiplyScalar(r).addScaledVector(d,i);p.lengthSq()>1&&p.normalize(),p.multiplyScalar(s?4.5:2.6);const v=E.vel.dot(mn),g=E.vel.clone().addScaledVector(mn,-v);g.lerp(p,ve(e*10,0,1)),E.vel.copy(g).addScaledVector(mn,v),o&&E.vel.addScaledVector(mn,Math.min(6,3.2+(9.8-Math.min(9.8,t))*.35))}else if(!n){const h=l.clone().multiplyScalar(r).addScaledVector(c,i);if(!vt()&&h.lengthSq()>.01){if(h.normalize(),E.near<.75)E.vel.lerp(h.multiplyScalar(s?2.6:1.5),ve(e*4,0,1));else if(t<.5){E.vel.addScaledVector(h,(s?3:2)*e);const d=E.vel.length();d>3.5&&E.vel.multiplyScalar(3.5/d)}}o&&E.pushCd<=0&&E.near<.75&&(E.vel.addScaledVector(l,3.5),E.pushCd=.5),a&&E.near<.75&&E.vel.multiplyScalar(Math.exp(-10*e))}if(vt()&&t<.5&&!n&&!E.seat){let h=!1;for(const d of["L","R"]){if(!E.arms[d]||ye[d].held||ti[d]||bn[d]||!(bt[d].grip>.5))continue;const p=Nt.subVectors(ye[d].vel,E.vel);p.length()>.3&&(E.vel.addScaledVector(p,-2.4*e),h=!0)}if(h){const d=E.vel.length();d>5&&E.vel.multiplyScalar(5/d),E.swimTip||(E.swimTip=1)}else!E.swimTip&&t<.5&&(E.swimTip=1,Fe("Zero-g: hold grip and pull your arms back to swim",6))}if(t>.5&&E.ground&&!u&&i===0&&r===0&&E.vel.multiplyScalar(Math.exp(-6*e)),n||E.pos.addScaledVector(E.vel,e),Sc(),PM(),E.f==="s"){for(const h of Yi)if(h.spd<-1.1&&h.t>0){for(let d=0;d<3;d++)if(qs(Ri[d],mf[d],h.s,ri)>0&&h.crushCd<=0){h.crushCd=1;const p=h.axis==="x"?"z":"x",v=Ri[1][p]-(h.base.min[p]+h.base.max[p])/2;E.vel.setComponent(p==="x"?0:2,(v>=0?1:-1)*2),kM(h,v>=0?1:-1);break}}}BM(),NM()}function kM(e,t){if(E.legless||E.dead)return;E.legless=1,E.ripT=0,E.bleed=0;const n=e.axis==="x"?"z":"x",i=E.pos.clone().add(new B(0,.3,0));for(const r of[-1,1]){const s=new B(De(-.6,.6),De(.2,1),De(-.6,.6));s.setComponent(n==="x"?0:2,-t*De(.5,1.5)),xi("leg","s",i.clone().add(new B(r*.12,0,0)),s)}Ji("s",i,90,3);for(let r=0;r<14;r++)ef(i.clone().add(new B(De(-.6,.6),.005,De(-.6,.6))),Qn,De(.05,.14));Zd(1),nt.splat(),Ar=.8,Et({k:"crush",p:[i.x,i.y,i.z],ax:n,side:t,n:To()}),vt()&&GM(),Fe("THE DOOR TORE YOUR LEGS OFF — crawl...",7,1)}function GM(){for(const e of _d)try{const t=e.src&&e.src.gamepad&&e.src.gamepad.hapticActuators;t&&t[0]&&t[0].pulse(1,600)}catch{}}function Ef(){E.dead=0,E.legless=0,E.lowY=0,E.ripT=0,E.hp=100,E.o2=100,E.food=Math.max(E.food,70),E.water=Math.max(E.water,70),E.arms={L:1,R:1},E.visor=0,E.bleed=0,E.seat=0,E.f="s";const e=$a[E.pod]||$a[0];E.pos.copy(e).add(new B(.6,0,0)),E.vel.set(0,0,0),E.yaw=-Math.PI/2,vn.getElementById("dead").style.display="none",ks.material.opacity=0,Fe("You wake up in your sleep pod",3)}var Ar=0;function qn(e,t,n,i){E.dead||e<=0||(E.hp-=e,i||(Ar=Math.min(.7,Ar+e/40),e>6&&(ji(Ot),Ji(E.f,Ot.clone().add(new B(0,-.4,0)),Math.min(30,Math.floor(e)),1.2))),n&&e>8&&!E.visor&&(E.visor=1,Fe("Your visor cracked! Fix it with duct tape.",5,1),nt.clang()),E.hp<=0&&Mf(t))}function Mf(e){if(!E.dead){E.dead=1,E.deadT=6,E.hp=0,E.cause=e,ji(Ot),Ji(E.f,Ot,60,2.5),nt.splat(),Et({k:"gore",f:E.f,p:[Ot.x,Ot.y,Ot.z],n:60}),Et({k:"msg",m:"☠ "+To()+": "+e,w:1});for(const t of["L","R"])ye[t].held&&ls(t,new B);E.seat&&(E.seat=0,Ct({k:"seat",on:0})),w.clip.a===oe.myId&&Ct({k:"clipDetach",f:[E.pos.x,E.pos.y+1,E.pos.z,0,0,0]}),ye.L.anc=ye.R.anc=null,vn.getElementById("dead").style.display="flex",vn.getElementById("dcause").textContent=e}}function yf(e){if(!E.arms[e]||E.dead)return;const t=ye[e].pos.clone();ye[e].held&&ls(e,new B),ye[e].anc=null,E.arms[e]=0,E.bleed=30,qn(25,"Lost an arm to a door");const n=new B(De(-1,1),De(-.5,1),De(-1,1));xi("arm","s",t,n),Ji("s",t,45,2.4),nt.splat(),nt.door(),Et({k:"gore",f:"s",p:[t.x,t.y,t.z],n:45,arm:1,v:[n.x,n.y,n.z]}),Fe("THE DOOR TOOK YOUR "+(e==="L"?"LEFT":"RIGHT")+" ARM OFF",6,1),Et({k:"msg",m:To()+" lost an arm in a door!",w:1})}var Hc=0;function zM(e){if(E.dead)return;ji(Ot),tt.getWorldPosition(lt);const t=E.f==="s"?yi(Ot):"out",n=t==="cab"?w.cab:t==="lock"?w.lock:hc(lt);if(E.zone=t,E.press=n,E.o2=100,E.legless&&(E.ripT+=e,E.lowY=Math.min(1.05,E.ripT*2.5),qn(e*10,"Legs torn off by a door — bled out",0,1),Math.random()<e*25&&Ji(E.f,E.pos.clone().addScaledVector(Ns(sf),.15),2,.8)),E.food=Math.max(0,E.food-e*100/1200),E.water=Math.max(0,E.water-e*100/840),E.food<=0&&qn(e*.5,"Starved",0,1),E.water<=0&&qn(e*.6,"Died of thirst",0,1),t==="out"){const[i,r]=Un(lt);if(i.venus&&r<aM.atm.h&&qn(e*4,"Cooked alive on Venus",0,1),i.hot&&r<2500){const s=Wt.copy(lt).negate().normalize();pn.subVectors(lt,i.pos).normalize().dot(s)>.15&&qn(e*2,"Burned on the sunlit side of Mercury",0,1)}i.gas&&r<0&&qn(e*12,"Crushed in the depths of "+i.name,0,1),lt.length()<ei.R*3&&qn(e*10,"Burned by the Sun",0,1)}if(E.bleed>0&&(E.bleed-=e,qn(e*.8,"Bled out",0,1),Math.random()<e*8))for(const i of["L","R"])E.arms[i]||Ji(E.f,ye[i].pos,1,.6);E.food>30&&E.water>30&&E.bleed<=0&&E.o2>0&&(E.hp=Math.min(100,E.hp+e*.5)),Hc-=e,Hc<=0&&(Hc=1.1,(E.f==="s"&&(w.br.length||w.vent)&&t!=="out"||b.heat>60||E.legless)&&nt.alarm())}var Uy=new B,Tn=new B;function Sf(e,t){const n=t.type;ji(Ot);const i=vt()?ye[e].pos.distanceTo(Ot)<.32:!0;if(n==="food"||n==="water"){if(!i)return Fe("Bring it to your face",2);n==="food"?E.food=Math.min(100,E.food+40):E.water=Math.min(100,E.water+45),nt.eat(),Js(e),Fe(n==="food"?"Ate a ration pack":"Drank a water pouch",2)}else if(n==="tape"){if(!i)return Fe("Bring the tape to your visor",2);if(!E.visor)return Fe("Your visor is fine",2);E.visor=0,Js(e),Fe("Visor taped up",3),nt.eat()}else if(n==="o2")E.o2=100,Js(e),Fe("Suit oxygen refilled",2),nt.hiss();else if(n==="plate"){const r=Qc(ye[e].pos,vt()?.6:1.6,0,e);if(!r)return Fe("Hold the plate over a breach — from OUTSIDE the hull",3);Ct({k:"plate",id:r.id}),Js(e),Fe("Plate placed — now hammer it 5 times",3)}else n==="clip"?(Ct({k:"clipSelf"}),Js(e),Fe("Tether clipped to your suit",3)):n==="hammer"&&!vt()&&(Oo=.25,WM())}function Js(e){const t=ye[e].held;t&&(ye[e].held=null,po(t))}function Qc(e,t,n,i){if(E.f!=="s"||(ji(Ot),yi(Ot)!=="out"))return null;let r=null,s=1e9;for(const o of w.br){if(!!o.pl!=!!n)continue;const a=Xi.set(o.p[0],o.p[1],o.p[2]);let l;if(vt()||i){if(l=a.distanceTo(e),l>t)continue}else{Os(Wt);const c=Nt.subVectors(a,Ot).dot(Wt);if(c<0||c>t||(l=Nt.copy(Ot).addScaledVector(Wt,c).distanceTo(a),l>.6))continue}l<s&&(s=l,r=o)}return r}var Oo=0;function WM(){ji(Ot),Os(Wt);const e=Ot.clone().addScaledVector(Wt,1.1),t=Qc(e,1.6,1);if(nt.thud(),t){Ct({k:"hammer",id:t.id}),nt.clang();return}tt.getWorldPosition(lt),tt.getWorldDirection(Nt);for(const[n,i]of $t){Kn(i,"head",it);const r=Xi.subVectors(it,lt).dot(Nt);if(r>0&&r<1.8&&lt.clone().addScaledVector(Nt,r).distanceTo(it)<.45){So(n,22,1,"Hammered"),nt.clang(),Et({k:"gore",f:i.s.f,p:Kc(i,"head"),n:12});return}Kn(i,"mid",it);const s=Xi.subVectors(it,lt).dot(Nt);if(s>0&&s<1.8&&lt.clone().addScaledVector(Nt,s).distanceTo(it)<.5){So(n,16,0,"Hammered"),Et({k:"gore",f:i.s.f,p:Kc(i,"mid"),n:8});return}}}function Kc(e,t){const n=Kn(e,t,new B);return e.s.f==="s"&&Pe.g.worldToLocal(n),[n.x,n.y,n.z]}function xf(e){const t=ss(e).getWorldQuaternion(new sn).premultiply(Ti);return new Pr().setFromQuaternion(t,"YXZ").y}function HM(e,t){const n=ti[e],i=Yi[n.i],r=ye[e];let s=ve(n.p0+(r.pos[i.axis]-n.h0)/i.off,0,1);if(to(i.i)&&i.t<=.03&&s>i.t){s=i.t;const o=performance.now();o-n.dn>1500&&(n.dn=o,Fe(dc(i.i),2,1),nt.deny())}n.vel=Mn(n.vel,(s-i.t)/Math.max(t,.001),.4),i.t=s,n.st-=t,n.st<=0&&(n.st=.05,Ct({k:"dpos",i:i.i,v:s}))}function Tf(e){const t=ti[e];if(!t)return;ti[e]=null;const n=Yi[t.i];Ct({k:"dpos",i:n.i,v:n.t,rel:1,vel:ve(t.vel,-4,4)})}function js(e,t){t.held=e,ye[e].held=t,ss(e).add(t.mesh),t.mesh.position.set(0,0,-.04),t.mesh.rotation.set(0,0,0),t.type==="plate"&&(t.mesh.rotation.x=-Math.PI/2),t.thrown=!1,t.owner="me",!vt()&&e==="R"&&t.mesh.position.set(0,0,-.05),nt.thud()}function ls(e,t){const n=ye[e].held;if(!n)return;if(ye[e].held=null,n.type==="clip"){po(n);const r=ye[e].pos;Ct({k:"clipThrow",f:[r.x,r.y,r.z,t.x,t.y,t.z]}),dt.throwT=t.length()>1?3:0;return}rf().attach(n.mesh),n.f=E.f,n.pos.copy(n.mesh.position),n.vel.copy(t),n.held=null,n.age=0,n.thrown=t.length()>3,n.thrown&&oe.online&&Et({k:"throw",ty:n.type,f:n.f,p:[n.pos.x,n.pos.y,n.pos.z],v:[t.x,t.y,t.z]})}function wf(e,t){if(ye[e].held||!E.arms[e])return;const n=xi(t,E.f,ye[e].pos.clone());js(e,n)}function QM(e){const t=ye[e].pos;let n=null,i=vt()?.2:2.2;for(const r of ni){if(r.held||r.f!==E.f)continue;const s=vt()?r.pos.distanceTo(t):bi(r.pos);s<i&&(i=s,n=r)}if(n)return js(e,n),!0;if(E.f==="s"){for(const s of pc)if((vt()?s.p.distanceTo(t):bi(s.p,s.r))<(vt()?s.r:9))return wf(e,s.type),!0;if(!w.clip.h&&!w.clip.a){const s=dt.sim?dt.sim.p:Hn;if((vt()?s.distanceTo(t):bi(s,.25))<(vt()?.2:9)){Ct({k:"clipTake"});const a=xi("clip","s",t.clone());return js(e,a),!0}}}return!1}function bi(e,t=.25){ji(Ot),Os(Wt),Nt.subVectors(e,Ot);const n=Nt.dot(Wt);return n<0||n>2.2?99:Nt.addScaledVector(Wt,-n).length()<t?n:99}function KM(){if(!(E.f!=="s"||E.dead))for(const e of fc){e.cd-=1/72;for(const t of["L","R"]){if(!E.arms[t])continue;const n=ye[t].pos.distanceTo(e.p);if(n<.075&&e.arm&&e.cd<=0)e.arm=0,e.cd=.5,e.act(),nt.beep(),e.m.scale.set(1,.4,1);else if(n>.15&&!e.arm){let i=!0;for(const r of["L","R"])ye[r].pos.distanceTo(e.p)<.15&&(i=!1);i&&(e.arm=1,e.m.scale.set(1,1,1))}}}}var Fo="";function qM(){if(Fo="",E.dead)return null;if(E.f==="s"){let e=null,t=9;for(const n of fc){const i=bi(n.p,.1);i<t&&(t=i,e={kind:"btn",b:n,label:n.text})}for(const n of pc){const i=bi(n.p,n.r);i<t&&(t=i,e={kind:"src",s:n,label:"take "+n.type})}if(!w.clip.h&&!w.clip.a){const n=bi(dt.sim?dt.sim.p:Hn,.25);n<t&&(t=n,e={kind:"clip",label:"take tether clip"})}for(const n of ni){if(n.held||n.f!==E.f)continue;const i=bi(n.pos,.25);i<t&&(t=i,e={kind:"item",it:n,label:"pick up "+n.type})}for(const n of Yi)for(const i of[...kd(n),n.t<.5?n.m.position.clone().setY(1.2):n.base.min.clone().add(n.base.max).multiplyScalar(.5).setY(1.2)]){const r=bi(i,.45);r<t&&(t=r,e={kind:"door",d:n,label:n.t<.5?"slide door open":"SLAM door shut"})}return e&&(Fo="[E] "+e.label),e}for(const e of ni){if(e.held||e.f!==E.f)continue;if(bi(e.pos,.25)<9)return Fo="[E] pick up "+e.type,{kind:"item",it:e}}return null}function YM(e){for(const t of["L","R"]){const n=ye[t],i=ss(t);i.getWorldPosition(Tn),Ao(Tn,n.pos),n.pinit||(n.prev.copy(n.pos),n.pinit=1),n.vel.lerp(Nt.subVectors(n.pos,n.prev).divideScalar(Math.max(e,.001)),.5),n.prev.copy(n.pos),Tn.set(0,0,-.3),i.localToWorld(Tn),Ao(Tn,n.hpos),n.hvel.lerp(Nt.subVectors(n.hpos,n.hprev).divideScalar(Math.max(e,.001)),.5),n.hprev.copy(n.hpos),n.cd-=e}if(!E.dead){if(vt()){for(const t of["L","R"]){const n=ye[t];if(!E.arms[t]){n.held&&ls(t,new B),n.anc=null,Tf(t),bn[t]=null;continue}if(ti[t]){Wc(t,"grip")?Tf(t):HM(t,e);continue}if(bn[t]){(Wc(t,"grip")||!E.seat)&&(bn[t]=null);continue}if(Ci(t,"grip")&&!n.held&&E.f==="s"){if(n.pos.distanceTo(zd())<.15||n.pos.distanceTo(Wd())<.15){const i=n.pos.distanceTo(zd())<n.pos.distanceTo(Wd());if(w.pilot&&w.pilot!==oe.myId){Fe(Go(w.pilot)+" is flying",2,1);continue}E.seat||Ks(),bn[t]=i?"stick":"thr",i&&(Sn.yaw0=xf(t)),nt.thud();continue}if(!E.seat){const i=fM(n.pos,.15);if(i){ti[t]={i:i.i,p0:i.t,h0:n.pos[i.axis],vel:0,st:0,dn:0},nt.thud();continue}}}if(!E.seat){if(Ci(t,"grip")&&!n.held&&!QM(t)){let i=!1;if(E.f==="s"){for(const r of mr)if(qs(n.pos,.12,r,ri)>0){i=!0;break}}if(!i){lt.copy(n.pos),E.f==="s"&&Pe.g.localToWorld(lt);const[r,s]=Un(lt);r&&r.solid&&lt.distanceTo(r.pos)<Za(r,pn.subVectors(lt,r.pos).normalize())+.15&&(i=!0);for(const o of at.rocks)lt.distanceTo(o.c)<o.r+.15&&(i=!0);for(const[o,a]of $t)Kn(a,"mid",it).distanceTo(lt)<.45&&(i=!0)}if(i){n.anc=n.pos.clone();const r=t==="L"?"R":"L";ye[r].anc=null}}Wc(t,"grip")&&(n.held&&ls(t,n.vel.clone().multiplyScalar(1.15).add(E.vel)),n.anc&&(n.anc=null)),Ci(t,"trig")&&n.held&&Sf(t,n.held)}}for(const t of["L","R"]){const n=ye[t];if(n.anc){const i=Nt.subVectors(n.anc,n.pos);E.pos.add(i),E.vel.lerp(i.divideScalar(Math.max(e,.001)),.35),E.vel.length()>8&&E.vel.setLength(8)}}for(const t of["L","R"]){const n=ye[t];if(!n.held||n.held.type!=="hammer"||n.cd>0)continue;const i=n.hvel.length();if(i<2.2)continue;const r=Qc(n.hpos,.35,1,"hammerTip");if(r){Ct({k:"hammer",id:r.id}),nt.clang(),n.cd=.3;continue}Tn.set(0,0,-.3),ss(t).localToWorld(Tn);for(const[s,o]of $t){const a=Kn(o,"head",it).distanceTo(Tn)<.3,l=Kn(o,"mid",it).distanceTo(Tn)<.4;if(a||l){So(s,Math.round(10+i*3),a,"Hammered"),Et({k:"gore",f:o.s.f,p:Kc(o,a?"head":"mid"),n:10}),nt.clang(),n.cd=.5;break}}}KM(),Ci("L","st")&&!E.seat&&(E.lampOn^=1),!E.seat&&Ci("L","a")&&w.clip.a===oe.myId&&(Ct({k:"clipDetach",f:[E.pos.x,E.pos.y+1,E.pos.z,0,0,0]}),Fe("Unclipped from the tether",2))}else{const t=qM();if(ct.has("KeyE")&&!E._ed&&!E.seat){if(t){if(t.kind==="btn")t.b.act(),nt.beep();else if(t.kind==="door")Ct({k:"dshove",i:t.d.i,v:t.d.t<.5?2.2:-2.8}),nt.thud();else if(t.kind==="item"){const i=!ye.R.held&&E.arms.R?"R":!ye.L.held&&E.arms.L?"L":null;i&&js(i,t.it)}else if(t.kind==="src"){const i=!ye.R.held&&E.arms.R?"R":!ye.L.held&&E.arms.L?"L":null;i&&wf(i,t.s.type)}else if(t.kind==="clip"){const i=!ye.R.held&&E.arms.R?"R":!ye.L.held&&E.arms.L?"L":null;i&&(Ct({k:"clipTake"}),js(i,xi("clip","s",ye[i].pos.clone())))}}}else ct.has("KeyE")&&!E._ed&&E.seat;E._ed=ct.has("KeyE");const n=ye.R.held?"R":ye.L.held?"L":null;if(Ys[0]&&!kc[0]&&n&&!E.seat&&Sf(n,ye[n].held),Ys[2]&&!kc[2]&&n&&!E.seat&&(Os(Wt),ls(n,Wt.multiplyScalar(9).add(E.vel))),ct.has("KeyQ")&&!E._qd&&n&&!E.seat&&ls(n,E.vel.clone()),E._qd=ct.has("KeyQ"),ct.has("KeyU")&&!E._ud&&w.clip.a===oe.myId&&(Ct({k:"clipDetach",f:[E.pos.x,E.pos.y+1,E.pos.z,0,0,0]}),Fe("Unclipped from the tether",2)),E._ud=ct.has("KeyU"),ct.has("KeyF")&&!E._fd&&(E.lampOn^=1),E._fd=ct.has("KeyF"),Oo>0){Oo-=e;const i=ye.R.held?"R":"L";ye[i].held&&(ye[i].held.mesh.rotation.x=-Math.sin(Oo/.25*Math.PI)*1.4)}}for(const t of ni)if(!(!t.thrown||t.ghost||t.held)){if(t.vel.length()<4){t.thrown=!1;continue}t.mesh.getWorldPosition(Tn);for(const[n,i]of $t)if(Kn(i,"mid",it).distanceTo(Tn)<.45||Kn(i,"head",it).distanceTo(Tn)<.3){So(n,Math.round(t.vel.length()*2.5),0,"Hit by a thrown "+t.type),t.thrown=!1,t.vel.multiplyScalar(-.3);break}}}}function JM(e){for(let i=ni.length-1;i>=0;i--){const r=ni[i];if(r.held){r.mesh.getWorldPosition(Tn),Ao(Tn,r.pos);continue}if(r.age+=e,r.age>(r.type==="arm"||r.type==="leg"?240:120)){po(r);continue}if(r.f==="s"){if(Do(it,"s"),r.vel.addScaledVector(it,e),w.vent&&yi(r.pos)!=="out"){const a=yi(r.pos)==="cab"?new B(0,1.1,6.2):new B(3.2,1.3,7.8);r.vel.addScaledVector(a.sub(r.pos).normalize(),20*e)}}else vf(r.pos,it),r.vel.addScaledVector(it,e);if(r.pos.addScaledVector(r.vel,e),r.f==="s"){for(const a of mr){const l=qs(r.pos,.07,a,ri);if(l>0){r.pos.addScaledVector(ri,l);const c=r.vel.dot(ri);c<0&&(r.vel.addScaledVector(ri,-c*1.4),r.vel.multiplyScalar(.8),-c>3&&Ic(r.pos,"s",10)&&nt.thud())}}if(ro(r.pos,no)>60){po(r);continue}}lt.copy(r.pos),r.f==="s"&&Pe.g.localToWorld(lt);const[s]=Un(lt);if(s&&s.solid){const a=lt.distanceTo(s.pos);pn.subVectors(lt,s.pos).divideScalar(a);const l=Za(s,pn);if(a<l+.07){r.f==="s"&&pn.applyQuaternion(Ti),r.pos.addScaledVector(pn,l+.07-a);const c=r.vel.dot(pn);c<0&&r.vel.addScaledVector(pn,-c*1.3).multiplyScalar(.7)}}r.mesh.position.copy(r.pos);const o=jM(r)>.5&&r.vel.length()<.3?0:1;r.mesh.rotation.x+=r.spin.x*e*o,r.mesh.rotation.y+=r.spin.y*e*o}for(const i of[co,$d]){Do(it,i===co?"s":"w");let r=0;for(let s=i.list.length-1;s>=0;s--){const o=i.list[s];if(o.l-=.016,o.l<=0){i.list.splice(s,1);continue}if(i===co){o.v.addScaledVector(it,e),o.p.addScaledVector(o.v,e);let a=!1;for(const l of mr)if(qs(o.p,o.s,l,ri)>0){ef(o.p,ri,o.s),a=!0;break}if(a){i.list.splice(s,1);continue}}else o.p.addScaledVector(o.v,e)}for(const s of i.list)uo.setScalar(s.s),ho.compose(s.p,Mc.identity(),uo),i.m.setMatrixAt(r++,ho);i.m.count=r,i.m.instanceMatrix.needsUpdate=!0}let t=0;for(const i of gr.list)Mc.setFromUnitVectors(mM,i.n),uo.set(i.s,i.s,i.s),tf.copy(i.p).addScaledVector(i.n,.005),ho.compose(tf,Mc,uo),gr.m.setMatrixAt(t++,ho);gr.m.count=t,gr.m.instanceMatrix.needsUpdate=!0;const n=w.cab>.03||w.lock>.03;for(const i of w.br){if(i.pl&&i.h>=3)continue;const r=i.z==="l"?w.lock:w.cab;if(r>.03&&Math.random()<e*30*r){const s=new B(...i.n);nf(new B(...i.p).addScaledVector(s,.05),s.multiplyScalar(De(2,5)).add(new B(De(-.6,.6),De(-.6,.6),De(-.6,.6))))}}w.vent&&Math.random()<e*60&&nf(new B(2.8,De(.4,2.2),De(7.1,8.5)),new B(De(5,9),De(-1,1),De(-1,1)));for(let i=Nn.list.length-1;i>=0;i--){const r=Nn.list[i];if(r.l-=e,r.l<=0){Nn.list.splice(i,1);continue}r.p.addScaledVector(r.v,e)}for(let i=0;i<Nn.n;i++){const r=Nn.list[i];r?Nn.p.set([r.p.x,r.p.y,r.p.z],i*3):Nn.p.set([0,-999,0],i*3)}Nn.g.attributes.position.needsUpdate=!0;for(let i=fo.length-1;i>=0;i--){const r=fo[i];r.t+=e,r.m.scale.setScalar(5+r.t*60),r.m.material.opacity=Math.max(0,1-r.t/2.2),r.t>2.2&&(Tt.remove(r.m),fo.splice(i,1))}}function jM(e){return e.f==="s"?b.pa.length():Xa(e.pos,Ws).length()}var ko=new Map;function ZM(){const e=new Set(w.br.map(t=>t.id));for(const[t,n]of ko)e.has(t)||(Pe.g.remove(n.g),ko.delete(t));for(const t of w.br){let n=ko.get(t.id);if(!n){const i=new xt,r=new B(...t.n),s=new B(...t.p),o=new se(new ts(.2,9),new pt({color:328965})),a=new se(new $l(.18,.28,9),new pt({color:16738848,side:kt})),l=new xt;l.add(o,a),l.position.copy(s).addScaledVector(r,.012),l.lookAt(l.position.clone().add(r)),i.add(l);const c=new xt,u=o.clone(),h=new se(new $l(.18,.3,9),new pt({color:16719904,side:kt}));c.add(u,h),c.position.copy(s).addScaledVector(r,-.262),c.lookAt(c.position.clone().sub(r)),i.add(c);const d=new se(new At(.55,.55,.025),new He({color:10134186,emissive:2105376}));d.position.copy(s).addScaledVector(r,.03),d.lookAt(d.position.clone().add(r)),i.add(d);const p=[];for(const[v,g]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2],[0,0]]){const m=new se(new Ai(.025,.025,.03,8),ge.trim);m.rotation.x=Math.PI/2,m.position.set(v,g,.02),d.add(m),p.push(m)}Pe.g.add(i),n={g:i,plate:d,rv:p,ring:h},ko.set(t.id,n)}n.plate.visible=!!t.pl,n.rv.forEach((i,r)=>i.visible=r<t.h),n.ring.material.color.setHex(Math.sin(performance.now()/150)>0?16719904:4194304)}}var qc=0;function Yn(e,t,n,i,r,s,o){e.fillStyle="#223",e.fillRect(t,n,i,16),e.fillStyle=s,e.fillRect(t,n,i*ve(r,0,1),16),e.fillStyle="#cde",e.font="16px system-ui,Arial",e.fillText(o,t,n-4)}function XM(){const e=dn[is],t=b.pos.distanceTo(e.pos)-e.R,n=b.vel.length()+(b.cr?b.crV:0);{const i=Hd.x;i.fillStyle="#04121e",i.fillRect(0,0,512,256),i.fillStyle="#7fd0ff",i.font="bold 26px system-ui,Arial",i.textAlign="left",i.fillText((b.cr?"CRUISE ":"SPEED ")+oc(n)+" m/s",14,34),i.font="18px system-ui,Arial",i.fillStyle="#bde",i.fillText("SET "+oc(b.thr)+"   FA "+(b.fa?"ON":"OFF")+(b.landed?"   LANDED":""),14,60),i.fillText("NEAREST "+b.body.name+"  ALT "+Qi(Math.max(0,b.alt)),14,86),i.fillStyle="#ffd060",i.fillText("TARGET "+e.name+"  "+Qi(Math.max(0,t))+(n>50?"  ETA "+ey(t/n):""),14,112),Yn(i,14,148,150,b.heat/100,b.heat>60?"#ff5030":"#ffa040","HEAT"),Yn(i,180,148,150,w.hull/100,w.hull<40?"#ff5030":"#40d080","HULL"),Yn(i,346,148,150,w.cab,"#40a0ff","CABIN AIR"),i.fillStyle=w.auto?"#ffb040":"#8ab",i.font="bold 20px system-ui,Arial",i.fillText(w.auto===1?"AUTO LAUNCH  T-"+w.autoC:w.auto===2?"AUTO ASCENT — ALT "+Qi(b.alt):w.pilot?"PILOT: "+ty():"NO PILOT",14,200),w.br.length&&(i.fillStyle="#ff5040",i.fillText("⚠ "+w.br.length+" HULL BREACH"+(w.br.length>1?"ES":""),14,232)),Hd.t.needsUpdate=!0}{const i=Qd.x;i.fillStyle="#120a04",i.fillRect(0,0,512,256),i.fillStyle="#ffb060",i.font="bold 24px system-ui,Arial",i.textAlign="left",i.fillText("ENGINEERING",14,32),Yn(i,14,64,230,w.cab,"#40a0ff","CABIN "+Math.round(w.cab*100)+"%"),Yn(i,262,64,230,w.lock,"#40a0ff","AIRLOCK "+Math.round(w.lock*100)+"%"),Yn(i,14,108,230,w.hull/100,"#40d080","HULL "+Math.round(w.hull)+"%"),Yn(i,262,108,230,b.heat/100,"#ff7030","HEAT "+Math.round(b.heat)),i.font="18px system-ui,Arial",i.fillStyle=w.ovr?"#ff4040":"#9c9",i.fillText("AIRLOCK SAFETY: "+(w.ovr?"OVERRIDDEN":"ON")+"   HATCH "+(w.doors[3]>.05?"OPEN":"SHUT"),14,152),i.fillStyle="#ff6050",w.br.slice(0,4).forEach((r,s)=>i.fillText("BREACH "+(r.n[1]?"ROOF":r.n[0]<0?"LEFT":"RIGHT")+" z"+r.p[2].toFixed(1)+(r.pl?"  plate "+r.h+"/5":""),14,180+s*22)),w.br.length||(i.fillStyle="#9c9",i.fillText("No breaches",14,180)),Qd.t.needsUpdate=!0}{const i=Kd.x;i.fillStyle="#06120a",i.fillRect(0,0,512,256),i.fillStyle="#80ffb0",i.font="bold 24px system-ui,Arial",i.textAlign="left",i.fillText("SCANNER — "+e.name,14,32),i.font="17px system-ui,Arial",i.fillStyle="#bfe",i.fillText("Distance "+Qi(Math.max(0,t))+"   Gravity "+(e.g||0).toFixed(1)+" m/s²",14,62),i.fillText(e.gas?"Gas giant — no surface":"Solid surface — landable",14,86),$M(i,e.haz,14,112,480,20),i.fillStyle="#ffd060",i.fillText("LOGBOOK "+E.visited.size+"/"+dn.length+": "+[...E.visited].join(", "),14,170,484),i.fillStyle="#9ab",i.fillText(at.reg==="b"?"⚠ ASTEROID BELT — debris strikes likely":at.reg==="r"?"⚠ RING ICE — debris strikes likely":"",14,210),Kd.t.needsUpdate=!0}{const i=qd.x;i.fillStyle="#0a0a12",i.fillRect(0,0,512,256),i.textAlign="center",i.font="bold 30px system-ui,Arial",i.fillStyle=w.lock>.5?"#60e090":"#ff5040",i.fillText("AIRLOCK "+Math.round(w.lock*100)+"%"+(w.cyc?" CYCLING…":""),256,60),i.font="22px system-ui,Arial",i.fillStyle="#cde",i.fillText("INNER "+(w.doors[2]>.05?"OPEN":"SHUT")+"   HATCH "+(w.doors[3]>.05?"OPEN":"SHUT"),256,110),i.fillStyle=w.ovr?"#ff4040":"#9c9",i.fillText("SAFETY "+(w.ovr?"OVERRIDDEN":"ON")+"   ROPE "+(w.reel?"REELING":"FREE"),256,150),i.fillStyle="#ffd060",i.fillText(w.clip.a?"Tether on: "+Go(w.clip.a):w.clip.h?"Tether held by "+Go(w.clip.h):dt.sim?"Tether floating":"Tether on hook",256,195),qd.t.needsUpdate=!0}}function $M(e,t,n,i,r,s){let o="",a=i;for(const l of t.split(" ")){const c=o+l+" ";e.measureText(c).width>r?(e.fillText(o,n,a),o=l+" ",a+=s):o=c}e.fillText(o,n,a)}var ey=e=>{if(e=Math.round(e),!isFinite(e)||e>359999)return"--";const t=Math.floor(e/60);return(t>59?Math.floor(t/60)+"h ":"")+String(t%60).padStart(2,"0")+":"+String(e%60).padStart(2,"0")},Go=e=>e===oe.myId?To():$t.get(e)?$t.get(e).s.n:"crew",ty=()=>Go(w.pilot);function ny(){const e=wc.x;e.fillStyle="rgba(6,14,24,.92)",e.fillRect(0,0,320,200),e.textAlign="left",Yn(e,12,30,296,E.hp/100,E.hp<30?"#ff4030":"#e04050","HEALTH "+Math.round(E.hp)),Yn(e,12,72,296,E.press||0,"#40c0ff","AIR "+Math.round((E.press||0)*100)+"%"+(E.press<.5?"  (suit sealed)":"")),Yn(e,12,114,140,E.food/100,"#e0a040","FOOD"),Yn(e,168,114,140,E.water/100,"#4080ff","WATER"),e.font="15px system-ui,Arial",e.fillStyle=E.visor?"#ff6050":"#9bd",e.fillText((E.visor?"VISOR CRACKED  ":"")+(!E.arms.L||!E.arms.R?"ARM LOST  ":"")+(Lo()?"TETHERED":"")+(E.bleed>0?"  BLEEDING":""),12,160),e.fillStyle="#ffd060",e.fillText(E.zone==="out"?"OUTSIDE · "+(E.f==="w"?"DRIFTING":"near ship"):(E.zone==="cab"?"CABIN ":"AIRLOCK ")+Math.round(E.press*100)+"% air",12,186),wc.t.needsUpdate=!0}function iy(){const e=vn.getElementById("bars"),t=(i,r,s)=>`<div class="bar"><span>${i}</span><i><b style="width:${ve(r,0,100)}%;background:${s}"></b></i></div>`;e.innerHTML=t("HEALTH",E.hp,"#e04050")+t("FOOD",E.food,"#e0a040")+t("WATER",E.water,"#4080ff")+`<div style="margin-top:4px;color:#ffd060">${E.zone==="out"?"OUTSIDE":E.zone==="cab"?"CABIN":"AIRLOCK"} · air ${Math.round((E.press||0)*100)}%${E.visor?' · <span style="color:#f65">VISOR CRACKED</span>':""}${!E.arms.L||!E.arms.R?' · <span style="color:#f65">ARM LOST</span>':""}${Lo()?" · TETHERED":""}</div>`;const n=dn[is];vn.getElementById("info").textContent=`${E.seat?`PILOT SEAT
`:""}Ship: ${oc(b.vel.length()+(b.cr?b.crV:0))} m/s${b.cr?" CRUISE":""}  hull ${Math.round(w.hull)}%
Near ${b.body.name}  alt ${Qi(Math.max(0,b.alt))}
Target ${n.name}  ${Qi(Math.max(0,b.pos.distanceTo(n.pos)-n.R))}
Logbook ${E.visited.size}/${dn.length}  Crew ${$t.size+1}`,vn.getElementById("hint").textContent=Fo,vn.getElementById("red").style.opacity=Ar,af()}Sr("keydown",e=>{ct.add(e.code),["Space","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),zo&&E.seat&&(e.code==="KeyC"&&Vo(),e.code==="KeyV"&&Bc(),e.code==="BracketLeft"&&os(-1),e.code==="BracketRight"&&os(1),e.code==="KeyL"&&Ct({k:"auto"}),e.code==="KeyX"&&Ks())}),Sr("keyup",e=>ct.delete(e.code)),Rt.domElement.addEventListener("mousedown",e=>{Ec(),zo&&!vt()&&vn.pointerLockElement!==Rt.domElement&&Rt.domElement.requestPointerLock(),Ys[e.button]=1}),Sr("mouseup",e=>{Ys[e.button]=0}),Sr("contextmenu",e=>e.preventDefault()),Sr("mousemove",e=>{vn.pointerLockElement===Rt.domElement&&(Po+=e.movementX,Bo+=e.movementY)});var zo=!1,Rf=performance.now(),Yc=0,Jc=0,jc=0;function ry(e){if(Qe.pitch=Qe.yaw=Qe.roll=Qe.thr=Qe.thrRaw=Qe.lat=Qe.vert=0,!(!E.seat||w.pilot!==oe.myId))if(vt()){const t=bn.L==="stick"?"L":bn.R==="stick"?"R":null,n=bn.L==="thr"?"L":bn.R==="thr"?"R":null,i=r=>Math.abs(r)<.08?0:r;if(t){const r=ye[t].pos;Qe.pitch=ve(i((r.z-Sn.piv.z)/.13),-1,1),Qe.roll=ve(-i((r.x-Sn.piv.x)/.13),-1,1);let s=xf(t)-Sn.yaw0;s=Math.atan2(Math.sin(s),Math.cos(s)),Qe.yaw=ve(i(s/.5)-bt[t].x,-1,1)}else Qe.yaw=-bt.R.x,Qe.pitch=bt.R.y,Qe.roll=bt.L.trig-bt.R.trig;if(n){const r=ve((ye[n].pos.z-xn.z0)/(xn.z1-xn.z0),0,1);xn.t=r,b.thr=gM(r),Qe.thrRaw=r<.08?-.5:(r-.08)/.92,Qe.vert=-bt[n].y,Qe.lat=bt[n].x}else(!t||t==="R")&&(Qe.thr=-bt.L.y,Qe.thrRaw=-bt.L.y,Qe.lat=bt.L.x);Qe.vert+=(bt.R.a?1:0)-(bt.R.b?1:0),Ci("L","a")&&Vo(),Ci("L","b")&&Ks(),Ci("L","st")&&Bc()}else Gc=ve(Gc*.88+Po*.012,-1,1),zc=ve(zc*.88+Bo*.012,-1,1),Qe.thr=(ct.has("KeyW")?1:0)-(ct.has("KeyS")?1:0),Qe.thrRaw=Qe.thr,Qe.yaw=ve(-Gc+((ct.has("KeyA")?1:0)-(ct.has("KeyD")?1:0)),-1,1),Qe.pitch=ve(-zc,-1,1),Qe.roll=(ct.has("KeyQ")?1:0)-(ct.has("KeyE")?1:0),Qe.vert=(ct.has("Space")?1:0)-(ct.has("ShiftLeft")?1:0),Qe.lat=(ct.has("ArrowRight")?1:0)-(ct.has("ArrowLeft")?1:0)}function sy(){const e=s=>+s.toFixed(3);Xt.updateMatrixWorld(!0);const t=tt.getWorldPosition(new B);Xt.worldToLocal(t);const n=Xt.getWorldQuaternion(new sn).invert().multiply(tt.getWorldQuaternion(new sn)),i=ss("L").getWorldPosition(new B);Xt.worldToLocal(i);const r=ss("R").getWorldPosition(new B);return Xt.worldToLocal(r),{t:"p",id:oe.myId,n:oe.name,f:E.f,r:[E.f==="w"?E.pos.x:e(E.pos.x),E.f==="w"?E.pos.y:e(E.pos.y),E.f==="w"?E.pos.z:e(E.pos.z),e(Xt.quaternion.x),e(Xt.quaternion.y),e(Xt.quaternion.z),e(Xt.quaternion.w)],h:[e(t.x),e(t.y),e(t.z),e(n.x),e(n.y),e(n.z),e(n.w)],l:[e(i.x),e(i.y),e(i.z)],rr:[e(r.x),e(r.y),e(r.z)],il:ye.L.held?ye.L.held.type:"",ir:ye.R.held?ye.R.held.type:"",a:(E.arms.L?1:0)|(E.arms.R?2:0)|(E.legless?4:0),d:E.dead,hp:Math.round(E.hp)}}var Zc=new qe,si=new B;function ay(e){tt.getWorldPosition(si),Id.position.copy(si);const[t,n]=Un(si);let i=0,r=[0,0,0];if(t&&t.atm){i=ve(1-n/t.atm.h,0,1),n<0&&(i=1);const h=Wt.subVectors(si,t.pos).normalize(),d=Nt.copy(t.pos).negate().normalize(),p=ve(h.dot(d)*2+.45,.04,1);r=t.atm.c.map(v=>v*p)}const s=Math.pow(i,.6);Zc.setRGB(r[0]*s,r[1]*s,r[2]*s),Tt.background.copy(Zc),Tt.fog.color.copy(Zc),Tt.fog.density=t&&t.atm?n<0?.0012:i*i*(t.atm.d>1.2?45e-5:9e-5):0,Id.material.opacity=1-ve(i*1.6,0,1);for(const h of dn)h.halo&&(h.halo.visible=si.distanceTo(h.pos)>h.haloR*1.02);uM(si),dM(E.f==="w"?E.pos:b.pos);const o=performance.now();Bn.userData.beacon.visible=Math.sin(o/400)>0,Fd.forEach(h=>h.visible=Math.sin(o/300)>-.2);const a=(w.br.length||w.vent)&&!w.dead;ge.strip.color.setHex(vc?a&&Math.sin(o/180)>0?16719904:14675711:2105376);const l=ve((b.heat-40)/60,0,1);ge.hull.emissive.setRGB(.14+l*.9,.15+l*.3,.17),ge.eng.opacity=ve(b.main,0,1)*.9,ge.lift.opacity=ve(b.lift,0,1)*.8,Us.intensity=E.lampOn?30:0;{const h=w.pilot===oe.myId,d=h?Qe.pitch:ve(b.av.x/.8,-1,1),p=h?Qe.roll:ve(b.av.z/1.2,-1,1),v=h?Qe.yaw:ve(b.av.y/.6,-1,1);Sn.g.rotation.set(d*.35,v*.35,p*.35);const g=bn.L==="thr"||bn.R==="thr"?xn.t:AM(b.thr);xn.g.position.set(xn.x,xn.y,Mn(xn.z0,xn.z1,g))}const c=E.f==="s"&&(E.seat||E.pos.z<-6||yi(E.pos)==="out"),u=dn[is];if(c&&!w.dead){const h=Wt.subVectors(u.pos,si),d=h.length()-u.R;h.normalize(),Mo.visible=!0,Mo.position.copy(si).addScaledVector(h,60),lf(Mo,u.name+"  "+Qi(Math.max(0,d)),"#ffd060")}else Mo.visible=!1;if(E.f==="w"&&!w.dead){const h=Wt.subVectors(b.pos,si),d=h.length();h.normalize(),yo.visible=!0,yo.position.copy(si).addScaledVector(h,30),lf(yo,"SHIP "+Qi(d),"#60e0ff")}else yo.visible=!1;if(Ut.clouds&&(Ut.clouds.rotation.y+=e*4e-4),Bt.c){const h=E.f==="s"&&yi(E.pos)!=="out",d=Bt.c.currentTime;Bt.eng.g.gain.setTargetAtTime(h&&!w.dead?ve(b.main*.35+b.lift*.3+(b.cr?.12:0),0,.6):0,d,.1),Bt.eng.f.frequency.setTargetAtTime(90+b.main*120,d,.2),Bt.hiss.g.gain.setTargetAtTime(h&&(w.br.length||w.vent)?.08+(w.vent?.15:0):0,d,.1);const p=(E.press||1)<.5&&!E.dead;Bt.br.g.gain.setTargetAtTime(p?.04+.04*Math.max(0,Math.sin(o/(E.o2<30?250:700))):0,d,.05);const v=cc(b.body,b.alt);Bt.wind.g.gain.setTargetAtTime(h?ve(v*b.vel.length()/600,0,.35):0,d,.2)}}function oy(){const e=performance.now();let t=Math.min(.05,(e-Rf)/1e3);if(Rf=e,!zo){Rt.render(Tt,tt);return}for(const r of["L","R"])Fc[r]=bt[r],bt[r]=OM(r);for(const r of["L","R"]){const s=Vs(r),o=ye[r].glove;vt()&&s?(o.parent!==s.hand&&s.hand.add(o),o.visible=!!E.arms[r]):o.visible=!1}const n=vt()?E.arms.L?Vs("L"):Vs("R"):null;n&&Gs.parent!==n.hand&&n.hand.add(Gs),Gs.visible=!!n,vt()||(E.seat?(tt.rotation.set(0,0,0),tt.position.y=1.15):(E.yaw-=Po*.0022,E.pitch=ve(E.pitch-Bo*.0022,-1.5,1.5),tt.rotation.set(E.pitch,0,0),tt.position.y=1.6)),ry(t),Po=Bo=0;const i=(w.pilot||"h")===oe.myId;i?bM(t):VM(t),Pe.g.visible=!w.dead,Pe.g.position.copy(b.pos),Pe.g.quaternion.copy(b.q),Pe.g.updateMatrixWorld(!0),Ti.copy(b.q).invert(),oe.isHost&&CM(t);for(const r of Yi){const s=r.t;r.prev=r.t,ti.L&&ti.L.i===r.i||ti.R&&ti.R.i===r.i||(r.t=oe.isHost?w.doors[r.i]:Mn(r.t,w.doors[r.i],ve(t*14,0,1))),r.spd=(r.t-(r.lastT??s))/Math.max(t,.001),r.lastT=r.t,r.crushCd-=t;const a=r.t*r.off,l=r.axis;if(r.s.min.copy(r.base.min),r.s.max.copy(r.base.max),r.s.min[l]+=a,r.s.max[l]+=a,r.m.position.set((r.s.min.x+r.s.max.x)/2,(r.s.min.y+r.s.max.y)/2,(r.s.min.z+r.s.max.z)/2),r.spd<-1.1&&E.f==="s"&&!E.dead){const c={min:r.s.min.clone().subScalar(r.axis==="x"?0:.04),max:r.s.max.clone().addScalar(r.axis==="x"?0:.04)};if(r.axis==="x"?(c.min.z-=.12,c.max.z+=.12,c.min.x=Math.max(c.min.x,-.72),c.max.x=Math.min(c.max.x,.72)):(c.min.x-=.12,c.max.x+=.12,c.min.z=Math.max(c.min.z,7),c.max.z=Math.min(c.max.z,8.6)),c.min.x<c.max.x&&c.min.z<c.max.z)for(const u of vt()?["L","R"]:["R"])E.arms[u]&&io(ye[u].pos,c)&&yf(u)}}E.dead,Sc(),FM(t),Sc(),YM(t),kc=[...Ys],DM(t),JM(t),zM(t),Fs.visible=!!E.visor&&!E.dead,Ar=Math.max(0,Ar-t*.8),Eo.material.opacity=Ar*.6,ks.material.opacity=E.dead?Math.min(.85,(6-E.deadT)*.4):0,xM(t),ay(t),ZM(),qc-=t,qc<=0&&(qc=.25,XM(),vt()&&ny()),jc-=t,jc<=0&&(jc=.15,iy()),oe.online&&(Yc-=t,Yc<=0&&(Yc=1/15,ii(sy())),i&&(Jc-=t,Jc<=0&&(Jc=.05,ii(bc())))),Rt.render(Tt,tt)}Rt.setAnimationLoop(oy);var _i=e=>vn.getElementById(e);_i("nm").value=ta.getItem("deadorbit_name")||"";function Cf(e){zo=!0,_i("menu").style.display="none",_i("hud").style.display="block",_i("code").textContent=e?"ROOM "+e:"SOLO",e||(_i("code").style.display="none"),oe.name=(_i("nm").value.trim()||"Astronaut").slice(0,14),ta.setItem("deadorbit_name",oe.name),Ec(),Fe("Welcome aboard, "+oe.name+". Head to the cockpit (front) to launch.",6)}Pt.api={P:E,S:w,SH:b,B:dn,HD:ye,ITEMS:ni,req:Ct,start:Cf,SHIN:Qe,toggleSeat:Ks,toggleCruise:Vo,EARTH:Ut,newBreach:Vc,sever:yf,spawnItem:xi,camera:tt,SHIP:Pe},_i("vrb").remove(),_i("nm").value=Pt.name,_i("code").style.display="none",oe.name=Pt.name.slice(0,14),Pt.gls.push(Rt.getContext()),Pt.canvas=Rt.domElement,Pt.net=oe,Pt.rem=$t;var bf=e=>{let t=oe.conns.get(e);return t||(t={open:!0,send:n=>Pt.emit(n,e)},oe.conns.set(e,t)),t},Zs=null,Wo="",Xc=0,$c=!0,Xs=!1,ly=()=>{for(const e of $t.values())e.av.g.parent&&e.av.g.parent.remove(e.av.g);$t.clear(),oe.conns.clear()},eh=()=>{const e=Pt.host(),t=Pt.hostId();oe.online=Pt.online();const n=!oe.online||e?"h":"c"+t;if(n===Zs)return;const i=oe.myId;if(Zs=n,ly(),n==="h"){oe.isHost=!0,oe.myId="h";for(const r of Pt.peers())bf(r);if(i!=="h"){w.pilot===i?w.pilot="h":w.pilot=null;for(const r of["h","a"])w.clip[r]&&(w.clip={h:null,a:null,f:null});oe.online&&Fe("You are the captain now",5),Zi()}Xs=!0}else oe.isHost=!1,oe.myId=Pt.me(),Wo=t,Xs=!1,Xc=0,E.seat&&w.pilot!==oe.myId&&(w.pilot=oe.myId)},_f=()=>{eh(),Zs!=="h"&&!Xs&&--Xc<0&&(Xc=3,Pt.emit({t:"hello",n:oe.name},Wo))};Pt.on.msg=(e,t)=>{if(!(!e||typeof e!="object"))try{if(oe.isHost){if(e.t==="welcome"||e.t==="sys")return;_c(e,t,bf(t));return}const n=t===Wo?"h":t;if(e.t==="welcome"){if(n!=="h"||Xs)return;Xs=!0,_c(e,"h"),$c&&($c=!1,E.pod=Math.floor(Math.random()*4),Ef());return}if((e.t==="sys"||e.t==="tome")&&n!=="h"||(e.t==="p"&&(e.id=n),e.t==="ev"&&e.e&&(e.from=n),e.t==="hello"))return;_c(e,n)}catch(n){console.warn(n)}},Pt.on.gone=e=>{cf(e===Wo&&Zs!=="h"?"h":e),ea(eh,60)},Pt.on.end=()=>{Rt.setAnimationLoop(null),Rt.dispose()},Pt.on.vr=async e=>{Rt.xr.setReferenceSpaceType("local-floor"),await Rt.xr.setSession(e)},Rt.xr.addEventListener("sessionend",()=>ea(()=>{tt.fov=72,tt.zoom=1,tt.aspect=innerWidth/innerHeight,tt.updateProjectionMatrix(),Rt.setSize(innerWidth,innerHeight)},50)),eh(),$c=Zs!=="h",Cf(oe.online?"CREW":null),np(_f,500),_f(),Pt.ready()})();/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/};
