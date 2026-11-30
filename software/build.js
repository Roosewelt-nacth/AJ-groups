/* The build sequence: a laptop and a phone made of small blocks. window.AJ.s runs 0 (loose blocks) to 1 (finished product),
   window.AJ.p is the project on the screens. land.js drives both; this file only draws. */
import * as THREE from './vendor/three.module.min.js';

const load = (src) => { const t = new THREE.TextureLoader().load(src); t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; };
/* Spend Tap has no public screenshots yet, so its screens are drawn here as a plain illustration */
function drawn(phone) {
  const c = document.createElement('canvas'); c.width = phone ? 600 : 1200; c.height = phone ? 1298 : 750; const g = c.getContext('2d');
  const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  g.fillStyle = '#0d1020'; g.fillRect(0, 0, c.width, c.height); g.textBaseline = 'middle';
  const tx = (s, x, y, px, f, a = 'left', w = 400) => { g.font = `${w} ${px}px Inter, sans-serif`; g.fillStyle = f; g.textAlign = a; g.fillText(s, x, y); };
  if (phone) {
    tx('Spend Tap', 44, 130, 40, '#fff', 'left', 500); tx('Add a spend', 44, 214, 28, '#8f9bc9');
    tx('Tap an amount', 300, 340, 52, '#fff', 'center');
    ['50', '100', '200', '500', '1000', 'Other'].forEach((s, i) => { const x = 44 + (i % 2) * 264, y = 440 + (i / 2 | 0) * 170; box(x, y, 248, 150, 24, i === 2 ? '#3a5bff' : '#1b2040'); tx(s, x + 124, y + 78, 46, '#fff', 'center'); });
    tx('Tap a category', 44, 1010, 28, '#8f9bc9');
    ['Food', 'Travel', 'Home'].forEach((s, i) => { box(44 + i * 176, 1050, 160, 92, 46, '#1b2040'); tx(s, 124 + i * 176, 1098, 28, '#dfe6ff', 'center'); });
  } else {
    tx('Spend Tap', 70, 90, 34, '#fff', 'left', 500); tx('This month', 70, 170, 60, '#fff');
    [.4, .62, .35, .8, .55, .7, .46, .9, .6, .38, .74, .5].forEach((v, i) => box(70 + i * 60, 600 - v * 320, 38, v * 320, 8, i === 7 ? '#ff7a4d' : '#3a5bff'));
    g.lineWidth = 46; g.lineCap = 'round'; g.strokeStyle = '#1b2040'; g.beginPath(); g.arc(970, 400, 130, 0, 7); g.stroke(); g.strokeStyle = '#8fe0ff'; g.beginPath(); g.arc(970, 400, 130, -1.57, 2.4); g.stroke(); tx('Budget', 970, 402, 36, '#fff', 'center');
  }
  const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
}

const VS = `attribute vec2 home,cell;attribute vec3 rnd;uniform float s;uniform vec2 tile,grid;uniform float dep;varying vec2 vU;varying vec3 vN;varying float q,vR;varying vec2 vB;
mat3 rot(vec3 a,float g){float c=cos(g),d=sin(g),o=1.-c;a=normalize(a);return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*d,o*a.z*a.x-a.y*d,o*a.x*a.y-a.z*d,o*a.y*a.y+c,o*a.y*a.z+a.x*d,o*a.z*a.x+a.y*d,o*a.y*a.z-a.x*d,o*a.z*a.z+c);}
void main(){float dl=(cell.x/grid.x+1.-cell.y/grid.y)*.5;float p=clamp(s*1.5-dl*.5,0.,1.);
float a=smoothstep(0.,.5,p),b=smoothstep(.5,1.,p);q=b;
vec3 lose=vec3(home*1.1,0.)+vec3(rnd.x*1.1,rnd.y*1.2,rnd.z*1.8);lose.x=max(lose.x,-2.5+rnd.y*.3);lose.y=max(lose.y,-1.75+rnd.z*.2);
vec3 lat=vec3(home*1.22,rnd.z*.5+.3);vec3 at=mix(mix(lose,lat,a),vec3(home,0.),b);
mat3 m=rot(rnd+.01,(1.-a)*2.4*rnd.x+(1.-b)*.12);float k=mix(mix(.62,.86,a),1.004,b);
vec3 v=m*(position*vec3(tile*k,mix(.16,dep,b)))+at;vN=normalize(normalMatrix*(m*normal));vU=(cell+uv)/grid;vB=normal.z>.5?uv:vec2(-1.);vR=rnd.x;
gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`;
const FS = `precision highp float;uniform sampler2D map;varying vec2 vU,vB;varying vec3 vN;varying float q,vR;
void main(){float l=.55+.45*max(dot(vN,normalize(vec3(.4,.7,.6))),0.);
vec3 c=vR>.45?vec3(1.,.48,.3):vR>-.1?vec3(.23,.36,1.):vR>-.6?vec3(.56,.88,1.):vec3(.18,.19,.25);c*=l;
if(vB.x>=0.){vec2 e=min(vB,1.-vB);float w=1.-smoothstep(.015,.035,min(e.x,e.y));c=mix(c,vec3(1.),w*.55);
vec3 t=texture2D(map,vU).rgb;c=mix(c,t,smoothstep(.1,.9,q));}else c=mix(c,texture2D(map,vU).rgb,q);
gl_FragColor=vec4(c,1.);}`;

function tiles(w, h, nx, ny, seed) {
  const g = new THREE.InstancedBufferGeometry(), bx = new THREE.BoxGeometry(1, 1, 1); g.index = bx.index; ['position', 'normal', 'uv'].forEach((k) => g.setAttribute(k, bx.attributes[k]));
  let r = seed; const R = () => ((r = (r * 16807) % 2147483647) / 2147483647) * 2 - 1, H = [], C = [], N = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { H.push(((x + .5) / nx - .5) * w, ((y + .5) / ny - .5) * h); C.push(x, y); N.push(R(), R(), R()); }
  g.setAttribute('home', new THREE.InstancedBufferAttribute(new Float32Array(H), 2)); g.setAttribute('cell', new THREE.InstancedBufferAttribute(new Float32Array(C), 2)); g.setAttribute('rnd', new THREE.InstancedBufferAttribute(new Float32Array(N), 3));
  g.instanceCount = nx * ny;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { s: { value: 0 }, map: { value: null }, tile: { value: new THREE.Vector2(w / nx, h / ny) }, grid: { value: new THREE.Vector2(nx, ny) }, dep: { value: .001 } } }));
  m.frustumCulled = false; return m;
}
function slab(w, h, d, r, color) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -d / 2);
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, metalness: .35, roughness: .42, transparent: true, opacity: 0 }));
}

export function build(scene) {
  const maps = [['bunbun'], ['carols'], ['vimusement']].map(([n]) => ({ d: load(`shots/${n}-d.webp`), m: load(`shots/${n}-m.webp`) })); maps.splice(1, 0, { d: drawn(false), m: drawn(true) });
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a93b8, 2.1)); const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(3, 5, 6); scene.add(sun);
  const all = new THREE.Group(), lap = new THREE.Group(), ph = new THREE.Group(); scene.add(all); all.add(lap, ph);
  const lt = tiles(4.6, 2.875, 8, 5, 7), pt = tiles(1.3, 2.81, 4, 8, 31);
  const lid = slab(4.82, 3.1, .07, .13, 0x23263a), base = slab(5.3, 3.2, .1, .16, 0x9aa3ba), deck = slab(4.5, 1.5, .01, .06, 0x2d3041), body = slab(1.46, 2.97, .13, .2, 0x11131c);
  lid.position.z = -.08; base.rotation.x = -Math.PI / 2 + .16; base.position.set(0, -1.78, 1.5); deck.rotation.copy(base.rotation); deck.position.set(0, -1.62, 1.15);
  lap.add(lid, lt, base, deck); body.position.z = -.1; ph.add(body, pt); lap.rotation.x = -.03; ph.position.set(1.42, -.6, 3.55); ph.scale.setScalar(.84);
  const frames = [lid, base, deck, body]; frames.forEach((f) => { f.renderOrder = 20; }); [lt, pt].forEach((m) => { m.renderOrder = 21; });
  // soft contact shadow
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float o;void main(){float d=length((u-.5)*2.);gl_FragColor=vec4(.08,.1,.2,(1.-smoothstep(.1,1.,d))*.42*o);}' })); sh.rotation.x = -Math.PI / 2 + .2; sh.position.set(.3, -2.2, 1.4); all.add(sh);
  let shown = -1, x = 0, y = 0;
  return function update(o) {                                        // o: { on, time, px, py, cx, cy, scale, out }
    all.visible = o.on; if (!o.on) return;
    const A = window.AJ || { s: 1, p: 0 }; if (A.p !== shown && maps[A.p]) { shown = A.p; lt.material.uniforms.map.value = maps[A.p].d; pt.material.uniforms.map.value = maps[A.p].m; }
    const s = Math.max(0, A.s * (1 - o.out)), f = Math.min(1, Math.max(0, (s - .55) / .35));
    lt.material.uniforms.s.value = s; pt.material.uniforms.s.value = Math.max(0, Math.min(1, s * 1.15 - .15));
    frames.forEach((m) => { m.material.opacity = f; m.visible = f > .01; m.material.transparent = f < 1; }); sh.material.uniforms.o.value = f;
    x += (o.px - x) * .06; y += (o.py - y) * .06;
    all.position.set(o.cx, o.cy + Math.sin(o.time * .7) * .05, 0); all.scale.setScalar(o.scale);
    all.rotation.set(.06 + y * .22, -.34 + x * .5 + Math.sin(o.time * .35) * .04, 0); ph.rotation.y = .2 + x * .15; ph.position.y = -.72 + Math.sin(o.time * .9 + 1) * .06;
  };
}
