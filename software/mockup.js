/* The build sequence: a browser window and a phone made of small blocks. window.AJ.s runs 0 (loose blocks) to 1 (finished product),
   window.AJ.p is the project on the screens. land.js drives both; this file only draws. */
import * as THREE from './vendor/three.module.min.js';

let ANI = 1;
const tune = (t) => { t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = ANI; return t; };
const load = (src) => tune(new THREE.TextureLoader().load(src));
/* Spend Tap has no public screenshots yet, so its screens are drawn here as a plain illustration */
function drawn(phone) {
  const c = document.createElement('canvas'); c.width = phone ? 1000 : 2000; c.height = phone ? 2164 : 1250; const g = c.getContext('2d'); g.scale(c.width / (phone ? 600 : 1200), c.width / (phone ? 600 : 1200));
  const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  g.fillStyle = '#0d1020'; g.fillRect(0, 0, 1200, 1300); g.textBaseline = 'middle';
  const tx = (s, x, y, px, f, a = 'left', w = 400) => { g.font = `${w} ${px}px Inter, sans-serif`; g.fillStyle = f; g.textAlign = a; g.fillText(s, x, y); };
  if (phone) {
    tx('Spend Tap', 44, 130, 40, '#fff', 'left', 500); tx('Add a spend', 44, 214, 28, '#8f9bc9'); tx('Tap an amount', 300, 340, 52, '#fff', 'center');
    ['50', '100', '200', '500', '1000', 'Other'].forEach((s, i) => { const x = 44 + (i % 2) * 264, y = 440 + (i / 2 | 0) * 170; box(x, y, 248, 150, 24, i === 2 ? '#3a5bff' : '#1b2040'); tx(s, x + 124, y + 78, 46, '#fff', 'center'); });
    tx('Tap a category', 44, 1010, 28, '#8f9bc9'); ['Food', 'Travel', 'Home'].forEach((s, i) => { box(44 + i * 176, 1050, 160, 92, 46, '#1b2040'); tx(s, 124 + i * 176, 1098, 28, '#dfe6ff', 'center'); });
  } else {
    tx('Spend Tap', 70, 90, 34, '#fff', 'left', 500); tx('This month', 70, 170, 60, '#fff');
    [.4, .62, .35, .8, .55, .7, .46, .9, .6, .38, .74, .5].forEach((v, i) => box(70 + i * 60, 640 - v * 360, 38, v * 360, 8, i === 7 ? '#ff7a4d' : '#3a5bff'));
    g.lineWidth = 46; g.lineCap = 'round'; g.strokeStyle = '#1b2040'; g.beginPath(); g.arc(990, 400, 130, 0, 7); g.stroke(); g.strokeStyle = '#8fe0ff'; g.beginPath(); g.arc(990, 400, 130, -1.57, 2.4); g.stroke(); tx('Budget', 990, 402, 36, '#fff', 'center');
  }
  return tune(new THREE.CanvasTexture(c));
}
/* the browser's top bar, with the real address */
function chrome(url) {
  const c = document.createElement('canvas'); c.width = 2000; c.height = 124; const g = c.getContext('2d'); g.fillStyle = '#fbfcfd'; g.fillRect(0, 0, 2000, 124);
  [0, 1, 2].forEach((i) => { g.fillStyle = '#c9ced8'; g.beginPath(); g.arc(66 + i * 48, 62, 14, 0, 7); g.fill(); });
  g.fillStyle = '#eceff3'; g.beginPath(); g.roundRect(560, 24, 880, 76, 38); g.fill(); g.fillStyle = '#4b5060'; g.font = '400 36px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(url, 1000, 64);
  return tune(new THREE.CanvasTexture(c));
}

const VS = `attribute vec2 home,cell;attribute vec3 rnd;uniform float s;uniform vec2 tile,grid;varying vec2 vU,vB,vP;varying vec3 vN;varying float q,vR;
mat3 rot(vec3 a,float g){float c=cos(g),d=sin(g),o=1.-c;a=normalize(a);return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*d,o*a.z*a.x-a.y*d,o*a.x*a.y-a.z*d,o*a.y*a.y+c,o*a.y*a.z+a.x*d,o*a.z*a.x+a.y*d,o*a.y*a.z-a.x*d,o*a.z*a.z+c);}
void main(){float dl=(cell.x/grid.x+1.-cell.y/grid.y)*.5;float p=clamp(s*1.5-dl*.5,0.,1.);
float a=smoothstep(0.,.5,p),b=smoothstep(.5,1.,p);q=b;
vec3 lose=vec3(home*1.1,0.)+vec3(rnd.x*1.1,rnd.y*1.2,rnd.z*1.8);lose.x=max(lose.x,-2.3+rnd.y*.3);lose.y=max(lose.y,-1.75+rnd.z*.2);
vec3 at=mix(mix(lose,vec3(home*1.1,rnd.z*.4+.25),a),vec3(home,0.),b);
mat3 m=rot(rnd+.01,(1.-a)*2.4*rnd.x+(1.-b)*.12);float k=mix(mix(.6,.86,a),1.004,b);
vec3 v=m*(position*vec3(tile*k,mix(.12,.001,b)))+at;vP=v.xy;vN=normalize(normalMatrix*(m*normal));vU=(cell+uv)/grid;vB=normal.z>.5?uv:vec2(-1.);vR=rnd.x;
gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`;
const FS = `precision highp float;uniform sampler2D map;uniform vec2 half2;uniform float rt,rb;varying vec2 vU,vB,vP;varying vec3 vN;varying float q,vR;
void main(){float l=.6+.4*max(dot(vN,normalize(vec3(.4,.7,.6))),0.);
vec3 c=vR>.5?vec3(1.,.48,.3):vR>0.?vec3(.23,.36,1.):vR>-.6?vec3(.86,.92,1.):vec3(.18,.19,.25);c*=l;
vec3 t=texture2D(map,vU).rgb;
if(vB.x>=0.){vec2 e=min(vB,1.-vB);float w=1.-smoothstep(.015,.035,min(e.x,e.y));c=mix(c,vec3(1.),w*.6);}
c=mix(c,t,smoothstep(.1,.9,q));
if(q>.98){float r=vP.y>0.?rt:rb;vec2 d=abs(vP)-half2+r;float sd=length(max(d,0.))+min(max(d.x,d.y),0.)-r;if(sd>0.)discard;}
gl_FragColor=vec4(c,1.);}`;

function tiles(w, h, nx, ny, seed, rt, rb) {
  const g = new THREE.InstancedBufferGeometry(), bx = new THREE.BoxGeometry(1, 1, 1); g.index = bx.index; ['position', 'normal', 'uv'].forEach((k) => g.setAttribute(k, bx.attributes[k]));
  let r = seed; const R = () => ((r = (r * 16807) % 2147483647) / 2147483647) * 2 - 1, H = [], C = [], N = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { H.push(((x + .5) / nx - .5) * w, ((y + .5) / ny - .5) * h); C.push(x, y); N.push(R(), R(), R()); }
  g.setAttribute('home', new THREE.InstancedBufferAttribute(new Float32Array(H), 2)); g.setAttribute('cell', new THREE.InstancedBufferAttribute(new Float32Array(C), 2)); g.setAttribute('rnd', new THREE.InstancedBufferAttribute(new Float32Array(N), 3)); g.instanceCount = nx * ny;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { s: { value: 0 }, map: { value: null }, tile: { value: new THREE.Vector2(w / nx, h / ny) }, grid: { value: new THREE.Vector2(nx, ny) }, half2: { value: new THREE.Vector2(w / 2, h / 2) }, rt: { value: rt }, rb: { value: rb } } }));
  m.frustumCulled = false; return m;
}
function outline(w, h, r) { const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2); return s; }
function slab(w, h, d, r, bev, mat) { const g = new THREE.ExtrudeGeometry(outline(w - bev * 2, h - bev * 2, r - bev), { depth: d - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 18 }); g.translate(0, 0, -d / 2 + bev); return new THREE.Mesh(g, mat); }
const PM = (o) => new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0, ...o });
function shadow(w, h, r, blur) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w + blur * 4, h + blur * 4), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 0 }, b: { value: new THREE.Vector2(w / 2, h / 2) }, z: { value: new THREE.Vector2(w + blur * 4, h + blur * 4) }, r: { value: r }, k: { value: blur } }, vertexShader: 'varying vec2 p;uniform vec2 z;void main(){p=(uv-.5)*z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p;uniform vec2 b;uniform float o,r,k;void main(){vec2 d=abs(p)-b+r+k;float s=length(max(d,0.))+min(max(d.x,d.y),0.)-r;gl_FragColor=vec4(.07,.09,.2,(1.-smoothstep(-k,k*1.6,s))*.4*o);}' }));
}

export function build(scene, renderer) {
  ANI = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  // a small studio to reflect: soft boxes on a dim room
  const room = new THREE.Scene(); room.background = new THREE.Color(0x7d8699); const soft = (x, y, z, w, h, v) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v * 1.04), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
  soft(-6, 4, 4, 3, 9, 7); soft(7, 1, 3, 1.4, 10, 9); soft(0, 8, 0, 10, 4, 5); soft(0, -7, 2, 10, 4, .4); soft(0, 0, 9, 5, 5, .9);
  const pg = new THREE.PMREMGenerator(renderer); scene.environment = pg.fromScene(room, .03).texture; pg.dispose();

  const P = [['bunbun', 'ajgroups.co/bunbun'], null, ['carols', 'roosewelt-nacth.github.io/carols'], ['vimusement', 'roosewelt-nacth.github.io/Vimusement']];
  const maps = [], get = (i) => maps[i] || (maps[i] = P[i] ? { d: load(`shots/${P[i][0]}-hd.webp`), m: load(`shots/${P[i][0]}-hm.webp`), c: chrome(P[i][1]) } : { d: drawn(false), m: drawn(true), c: chrome('Spend Tap') });   // loaded only when needed
  const all = new THREE.Group(), web = new THREE.Group(), ph = new THREE.Group(); scene.add(all); all.add(web, ph);
  // browser window: 5 wide, a thin white slab, its bar, then the page
  const W = 5, SH = W * .625, BH = .31, RAD = .13, win = slab(W + .03, SH + BH + .03, .07, RAD + .015, .02, PM({ color: 0xf6f8fa, roughness: .35, metalness: 0, clearcoat: .6 }));
  win.position.set(0, BH / 2, -.04); const wt = tiles(W, SH, 9, 6, 7, .0001, RAD); wt.position.z = .002;
  const barShape = new THREE.Shape(); { const s = barShape, x = W / 2, y = BH; s.moveTo(-x, 0); s.lineTo(x, 0); s.lineTo(x, y - RAD); s.absarc(x - RAD, y - RAD, RAD, 0, Math.PI / 2); s.lineTo(-x + RAD, y); s.absarc(-x + RAD, y - RAD, RAD, Math.PI / 2, Math.PI); s.lineTo(-x, 0); }
  const bar = new THREE.Mesh(new THREE.ShapeGeometry(barShape, 12), new THREE.ShaderMaterial({ transparent: true, uniforms: { map: { value: null }, o: { value: 0 } }, vertexShader: `varying vec2 u;void main(){u=vec2(position.x/${W.toFixed(2)}+.5,position.y/${BH.toFixed(2)});gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: 'uniform sampler2D map;uniform float o;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(map,u).rgb,o);}' }));
  bar.position.set(0, SH / 2, .003);
  const ws = shadow(W, SH + BH, .2, .5); ws.position.set(.12, -.28, -.6); web.add(ws, win, wt, bar);
  // phone: metal rim, black glass, page, camera pill
  const PW = 1.22, PH = PW * 2.164, rim = slab(PW + .13, PH + .13, .15, .235, .045, PM({ color: 0xd5dae4, metalness: 1, roughness: .24 })), face = slab(PW + .075, PH + .075, .02, .21, .008, PM({ color: 0x05060a, roughness: .12, metalness: 0, clearcoat: 1 })), pt = tiles(PW, PH, 4, 9, 31, .175, .175), pill = new THREE.Mesh(new THREE.ShapeGeometry(outline(.34, .095, .047), 12), new THREE.MeshBasicMaterial({ color: 0x020205, transparent: true }));
  rim.position.z = -.085; face.position.z = -.012; pt.position.z = .003; pill.position.set(0, PH / 2 - .105, .008); const ps = shadow(PW, PH, .25, .34); ps.position.set(.1, -.2, -.35); ph.add(ps, rim, face, pt, pill);
  const btn = slab(.03, .34, .05, .014, .008, rim.material); btn.position.set(PW / 2 + .075, .42, -.085); ph.add(btn);
  ph.position.set(2.05, -.62, 1.15);
  const frames = [win, rim, face, btn]; win.renderOrder = 20; ws.renderOrder = 18; wt.renderOrder = 22; bar.renderOrder = 23; ps.renderOrder = 24; [rim, face, btn].forEach((m) => { m.renderOrder = 25; }); pt.renderOrder = 26; pill.renderOrder = 27;
  let shown = -1, x = 0, y = 0;
  return function update(o) {                                        // o: { on, time, px, py, cx, cy, scale, out }
    all.visible = o.on; if (!o.on) return;
    const A = window.AJ || { s: 1, p: 0 }; if (A.p !== shown && A.p < P.length) { shown = A.p; get(shown); setTimeout(() => get((shown + 1) % P.length), 2500); wt.material.uniforms.map.value = maps[A.p].d; pt.material.uniforms.map.value = maps[A.p].m; bar.material.uniforms.map.value = maps[A.p].c; }
    const s = Math.max(0, A.s * (1 - o.out)), f = Math.min(1, Math.max(0, (s - .6) / .3));
    wt.material.uniforms.s.value = s; pt.material.uniforms.s.value = Math.max(0, Math.min(1, s * 1.12 - .12));
    frames.forEach((m) => { m.material.opacity = f; m.material.depthWrite = f > .98; m.visible = f > .01; });
    bar.material.uniforms.o.value = f; bar.visible = f > .01; pill.visible = s > .97; ws.material.uniforms.o.value = f; ps.material.uniforms.o.value = f;
    x += (o.px - x) * .06; y += (o.py - y) * .06;
    all.position.set(o.cx, o.cy + Math.sin(o.time * .7) * .05, 0); all.scale.setScalar(o.scale);
    all.rotation.set(.05 + y * .2, -.24 + x * .42 + Math.sin(o.time * .35) * .03, 0);
    ph.rotation.y = .06 + x * .12; ph.position.y = -.62 + Math.sin(o.time * .9 + 1) * .06;
  };
}
