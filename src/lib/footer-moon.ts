/**
 * The footer's living Moon (artboard 11.1c; CONTEXT.md §4, "Footer").
 *
 * The whole Moon, lit from real data (brightness and relief measured by NASA's LRO probe).
 * One second is one day: it goes through its phases and sways a little (libration), as in
 * the sky seen from Brazil. With the mouse near, the light comes from the mouse's side and
 * the Moon turns slightly toward it.
 *
 * No React here: FooterMoon.tsx starts and stops it.
 */

import { createRenderer, isFastEnough, loadImage, type Renderer } from "./webgl";

const FRAGMENT_SHADER = `precision highp float;
uniform vec2 uRes;
uniform vec3 uX, uY, uZ; // which way the Moon is turned
uniform vec3 uSun;       // where the sunlight comes from
uniform float uEarth;    // light reflected by the Earth on the night side
uniform float uExposure;
uniform sampler2D uMap;

// uMap holds three maps, one above the other: 0 = brightness, 1 = slope east, 2 = slope north.
float map(vec2 p, float n) {
  return texture2D(uMap, vec2(clamp(p.x, 0.002, 0.998), (n + clamp(p.y, 0.003, 0.997)) / 3.0)).r;
}

void main() {
  vec2 q = (gl_FragCoord.xy / uRes * 2.0 - 1.0) * 1.04;
  float r = length(q);
  float px = 1.4 * 2.08 / uRes.x;

  // The point of the sphere under this pixel, as seen (n) and on the Moon (m), then its place on the map.
  vec3 n = vec3(q, sqrt(max(1.0 - r * r, 0.0)));
  vec3 m = vec3(dot(n, uX), dot(n, uY), dot(n, uZ));
  float lat = asin(clamp(m.y, -1.0, 1.0));
  float lon = atan(m.x, m.z);
  float sa = m.y;
  float ca = sqrt(max(1.0 - sa * sa, 0.0001));
  float so = sin(lon);
  float co = cos(lon);
  vec2 p = vec2(lon / 4.18879 + 0.5, 0.5 - lat / 3.14159265);

  // Relief fades toward the edge, where the map is stretched.
  float albedo = map(p, 0.0) / 0.62;
  float k = 0.84 * smoothstep(0.04, 0.42, n.z);
  float east = (map(p, 1.0) - 0.502) * k;
  float north = (map(p, 2.0) - 0.502) * k;
  vec3 sun = vec3(dot(uSun, uX), dot(uSun, uY), dot(uSun, uZ));
  vec3 ground = normalize(m - east * vec3(co, 0.0, -so) - north * vec3(-sa * so, ca, -sa * co));

  float mu = max(n.z, 0.08);
  float mu0 = max(dot(ground, sun), 0.0) * smoothstep(-0.075, 0.035, dot(m, sun));
  float v = pow(albedo, 1.25) * 2.0 * mu0 / (mu0 + mu) * uExposure;
  v += pow(albedo, 2.2) * uEarth * (0.3 + 0.7 * n.z);
  float disc = 1.0 - smoothstep(1.0 - px, 1.0 + px * 0.3, r);
  v = pow((1.0 - exp(-v * 1.25)) * disc, 1.0 / 2.2);
  gl_FragColor = vec4(vec3(v), 1.0);
}`;

const DEGREES = Math.PI / 180;
/** Days between two new moons. */
const LUNAR_MONTH = 29.53;
/** Age of the Moon at the start, in days: the thin crescent of the still image. */
const FIRST_AGE = 4;
/** How far the Moon leans in the sky. */
const LEAN = 200 * DEGREES;
/** The Moon goes back to its own pace this long after the mouse stops, in seconds. */
const MOUSE_REST = 1.2;
/** Largest canvas side, in device px. */
const MAX_SIZE = 640;

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** Phase and position of the Moon, moved by time and by the mouse. */
function createOrbit() {
  let age = FIRST_AGE;
  let days = 0;
  /** Share of the normal pace: 0 while the mouse leads, back to 1 smoothly. */
  let pace = 1;
  /** The mouse, from -1 to 1 around the Moon; null when it isn't leading. */
  let mouse: { x: number; y: number } | null = null;
  let mouseIdle = 0;
  let turn = 0;
  let tilt = 0;

  return {
    follow(x: number, y: number) {
      mouse = { x: clamp(x), y: clamp(y) };
      mouseIdle = 0;
    },
    advance(seconds: number) {
      /** Share of the way to a target covered in this frame; `time` sets how slowly. */
      const ease = (time: number) => 1 - Math.exp(-seconds / time);
      mouseIdle += seconds;
      if (mouseIdle > MOUSE_REST) mouse = null;
      if (mouse) {
        // To the phase lit from the mouse's side, by the shortest way around the month.
        const target = LUNAR_MONTH / 2 + mouse.x * 13.2;
        const distance = target - age;
        age += (distance - LUNAR_MONTH * Math.round(distance / LUNAR_MONTH)) * ease(0.45);
        pace = 0;
      } else {
        pace += (1 - pace) * ease(1.1);
        age += seconds * pace;
      }
      age = ((age % LUNAR_MONTH) + LUNAR_MONTH) % LUNAR_MONTH;
      days += seconds;
      turn += ((mouse ? mouse.x * 16 : 0) - turn) * ease(0.7);
      tilt += ((mouse ? mouse.y * -9 : 0) - tilt) * ease(0.7);
    },
    uniforms() {
      const phase = Math.PI - (2 * Math.PI * age) / LUNAR_MONTH;
      const [cosP, sinP] = [Math.cos(phase), Math.sin(phase)];
      // Libration: the real Moon sways by about 8° and 7°, with periods close to the month.
      const lon = (7.9 * Math.sin((2 * Math.PI * days) / 27.55 + 0.6) + turn) * DEGREES;
      const lat = (6.7 * Math.sin((2 * Math.PI * days) / 27.21 + 2.1) + tilt) * DEGREES;
      const [cosA, sinA] = [Math.cos(lat), Math.sin(lat)];
      const [cosO, sinO] = [Math.cos(lon), Math.sin(lon)];
      const [cosL, sinL] = [Math.cos(LEAN), Math.sin(LEAN)];
      return {
        uX: [cosO * cosL + sinO * sinA * sinL, cosO * sinL - sinO * sinA * cosL, sinO * cosA],
        uY: [-cosA * sinL, cosA * cosL, sinA],
        uZ: [-sinO * cosL + cosO * sinA * sinL, -sinO * sinL - cosO * sinA * cosL, cosO * cosA],
        uSun: [sinP * cosL, sinP * sinL, cosP],
        uEarth: 0.006 * (1 - cosP),
        // The full Moon is much brighter: less exposure keeps its detail.
        uExposure: 1.01 - 0.42 * Math.pow((1 + cosP) / 2, 1.4),
      };
    },
  };
}

/**
 * Starts the Moon in `canvas` when the visitor gets near it. `onLive` tells when it covers
 * the still image under it. With reduced motion, data saver, no WebGL or a slow GPU, the
 * still image stays and nothing else loads.
 */
export function startFooterMoon(canvas: HTMLCanvasElement, map: string, onLive: (live: boolean) => void) {
  const stage = canvas.parentElement!;
  const area = canvas.closest("footer") ?? stage;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  const orbit = createOrbit();
  let renderer: Renderer | null = null;
  let size = 0;
  let stopped = false;
  let paused = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let slowFrames = 0;
  let freeTimer = 0;
  let pointer: { x: number; y: number } | null = null;

  function free() {
    clearTimeout(freeTimer);
    renderer?.free();
    renderer = null;
  }

  function cleanUp() {
    stopped = true;
    cancelAnimationFrame(frame);
    near.disconnect();
    visibility.disconnect();
    resize.disconnect();
    area.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("webglcontextlost", finish);
    calm.removeEventListener("change", finish);
  }

  /** Back to the still image, for good. */
  function finish() {
    if (stopped) return;
    cleanUp();
    onLive(false);
    // Once the canvas has faded out (900ms in FooterMoon.tsx).
    freeTimer = window.setTimeout(free, 1000);
  }

  function measure() {
    size = Math.min(Math.round(stage.offsetWidth * Math.max(2, window.devicePixelRatio || 1)), MAX_SIZE);
  }

  function paint() {
    renderer?.draw(size, size, orbit.uniforms());
  }

  function tick(now: number) {
    frame = 0;
    if (stopped || paused || !visible) {
      last = 0;
      return;
    }
    frame = requestAnimationFrame(tick);
    const elapsed = last ? now - last : 16;
    // About 30 frames a second: the Moon moves slowly.
    if (last && elapsed < 30) return;
    last = now;
    slowFrames = elapsed > 200 ? slowFrames + 1 : 0;
    if (slowFrames > 6) return finish();
    orbit.advance(Math.min(elapsed, 80) / 1000);
    paint();
  }

  function wake() {
    if (!frame && !stopped && renderer) frame = requestAnimationFrame(tick);
  }

  function onPointerMove(event: PointerEvent) {
    // On touch, only a finger that started on the Moon counts: scrolling the page doesn't move it.
    if (event.pointerType === "touch" && !stage.contains(event.target as Node)) return;
    // Scrolling under a mouse that stands still also fires this event.
    const moved = pointer && (pointer.x !== event.clientX || pointer.y !== event.clientY);
    pointer = { x: event.clientX, y: event.clientY };
    if (!moved || paused) return;
    const box = stage.getBoundingClientRect();
    orbit.follow(
      (event.clientX - box.left - box.width / 2) / (box.width * 2.4),
      (event.clientY - box.top - box.height / 2) / (box.height * 1.4),
    );
  }

  async function begin() {
    try {
      const image = await loadImage(map);
      if (stopped) return;
      renderer = createRenderer(canvas, FRAGMENT_SHADER, { uMap: image });
      if (!renderer) return finish();
      measure();
      if (!isFastEnough(renderer, paint)) return finish();
      visibility.observe(canvas);
      resize.observe(stage);
      area.addEventListener("pointermove", onPointerMove, { passive: true });
      onLive(true);
    } catch {
      finish();
    }
  }

  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      begin();
    },
    { rootMargin: "700px" },
  );
  const visibility = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  });
  const resize = new ResizeObserver(() => {
    measure();
    paint();
  });

  if (!calm.matches && !connection?.saveData) {
    canvas.addEventListener("webglcontextlost", finish);
    calm.addEventListener("change", finish);
    near.observe(canvas);
  }

  return {
    setPaused(value: boolean) {
      paused = value;
      wake();
    },
    stop() {
      if (!stopped) cleanUp();
      free();
    },
  };
}
