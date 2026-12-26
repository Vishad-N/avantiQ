'use client';
import { useEffect, useRef } from 'react';
import { useMotion } from '@/lib/motion';

/* Closing background: slat petals that fly in from off screen and join in the middle of the section.
   Adapted from originkit.dev "Slat Knot Loop" (React/Framer) to plain WebGL2. */
export default function Petals() {
  const ref = useRef(null);
  const motion = useMotion();
  useEffect(() => {
    if (matchMedia('(max-width:640px)').matches) return; // hidden on phones
    const canvas = ref.current, sec = canvas.closest('.close');
    const gl = canvas.getContext('webgl2', { antialias:true, premultipliedAlpha:true, powerPreference:'low-power' });
    if (!gl) return;                     /* without WebGL2 the section is simply as before */
    const still = !motion;
    const rgb = n => { const h = getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim().slice(1); return [0,2,4].map(i => parseInt(h.slice(i, i+2), 16) / 255); };
    const q = sec.querySelector('.mini'), mid = sec.querySelector('.wrap'), texts = [sec.querySelector('h2'), sec.querySelector('.btn')];

    const MAX = 380, LOBES = 5, LOOP = .8, DEPTH = .34, SEG = 24, WHITE_EVERY = 23;

    const vs = `#version 300 es
    layout(location=0) in vec4 aG; layout(location=1) in vec2 aN;
    layout(location=2) in vec3 iC; layout(location=3) in vec3 iT; layout(location=4) in vec3 iNn; layout(location=5) in vec3 iB;
    uniform mat4 uProj; uniform float uSize, uDist;
    out vec3 vN, vP; out float vZ; flat out int vWhite;
    void main(){
      vec3 wp = iC + (iNn*aG.x + iB*aG.y)*(aG.z*uSize) + iT*(aG.w*uSize*.17);
      vec4 p = vec4(wp.xy, wp.z - uDist, 1.);
      vN = (iNn*aG.x + iB*aG.y)*aN.x + iT*aN.y;
      vP = p.xyz; vZ = iC.z; vWhite = gl_InstanceID % ${WHITE_EVERY} == 0 ? 1 : 0;
      gl_Position = uProj*p;
    }`;
    const fs = `#version 300 es
    precision highp float;
    in vec3 vN, vP; in float vZ; flat in int vWhite;
    uniform vec3 uGold, uDeep, uShade, uWhite, uLight; uniform float uZ, uPx;
    uniform vec4 uText; uniform vec2 uQ;
    out vec4 o;
    void main(){
      vec3 n = normalize(vN + vec3(0.,0.,1e-5)), V = normalize(-vP);
      if (dot(n,V) < 0.) n = -n;
      vec3 L = normalize(uLight);
      float d = max(dot(n,L), 0.), s = pow(max(dot(n, normalize(L+V)), 0.), 28.);
      float lum = .24 + .95*d;
      vec3 base = vWhite == 1 ? uWhite : uGold;
      vec3 mid = vWhite == 1 ? uWhite*.8 : uDeep;
      vec3 c = lum < .6 ? mix(uShade, mid, lum/.6) : mix(mid, base, clamp((lum-.6)/.4, 0., 1.));
      c += s*.35;
      float a = mix(.95, .28, clamp((uZ - vZ)/(2.*uZ), 0., 1.));
      a *= mix(.13, 1., smoothstep(.8, 1.35, length((gl_FragCoord.xy - uText.xy)/uText.zw)));   /* quiet behind the words */
      a *= mix(.22, 1., smoothstep(58.*uPx, 130.*uPx, distance(gl_FragCoord.xy, uQ)));          /* and behind the Q */
      o = vec4(clamp(c,0.,1.)*a, a);
    }`;

    function slat() {
      const v = [], sq = t => Math.sign(t) * Math.abs(t) ** .45;
      const vert = (th, r, ax, nr, na) => [sq(Math.cos(th)), sq(Math.sin(th)), r, ax, nr, na];
      const quad = (a, b, c, d) => v.push(...a, ...b, ...c, ...a, ...c, ...d);
      for (let j = 0; j < SEG; j++) {
        const a = j / SEG * 2 * Math.PI, b = (j+1) / SEG * 2 * Math.PI;
        quad(vert(a,1,-1,1,0), vert(b,1,-1,1,0), vert(b,1,1,1,0), vert(a,1,1,1,0));
        for (const x of [-1, 1]) quad(vert(a,0,x,0,x), vert(b,0,x,0,x), vert(b,1,x,0,x), vert(a,1,x,0,x));
      }
      return new Float32Array(v);
    }

    /* arc-length table so the slats stay evenly spaced */
    const S = 2048, cum = new Float64Array(S+1), TAU = 2*Math.PI;
    const P = s => [Math.cos(s) + LOOP*Math.cos((LOBES-1)*s), Math.sin(s) - LOOP*Math.sin((LOBES-1)*s), DEPTH*Math.sin(LOBES*s)];
    const dP = s => [-Math.sin(s) - LOOP*(LOBES-1)*Math.sin((LOBES-1)*s), Math.cos(s) - LOOP*(LOBES-1)*Math.cos((LOBES-1)*s), DEPTH*LOBES*Math.cos(LOBES*s)];
    for (let j = 1, a = P(0); j <= S; j++) { const b = P(j/S*TAU); cum[j] = cum[j-1] + Math.hypot(b[0]-a[0], b[1]-a[1], b[2]-a[2]); a = b; }
    const sAt = len => { let lo = 0, hi = S; while (hi - lo > 1) { const m = lo + hi >> 1; if (cum[m] <= len) lo = m; else hi = m; } return (lo + (len - cum[lo]) / (cum[hi] - cum[lo] || 1)) / S * TAU; };
    const hash = (i, k) => { const x = Math.sin(i*127.1 + k*311.7) * 43758.5453; return x - Math.floor(x); };
    const clamp01 = x => Math.max(0, Math.min(1, x)), smooth = x => x*x*(3 - 2*x);

    let U, count, instBuf;
    const inst = new Float32Array(MAX * 12);
    function setup() {
      const prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return false; }
      gl.useProgram(prog);
      U = Object.fromEntries(['uProj','uSize','uDist','uGold','uDeep','uShade','uWhite','uLight','uZ','uPx','uText','uQ'].map(n => [n, gl.getUniformLocation(prog, n)]));
      gl.bindVertexArray(gl.createVertexArray());
      const geo = slat(); count = geo.length / 6;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, geo, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
      instBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, instBuf); gl.bufferData(gl.ARRAY_BUFFER, inst.byteLength, gl.DYNAMIC_DRAW);
      for (let k = 0; k < 4; k++) { gl.enableVertexAttribArray(2+k); gl.vertexAttribPointer(2+k, 3, gl.FLOAT, false, 48, k*12); gl.vertexAttribDivisor(2+k, 1); }
      gl.uniform3fv(U.uGold, rgb('gold')); gl.uniform3fv(U.uDeep, rgb('gold-deep')); gl.uniform3fv(U.uShade, rgb('green-night')); gl.uniform3fv(U.uWhite, rgb('paper'));
      gl.enable(gl.DEPTH_TEST);
      return true;
    }
    if (!setup()) return;

    let W = 1, H = 1, d = 1;
    function size() {
      d = Math.min(devicePixelRatio || 1, 1.75);
      W = sec.clientWidth; H = sec.clientHeight;
      canvas.width = Math.round(W*d); canvas.height = Math.round(H*d);
    }
    const ptr = { x:0, y:0, on:false };
    let phase = 0, built = 0, push = 0, mx = 0, my = 0, clock = 0, last = 0, raf = 0, seen = false;

    function draw(dt) {
      const box = sec.getBoundingClientRect(), qr = q.getBoundingClientRect();
      const qx = qr.left - box.left + qr.width/2, qy = qr.top - box.top + qr.height/2;
      const unit = 2 / H;                                   /* world units per css pixel at z = 0 */
      const mr = mid.getBoundingClientRect();
      const cx = mr.left - box.left + mr.width/2, cy = mr.top - box.top + mr.height/2;
      const ox = cx/W*2 - 1, oy = 1 - cy/H*2;               /* the loop is centred in the section's container */

      const R = Math.max(230, Math.min(560, W*.36));
      const stretch = Math.max(1, Math.min(1.3, W/H));
      const k = R/(1 + LOOP)*unit;
      const size = Math.max(11, Math.min(25, R*.047))*unit;
      const n = Math.min(MAX, Math.round(cum[S]*R/(1 + LOOP)/15));

      const goal = still ? 1 : clamp01((innerHeight - box.top) / (Math.min(box.height, innerHeight)*.85));
      built = still ? 1 : built + (goal - built) * (1 - Math.exp(-dt*1.6));
      push += ((ptr.on ? 1 : 0) - push) * (1 - Math.exp(-dt*6));
      if (ptr.on) { mx += (ptr.x - mx) * (1 - Math.exp(-dt*10)); my += (ptr.y - my) * (1 - Math.exp(-dt*10)); }
      clock += dt;
      phase += dt * 1.8;

      /* every 5s one petal lets go, drifts out and comes back */
      const beat = clock / 5, which = Math.floor(beat) % LOBES, burst = still ? 0 : Math.sin(Math.PI * clamp01((beat % 1) * 1.7)) ** 2;
      const turn = Math.PI/2 + (still ? 0 : clock*.035), cr = Math.cos(turn), sr = Math.sin(turn);
      const far = Math.hypot(W, H)*unit;                    /* beyond the edge of the screen */
      const wx = (mx - cx)*unit, wy = (cy - my)*unit, reach = 120*unit;

      for (let i = 0; i < n; i++) {
        let f = ((i - phase) / n) % 1; if (f < 0) f += 1;
        const s = sAt(f * cum[S]), p = P(s), t = dP(s);
        let x = (p[0]*cr - p[1]*sr)*k*stretch, y = (p[0]*sr + p[1]*cr)*k, z = p[2]*k;
        let tx = (t[0]*cr - t[1]*sr)*stretch, ty = t[0]*sr + t[1]*cr, tz = t[2];

        /* loose = 0 joined, 1 fully scattered */
        let loose = 1 - smooth(clamp01(built*1.9 - hash(i, 1)*.9));
        const petal = Math.floor(((s / TAU) * LOBES + .5) % LOBES);
        if (petal === which) {
          const out = Math.max(0, (Math.hypot(p[0], p[1]) - .5) / 1.3);   /* tips break most, the join holds */
          loose = Math.max(loose, burst * out * (.2 + .3*hash(i, 2)));
        }
        if (loose > 0) {
          const ang = Math.atan2(y, x) + (hash(i, 3) - .5)*1.5, e = loose*loose;
          const dist = far * (.45 + .55*hash(i, 4));
          x += Math.cos(ang)*dist*e; y += Math.sin(ang)*dist*e; z += (hash(i, 5) - .5)*.7*loose;
          tx += (hash(i, 6) - .5)*14*loose; ty += (hash(i, 7) - .5)*14*loose; tz += (hash(i, 8) - .5)*14*loose;
        }
        /* cursor parts the slats */
        if (push > .01) {
          const dx = x - wx, dy = y - wy, m = Math.hypot(dx, dy) || 1e-4;
          if (m < reach) { const g = push * (1 - m/reach) ** 2; x += dx/m*g*reach*.8; y += dy/m*g*reach*.8; tz += g*9; tx += dy/m*g*6; }
        }
        const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
        const nl = Math.hypot(tx, ty) || 1, nx = -ty/nl, ny = tx/nl;
        inst.set([x, y, z, tx, ty, tz, nx, ny, 0, -tz*ny, tz*nx, tx*ny - ty*nx], i*12);
      }

      /* the heading and button, as one soft ellipse in canvas pixels */
      let l = 1e9, r = -1e9, top = 1e9, bot = -1e9;
      for (const el of texts) { const b = el.getBoundingClientRect(); l = Math.min(l, b.left); r = Math.max(r, b.right); top = Math.min(top, b.top); bot = Math.max(bot, b.bottom); }

      const dist = 1 / Math.tan(15 * Math.PI/180), farZ = dist + 20;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(U.uProj, false, new Float32Array([dist*H/W,0,0,0, 0,dist,0,0, -ox,-oy,(farZ+.05)/(.05-farZ),-1, 0,0,2*farZ*.05/(.05-farZ),0]));
      gl.uniform1f(U.uDist, dist); gl.uniform1f(U.uSize, size); gl.uniform1f(U.uZ, DEPTH*k); gl.uniform1f(U.uPx, d);
      gl.uniform3f(U.uLight, -.5, .6, .7);
      gl.uniform4f(U.uText, ((l + r)/2 - box.left)*d, (H - ((top + bot)/2 - box.top))*d, (r - l)*.62*d, (bot - top)*.72*d);
      gl.uniform2f(U.uQ, qx*d, (H - qy)*d);
      gl.bindBuffer(gl.ARRAY_BUFFER, instBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst, 0, n*12);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, count, n);
    }
    const loop = t => { draw(last ? Math.min((t - last)/1000, .05) : 0); last = t; raf = seen && !still ? requestAnimationFrame(loop) : 0; };
    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

    const off = [];
    const on = (el, ev, fn) => { el.addEventListener(ev, fn); off.push(() => el.removeEventListener(ev, fn)); };
    const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(sec);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); else built = 0; }); io.observe(sec);
    if (still) document.fonts.ready.then(wake);
    else {
      on(sec, 'pointermove', e => { const r = sec.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; if (!ptr.on) { mx = ptr.x; my = ptr.y; } ptr.on = true; });
      for (const ev of ['pointerleave', 'pointercancel', 'pointerup']) on(sec, ev, e => { if (ev !== 'pointerup' || e.pointerType !== 'mouse') ptr.on = false; });
    }
    on(canvas, 'webglcontextlost', e => e.preventDefault());
    on(canvas, 'webglcontextrestored', () => { if (setup()) wake(); });
    return () => { cancelAnimationFrame(raf); raf = 0; ro.disconnect(); io.disconnect(); off.forEach(f => f()); };
  }, [motion]);
  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
