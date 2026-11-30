/* The 3D scene: soft spectral spheres and one living form. Drawn only while the hero or the AI chapter is on screen. */
import * as THREE from './vendor/three.module.min.js';
import { build } from './mockup.js?v=3';
const cv = document.getElementById('gl'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width:860px) and (orientation:portrait)').matches;
let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { document.documentElement.classList.add('nogl'); }
if (R) {
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(32, 1, .1, 60); C.position.z = 12;
  let dpr = Math.min(devicePixelRatio, phone ? 1.5 : 1.75);
  const vs = `uniform float t,amp;varying vec3 N,V;
  float f(vec3 p){return sin(p.x*2.1+t*.7)*sin(p.y*2.4-t*.5)*.5+sin(p.z*3.1+p.x*1.7+t*.6)*.3+sin(p.y*5.+p.z*3.+t)*.12;}
  void main(){vec3 n=normalize(position);float e=.02;vec3 a=normalize(cross(n,vec3(.31,.9,.28))),b=cross(n,a);
  vec3 p=n*(1.+amp*f(n)),pa=normalize(n+a*e),pb=normalize(n+b*e);pa*=1.+amp*f(pa);pb*=1.+amp*f(pb);
  vec3 m=normalize(cross(pa-p,pb-p));if(dot(m,n)<0.)m=-m;N=normalize(normalMatrix*m);vec4 v=modelViewMatrix*vec4(p,1.);V=normalize(-v.xyz);gl_Position=projectionMatrix*v;}`;
  const fs = `precision highp float;uniform vec3 c1,c2,c3,c4;uniform float t,soft,sd;varying vec3 N,V;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
  void main(){vec3 n=normalize(N);float f=max(dot(n,normalize(V)),0.);
  float g=dot(n,normalize(vec3(.5,.75,.45)))*.5+.5+.12*sin(n.y*3.+n.x*2.+t*.5+sd);
  vec3 c=mix(c1,c2,smoothstep(.05,.42,g));c=mix(c,c3,smoothstep(.4,.95,g));
  float s=n.x*.75-n.y*.6+.22*sin(n.y*2.6+t*.4+sd);c=mix(c,c4,smoothstep(.02,.5,s)*.85);
  float r=pow(1.-f,2.2);vec3 sp=.5+.5*cos(6.283*(vec3(0.,.33,.67)+r*1.1+n.y*.35+sd*.1));c=mix(c,sp,r*.5);
  c+=(h(gl_FragCoord.xy+fract(t)*60.)-.5)*.11;gl_FragColor=vec4(c,smoothstep(0.,soft,f));}`;
  const col = (x) => new THREE.Color(x).convertLinearToSRGB();
  const mk = (pal, seed, amp, soft, det) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, det), new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, amp: { value: amp }, soft: { value: soft }, sd: { value: seed }, c1: { value: col(pal[0]) }, c2: { value: col(pal[1]) }, c3: { value: col(pal[2]) }, c4: { value: col(pal[3]) } } })); S.add(m); return m; };
  const D = phone ? 22 : 40;
  // x, y, size as fractions of the visible width and height; a = hero place, b = AI chapter place
  const O = [
    { m: mk(['#161a33', '#3a5bff', '#8fe0ff', '#ff7a4d'], 0, .05, .3, D), a: phone ? [.2, .24, .42] : [.3, .2, .3], b: phone ? [.06, .08, .7] : [.44, -.04, .82], amp: [.05, .34], z: 0 },
    { m: mk(['#8a1239', '#ff4a2e', '#ffb066', '#7b3cff'], 2, 0, .34, 24), a: phone ? [.36, -.2, .34] : [.47, -.16, .34], b: phone ? [.82, .22, .22] : [.9, .62, .3], amp: [0, 0], z: -.6 },
    { m: mk(['#4d86d8', '#a9d8ea', '#eef3e4', '#b79cff'], 4, 0, .34, 24), a: phone ? [-.36, .12, .26] : [.06, .33, .13], b: phone ? [-.9, .16, .22] : [.04, -.62, .24], amp: [0, 0], z: -.4 },
    { m: mk(['#14182b', '#2d3041', '#8fa3d8', '#3a5bff'], 6, 0, .34, 24), a: phone ? [-.3, -.22, .16] : [.2, -.34, .16], b: phone ? [.88, -.12, .2] : [.94, -.72, .36], amp: [0, 0], z: -.2 },
    { m: mk(['#ff6a3d', '#ffd166', '#8fe0c0', '#ff9ac0'], 8, 0, .4, 20), a: phone ? [.22, -.32, .1] : [.06, -.06, .06], b: phone ? [-.72, -.16, .12] : [.1, .1, .12], amp: [0, 0], z: .4 },
  ];
  O.sort((p, q) => p.z - q.z).forEach((o, i) => { o.m.renderOrder = i; });
  const devices = build(S, R);
  const say = document.querySelector('.say'), hero = document.querySelector('.hero'), band = hero, ai = document.querySelector('.ai');
  let W, H, vw, vh; const size = () => { W = innerWidth; H = cv.clientHeight || innerHeight; R.setPixelRatio(dpr); R.setSize(W, H, false); C.aspect = W / H; C.updateProjectionMatrix(); vh = 2 * Math.tan(C.fov * Math.PI / 360) * C.position.z; vw = vh * C.aspect; };
  size(); addEventListener('resize', () => { if (innerWidth !== W || !phone) size(); });   // ignore the address bar sliding away
  let px = 0, py = 0, x = 0, y = 0, k = 0, last = 0, slow = 0, time = 0;
  addEventListener('pointermove', (e) => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  const lerp = (p, q, f) => p + (q - p) * f;
  function frame(now) {
    if (!RM) requestAnimationFrame(frame);
    const hr = hero.getBoundingClientRect(), ar = ai.getBoundingClientRect();
    if (hr.bottom < 0 && (ar.top > H || ar.bottom < 0)) { last = now; return; }        // nothing to see: draw nothing
    const dt = Math.min(.05, (now - last) / 1000 || .016); if (last && now - last > 30 && now - last < 400 && dpr > 1) { if (++slow > 40) { dpr = Math.max(1, dpr - .25); slow = 0; size(); } } last = now; time += dt;
    const inAi = ar.top < H ? 1 : 0, p = inAi ? Math.min(1, Math.max(0, (H - ar.top) / (H * .9))) : 0; k = RM ? p : lerp(k, p, .07);
    x = lerp(x, px, .05); y = lerp(y, py, .05);
    const br = band.getBoundingClientRect(), sr = say.getBoundingClientRect(), room = Math.max(90, sr.top - hr.top - 78), up = (.5 - (hr.top + 74 + room / 2) / H) * vh, bh = inAi ? H : phone ? room : br.height, cy = inAi ? 0 : phone ? up : (.5 - (br.top + br.height / 2) / H) * vh, u = Math.min(vw * 1.0, vh * bh / H * 1.5);
    O.forEach((o, i) => {
      const s = inAi ? lerp(.2, 1, k) : 1, d = 1 + i * .5, A = inAi ? o.b : o.a, sc = A[2] * (inAi ? Math.min(vw * .8, vh, phone ? vh * .4 : vh) * .5 : u * .5) * s * (phone && !inAi ? 1.15 : 1);
      o.m.position.set(A[0] * (inAi ? vw * .5 : phone ? vw * 1.1 : vw) + x * d * .5 + Math.sin(time * .3 + i * 2) * .14, (inAi ? A[1] * vh * .5 : cy * 1.283 + A[1] * vh * bh / H) - y * d * .4 + Math.cos(time * .36 + i) * .12, inAi ? o.z : o.z - 3.4);
      o.m.scale.setScalar(Math.max(.001, sc)); o.m.rotation.set(time * .05, time * .08 + x * .6, 0);
      const U = o.m.material.uniforms; U.t.value = time; U.amp.value = inAi ? lerp(o.amp[0], o.amp[1], k) : o.amp[0];
    });
    const rv = room / H * vh;
    const out = Math.min(1, Math.max(0, -hr.top / (H * .75)));
    devices({ on: !inAi && hr.bottom > 0, time, px, py, cx: phone ? -vw * .045 : vw * .214, cy: phone ? up : vh * .03 - hr.top / H * vh, scale: phone ? Math.min(vw / 6.4, rv / 4.2) : Math.min(vw / 13.4, vh / 6.6), out });
    R.render(S, C);
  }
  requestAnimationFrame(frame); if (RM) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
}
