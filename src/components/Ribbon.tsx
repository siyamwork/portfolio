"use client";

import { useEffect, useRef } from "react";

/** Where the tie meets the bottom edge of the portrait, as fractions of its width. */
const TIE_CENTER = 0.534;
const TIE_WIDTH = 0.155;

/** Resolves once the page has loaded and the browser has a free moment. */
const pageSettled = () =>
  new Promise<void>((resolve) => {
    const whenIdle = () =>
      "requestIdleCallback" in window
        ? requestIdleCallback(() => resolve(), { timeout: 1500 })
        : setTimeout(resolve, 200);
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });
  });

/** On phones the ribbon starts below the first screen, so its code waits for a scroll. */
const ribbonNeeded = (anchor: HTMLElement) =>
  new Promise<void>((resolve) => {
    if (anchor.getBoundingClientRect().bottom < innerHeight - 40) resolve();
    else addEventListener("scroll", () => resolve(), { once: true, passive: true });
  });

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const vertexShader = /* glsl */ `
  attribute vec2 cloth; // x: distance along the ribbon 0–1, y: across it, -1 to 1
  varying vec2 vCloth;
  varying vec3 vNormal3;
  varying vec3 vPos;
  void main() {
    vCloth = cloth;
    vNormal3 = normal;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uProgress;
  uniform float uLength;
  uniform float uHalf;
  uniform vec2 uLight;
  varying vec2 vCloth;
  varying vec3 vNormal3;
  varying vec3 vPos;

  const vec3 cobalt = vec3(0.106, 0.333, 0.769);
  const vec3 navy = vec3(0.149, 0.208, 0.478);
  const vec3 lining = vec3(0.075, 0.180, 0.460);

  void main() {
    float s = vCloth.x;
    // The free end is cut to a point, like the tie it comes from.
    float cut = s + abs(vCloth.y) * 0.05;
    if (cut > uProgress * 1.06) discard;

    float along = s * uLength;
    float across = vCloth.y * uHalf;
    vec3 n = normalize(vNormal3);
    bool front = gl_FrontFacing;
    if (!front) n = -n;

    // Diagonal stripes that thin out until the cloth is solid cobalt.
    float pitch = 21.0;
    float d = (along - across * 0.75) / pitch;
    float f = abs(fract(d) - 0.5) * 2.0;
    float thickness = 0.5 * (1.0 - smoothstep(0.35, 0.92, s));
    float aa = fwidth(d) * 2.0;
    float stripe = 1.0 - smoothstep(thickness - aa, thickness + aa, f);
    if (thickness < 0.02) stripe = 0.0;
    vec3 base = front ? mix(cobalt, navy, stripe) : lining;

    vec3 light = normalize(vec3(uLight - vPos.xy, 420.0));
    vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
    float diffuse = clamp(dot(n, light), 0.0, 1.0);
    float satin = pow(clamp(dot(n, halfway), 0.0, 1.0), 26.0);
    float weave = 0.97 + 0.03 * sin((along + across) * 2.4);
    vec3 lit = base * (0.42 + 0.72 * diffuse) * weave
      + vec3(0.55, 0.72, 1.0) * satin * (front ? 0.26 : 0.12);

    // Shading fades at both ends so the cloth meets the photo and the section cleanly.
    float ends = smoothstep(0.0, 0.12, s) * (1.0 - smoothstep(0.82, 0.98, s));
    gl_FragColor = vec4(mix(base, lit, ends), 1.0);
  }
`;

/**
 * The tie, continued in 3D. A strip of cloth starts at the bottom of the
 * portrait, turns over once if there is room, and lands on the section below. It ripples on
 * load, on scroll and when the pointer brushes it, then settles and stops
 * rendering until something moves it again.
 */
export function Ribbon({ anchorId }: { anchorId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const setup = async () => {
      await pageSettled();
      if (cancelled) return;
      const canvas = ref.current;
      const host = canvas?.parentElement;
      const anchor = document.getElementById(anchorId);
      if (!anchor) return;
      await ribbonNeeded(anchor);
      if (cancelled) return;
      const THREE = await import("@/components/ribbon-three");
      if (cancelled || !canvas || !host) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return; // No WebGL: the page works without the ribbon.
      }

      // Phones draw a short, narrow ribbon, so a coarser cloth looks the same.
      const small = matchMedia("(max-width: 800px)").matches;
      const LENGTH_STEPS = small ? 80 : 220;
      const WIDTH_STEPS = small ? 6 : 14;
      const maxRatio = small ? 1.5 : 2;

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -1000, 1000);
      const geometry = new THREE.BufferGeometry();
      const count = (LENGTH_STEPS + 1) * (WIDTH_STEPS + 1);
      const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
      const cloth = new Float32Array(count * 2);
      const index: number[] = [];
      for (let i = 0; i <= LENGTH_STEPS; i++)
        for (let j = 0; j <= WIDTH_STEPS; j++) {
          const k = i * (WIDTH_STEPS + 1) + j;
          cloth[k * 2] = i / LENGTH_STEPS;
          cloth[k * 2 + 1] = (j / WIDTH_STEPS) * 2 - 1;
          if (i < LENGTH_STEPS && j < WIDTH_STEPS) {
            const below = k + WIDTH_STEPS + 1;
            index.push(k, below, k + 1, k + 1, below, below + 1);
          }
        }
      position.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", position);
      geometry.setAttribute("cloth", new THREE.BufferAttribute(cloth, 2));
      geometry.setIndex(index);
      const uniforms = {
        uProgress: { value: 0 },
        uLength: { value: 1 },
        uHalf: { value: 30 },
        uLight: { value: new THREE.Vector2() },
      };
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      scene.add(mesh);

      let W = 1;
      let H = 1;
      const start = { x: 0, y: 0 };
      const end = { x: 0, y: 0 };
      let w0 = 0;
      let w1 = 0;
      // A short drop (phones) has no room to turn over, so it only sways.
      let room = 1;
      let raf = 0;
      let energy = still ? 0 : 1;
      let time = 0;
      let last = 0;
      let age = 0;
      let visible = true;
      const pointer = { x: 0, y: 0, push: 0, seen: false };
      const light = { x: 0, y: 0 };

      const point = (s: number) => {
        const drop = end.y - start.y;
        // Wide sweeps need long handles; a near-vertical drop would bunch up with them.
        const reach = drop * (0.35 + 0.6 * clamp(Math.abs(end.x - start.x) / drop));
        const u = 1 - s;
        const a = u * u * u;
        const b = 3 * u * u * s;
        const c = 3 * u * s * s;
        const d = s * s * s;
        return {
          x: (a + b) * start.x + (c + d) * end.x,
          y: a * start.y + b * (start.y + reach) + c * (end.y - reach) + d * end.y,
        };
      };

      const measure = () => {
        const h = host.getBoundingClientRect();
        const a = anchor.getBoundingClientRect();
        W = h.width;
        H = h.height;
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxRatio));
        renderer.setSize(W, H, false);
        camera.right = W;
        camera.bottom = -H;
        camera.updateProjectionMatrix();
        start.x = a.left - h.left + a.width * TIE_CENTER;
        start.y = a.bottom - h.top - 1;
        const css = getComputedStyle(document.documentElement);
        end.x = W * parseFloat(css.getPropertyValue("--ribbon-x"));
        end.y = H + 2;
        w0 = (a.width * TIE_WIDTH) / 2;
        w1 = parseFloat(css.getPropertyValue("--ribbon-half"));
        let length = 0;
        let prev = point(0);
        for (let i = 1; i <= 40; i++) {
          const p = point(i / 40);
          length += Math.hypot(p.x - prev.x, p.y - prev.y);
          prev = p;
        }
        uniforms.uLength.value = length;
        room = smooth(560, 760, length);
        uniforms.uHalf.value = w0;
        if (!pointer.seen) {
          light.x = pointer.x = W * 0.45;
          light.y = pointer.y = start.y - 60;
        }
      };

      const shape = () => {
        const out = position.array as Float32Array;
        for (let i = 0; i <= LENGTH_STEPS; i++) {
          const s = i / LENGTH_STEPS;
          const p = point(s);
          const a = point(Math.max(0, s - 0.004));
          const b = point(Math.min(1, s + 0.004));
          const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const nx = -(b.y - a.y) / l;
          const ny = (b.x - a.x) / l;
          const loose = Math.sin(Math.PI * s);
          const wave = s * 10 - time * 2.6;
          const d2 = (p.x - pointer.x) ** 2 + (p.y - pointer.y) ** 2;
          const brush = pointer.push * loose * Math.exp(-d2 / 26000);
          const shift = Math.sin(wave) * (5 + 10 * room) * loose * energy + brush * 38;
          const roll =
            Math.PI * 2 * room * smooth(0.2, 0.8, s) +
            (0.32 + 0.5 * energy) * loose * Math.sin(wave * 0.8 + 1) +
            brush * 0.9;
          const half = w0 + (w1 - w0) * smooth(0.15, 1, s);
          const cos = Math.cos(roll);
          const sin = Math.sin(roll);
          for (let j = 0; j <= WIDTH_STEPS; j++) {
            const v = (j / WIDTH_STEPS) * 2 - 1;
            // A slight cup across the width gives the satin highlight somewhere to run.
            const cup = (1 - v * v) * half * 0.22 * loose;
            const side = -v * half * cos - cup * sin + shift;
            const k = (i * (WIDTH_STEPS + 1) + j) * 3;
            out[k] = p.x + nx * side;
            out[k + 1] = -(p.y + ny * side);
            out[k + 2] = -v * half * sin + cup * cos;
          }
        }
        position.needsUpdate = true;
        geometry.computeVertexNormals();
      };

      const render = () => {
        shape();
        uniforms.uLight.value.set(light.x, -light.y);
        renderer.render(scene, camera);
      };

      const tick = (now: number) => {
        raf = 0;
        const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
        last = now;
        age += dt;
        time += dt * (0.25 + energy);
        energy *= Math.exp(-dt * (small ? 0.9 : 0.4));
        pointer.push *= Math.exp(-dt * 2.4);
        light.x += (pointer.x - light.x) * 0.08;
        light.y += (pointer.y - light.y) * 0.08;
        uniforms.uProgress.value = 1 - Math.pow(1 - clamp((age - 0.35) / 1.9), 3);
        render();
        const moving =
          age < 2.4 ||
          energy > 0.02 ||
          Math.abs(pointer.push) > 0.02 ||
          Math.abs(pointer.x - light.x) > 1;
        if (moving && visible) raf = requestAnimationFrame(tick);
        else last = 0;
      };
      const wake = () => {
        if (!raf && visible && !still) raf = requestAnimationFrame(tick);
      };

      const onPointer = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const r = canvas.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        if (y > H + 100) return;
        const speed = pointer.seen
          ? clamp(Math.hypot(x - pointer.x, y - pointer.y) / 60)
          : 0;
        const dir = Math.sign(y - pointer.y) || 1;
        pointer.x = x;
        pointer.y = y;
        pointer.seen = true;
        if (y > start.y - 80) {
          pointer.push = clamp(pointer.push + dir * speed * 0.35, -1, 1);
          energy = Math.min(1, energy + speed * 0.05);
        }
        wake();
      };
      let sy = scrollY;
      const onScroll = () => {
        energy = Math.min(1, energy + Math.abs(scrollY - sy) / 1500);
        sy = scrollY;
        wake();
      };

      const ro = new ResizeObserver(() => {
        measure();
        if (still) uniforms.uProgress.value = 1;
        render();
        wake();
      });
      ro.observe(host);
      ro.observe(anchor);
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
      });
      io.observe(canvas);
      if (!still) {
        addEventListener("pointermove", onPointer, { passive: true });
        addEventListener("scroll", onScroll, { passive: true });
      }
      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        removeEventListener("pointermove", onPointer);
        removeEventListener("scroll", onScroll);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    setup();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [anchorId]);

  return <canvas ref={ref} className="ribbon" aria-hidden="true" />;
}
