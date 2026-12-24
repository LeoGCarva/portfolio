/**
 * The hero's sunrise on the Moon (artboard 11.1c; CONTEXT.md §4, "Hero").
 *
 * A full-screen WebGL shader lights the Moon from real data (color and relief measured by
 * NASA's LRO probe) while the sun climbs for RISE seconds. On every frame this also moves
 * the CSS masks in hero.css along the same line of light, so the name and the text go from
 * white to black exactly where the light reaches them. At the end the still image, which
 * is the last frame, takes over and the GPU is freed.
 *
 * No React here: HeroScene.tsx starts and stops it.
 */

import { createRenderer, isFastEnough, loadImage, type Renderer } from "./webgl";

const FRAGMENT_SHADER = `precision highp float;
uniform vec2 uRes, uFit, uPos;
uniform float uSun; // sine of the sun's altitude
uniform sampler2D uRelief, uColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
// uRelief holds two maps, one above the other: 0 = slope, 1 = horizon height (shadows).
float relief(vec2 p, float n) {
  return texture2D(uRelief, vec2(p.x, (n + clamp(p.y, 0.002, 0.998)) / 2.0)).r;
}

// The Moon's center and radius, in fractions of the 16:9 image.
const vec2 C = vec2(0.651042, 1.203704);
const float R = 0.729167;

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes * uFit + uPos;
  vec2 q = vec2(p.x - C.x, (C.y - p.y) * 0.5625) / R;
  float r2 = dot(q, q);
  float px = 1.5 * uFit.x / (uRes.x * R);
  float disc = 1.0 - smoothstep(1.0 - px, 1.0 + px, sqrt(r2));
  float z = sqrt(max(1.0 - r2, 0.0));
  float c = sqrt(1.0 - uSun * uSun);

  // Sun height at this point, then slope and shadow from the relief maps.
  float se = clamp(-q.y * c + z * uSun, -1.0, 1.0);
  float el = asin(se);
  float slope = (relief(p, 0.0) - 0.502) * 2.0;
  slope *= abs(slope) * 0.8;
  float horizon = relief(p, 1.0);
  horizon *= horizon * 0.64;
  float albedo = max(texture2D(uColor, clamp(p, 0.001, 0.999)).r / 0.62, 0.0);
  float facing = max(se + slope * sqrt(1.0 - se * se), 0.0) / sqrt(1.0 + slope * slope);
  float lit = smoothstep(-0.007, 0.007, el - horizon);
  float day = mix(1.0, pow(albedo, 1.15), 0.80) * facing * lit * 5.2;
  float night = pow(albedo, 2.6) * 0.0046 * (0.30 + 0.70 * z);
  float v = (pow(1.0 - exp(-day * 1.25), 1.28) + night) * disc;

  // Stars in the dark corner, outside the Moon.
  vec2 grid = p * vec2(420.0, 236.0);
  vec2 g = floor(grid);
  vec2 d = fract(grid) - 0.5 - (vec2(hash(g + 7.0), hash(g + 13.0)) - 0.5) * 0.6;
  v += step(0.9935, hash(g)) * exp(-dot(d, d) * 46.0) * (0.10 + 0.55 * hash(g + 3.0)) * (1.0 - disc);

  // Gamma, plus a little grain against banding.
  v = pow(clamp(v, 0.0, 1.0), 1.0 / 2.2);
  v += (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 31.0) - 1.0) * 0.010;
  gl_FragColor = vec4(vec3(v), 1.0);
}`;

/** The image the scene is drawn from, and the Moon in it, in px of that image. */
const IMAGE = { width: 1920, height: 1080, moonX: 0.651042, moonY: 1.203704, moonRadius: 1400 };

/** The sun starts to climb after START seconds and takes RISE seconds. */
const START = 0.3;
const RISE = 27;
/** The masks follow the points where the sun is this high (sine), just inside the lit side. */
const EDGE = 0.068;
/** Largest canvas width, in device px. */
const MAX_WIDTH = 2560;
/**
 * Altitude of the sun, in radians, `t` seconds into the scene: 9° to 38.4°, easing out. It
 * starts at full speed, still below the screen, so the light shows up within about a second.
 */
function sunAltitude(t: number) {
  const u = Math.min(Math.max(t - START, 0) / RISE, 1);
  return ((9 + 29.4 * (1 - Math.pow(1 - u, 2.2))) * Math.PI) / 180;
}

type Point = { x: number; y: number };

type Geometry = {
  /** Canvas size in device px. */
  width: number;
  height: number;
  /** Visible part of the image: its size and its offset, in fractions of the image. */
  fit: [number, number];
  offset: [number, number];
  /** The Moon, in px of the hero. */
  moon: Point & { radius: number };
  /** Top left corner of each masked element, in px of the hero. */
  name: Point;
  text: Point;
  veil: Point;
  patch: Point;
  /** Sun altitude at which the light reaches the scroll arrow and the pause button. */
  downLit: number;
  pauseLit: number;
};

/** CSS variables the scene sets on the hero (hero.css reads them). */
const SCENE_VARIABLES = [
  "--still",
  "--veil",
  "--dark-display",
  "--name-lit-mask",
  "--name-dark-mask",
  "--text-lit-mask",
  "--text-dark-mask",
  "--veil-mask",
  "--patch-mask",
  "--down-ink",
  "--pause-ink",
];

function measure(hero: HTMLElement): Geometry {
  const heroBox = hero.getBoundingClientRect();
  const find = (selector: string) => hero.querySelector<HTMLElement>(selector)!;
  const cornerOf = (selector: string): Point => {
    const box = find(selector).getBoundingClientRect();
    return { x: box.left - heroBox.left, y: box.top - heroBox.top };
  };

  // The same crop as the still image under the canvas (object-fit: cover + object-position).
  const w = heroBox.width;
  const h = heroBox.height;
  const zoom = Math.max(w / IMAGE.width, h / IMAGE.height);
  const fit: [number, number] = [w / (IMAGE.width * zoom), h / (IMAGE.height * zoom)];
  const position = getComputedStyle(find(".hero-still")).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  const offset: [number, number] = [(1 - fit[0]) * position[0], (1 - fit[1]) * position[1]];
  const moon = {
    x: (IMAGE.moonX - offset[0]) * IMAGE.width * zoom,
    y: (IMAGE.moonY - offset[1]) * IMAGE.height * zoom,
    radius: IMAGE.moonRadius * zoom,
  };

  const litAt = (selector: string) => {
    const box = find(selector).getBoundingClientRect();
    const x = (box.left + box.width / 2 - heroBox.left - moon.x) / moon.radius;
    const y = (moon.y - (box.top + box.height / 2 - heroBox.top)) / moon.radius;
    const z = Math.sqrt(Math.max(1 - x * x - y * y, 0));
    return Math.asin(Math.min(EDGE / Math.hypot(y, z), 1)) + Math.atan2(y, z);
  };

  const scale = Math.min(window.devicePixelRatio || 1, 2, MAX_WIDTH / w);
  const copy = cornerOf(".hero-copy");
  return {
    width: Math.round(w * scale),
    height: Math.round(h * scale),
    fit,
    offset,
    moon,
    name: cornerOf(".hero-last .hero-lit"),
    text: cornerOf(".hero-copy .hero-lit"),
    veil: cornerOf(".hero-veil"),
    // .hero-copy::before starts 90px left of the text and 46px above it.
    patch: { x: copy.x - 90, y: copy.y - 46 },
    downLit: litAt(".hero-down"),
    pauseLit: litAt(".hero-pause"),
  };
}

/** Moves the line of light through the text: it is an ellipse, the edge of the lit half of the Moon. */
function lightText(hero: HTMLElement, geometry: Geometry, altitude: number) {
  const { moon } = geometry;
  const radius = moon.radius * Math.sqrt(1 - EDGE * EDGE);
  const ellipse = (from: Point) =>
    `${radius.toFixed(1)}px ${(radius * Math.sin(altitude)).toFixed(1)}px at ${(moon.x - from.x).toFixed(1)}px ${(moon.y + moon.radius * EDGE * Math.cos(altitude) - from.y).toFixed(1)}px`;
  const lit = (from: Point) => `radial-gradient(${ellipse(from)}, #000 99.6%, transparent 100%)`;
  const dark = (from: Point) => `radial-gradient(${ellipse(from)}, transparent 99.6%, #000 100%)`;
  const soft = (from: Point) => `radial-gradient(${ellipse(from)}, #000 74%, transparent 99%)`;
  const veil = Math.min(Math.max((altitude - 0.26) / 0.26, 0), 1);

  const values: Record<string, string> = {
    "--still": "0",
    "--veil": (veil * veil * (3 - 2 * veil)).toFixed(3),
    "--dark-display": "block",
    "--name-lit-mask": lit(geometry.name),
    "--name-dark-mask": dark(geometry.name),
    "--text-lit-mask": lit(geometry.text),
    "--text-dark-mask": dark(geometry.text),
    "--veil-mask": soft(geometry.veil),
    "--patch-mask": soft(geometry.patch),
    "--down-ink": altitude > geometry.downLit ? "#000" : "#fff",
    "--pause-ink": altitude > geometry.pauseLit ? "#000" : "#fff",
  };
  for (const name of SCENE_VARIABLES) hero.style.setProperty(name, values[name]);
}

function drawMoon(renderer: Renderer, { width, height, fit, offset }: Geometry, altitude: number) {
  renderer.draw(width, height, { uFit: fit, uPos: offset, uSun: Math.sin(altitude) });
}

/**
 * Plays the sunrise in `hero`, if the inline script in Hero.tsx left it waiting
 * (data-scene="night"): not with reduced motion, data saver, or once that script gave up
 * waiting. Any problem along the way ends in the still image.
 */
export function startMoonScene(hero: HTMLElement, canvas: HTMLCanvasElement, maps: { relief: string; color: string }) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let renderer: Renderer | null = null;
  let geometry: Geometry | null = null;
  let stopped = false;
  let paused = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let time = 0;
  let slowFrames = 0;
  let freeTimer = 0;

  function free() {
    clearTimeout(freeTimer);
    renderer?.free();
    renderer = null;
  }

  /** Hands over to the still image, which is the scene's last frame. */
  function finish() {
    if (stopped) return;
    cleanUp();
    hero.dataset.scene = "still";
    for (const name of SCENE_VARIABLES) hero.style.removeProperty(name);
    // Once the canvas has faded out (900ms in hero.css).
    freeTimer = window.setTimeout(free, 1000);
  }

  function cleanUp() {
    stopped = true;
    clearTimeout(bootTimer);
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    canvas.removeEventListener("webglcontextlost", finish);
    calm.removeEventListener("change", finish);
  }

  function paint() {
    if (!renderer || !geometry) return;
    const altitude = sunAltitude(time);
    lightText(hero, geometry, altitude);
    drawMoon(renderer, geometry, altitude);
  }

  function tick(now: number) {
    frame = 0;
    if (stopped || paused || !visible) {
      last = 0;
      return;
    }
    frame = requestAnimationFrame(tick);
    const elapsed = last ? now - last : 16;
    // At most ~60 frames a second, on faster screens too.
    if (last && elapsed < 14) return;
    last = now;
    slowFrames = elapsed > 200 ? slowFrames + 1 : 0;
    if (slowFrames > 6) return finish();
    time += Math.min(elapsed, 80) / 1000;
    paint();
    if (time >= START + RISE) finish();
  }

  function wake() {
    if (!frame && !stopped && renderer) frame = requestAnimationFrame(tick);
  }

  async function begin() {
    try {
      const [relief, color] = await Promise.all([loadImage(maps.relief), loadImage(maps.color)]);
      // The inline script may have given up waiting meanwhile: the still image stays.
      if (stopped || hero.dataset.scene !== "night") return finish();
      const moon = createRenderer(canvas, FRAGMENT_SHADER, { uRelief: relief, uColor: color });
      if (!moon) return finish();
      renderer = moon;
      const start = measure(hero);
      geometry = start;
      if (!isFastEnough(moon, () => drawMoon(moon, start, sunAltitude(0)))) return finish();

      paint();
      hero.dataset.scene = "live";
      wake();
    } catch {
      finish();
    }
  }

  const visibility = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  });
  const resize = new ResizeObserver(() => {
    if (!renderer || stopped) return;
    geometry = measure(hero);
    paint();
  });

  // A tick later, so React's development double mount doesn't create two WebGL contexts.
  const bootTimer = window.setTimeout(() => {
    if (hero.dataset.scene !== "night") return;
    visibility.observe(hero);
    resize.observe(hero);
    resize.observe(hero.querySelector(".hero-copy")!);
    resize.observe(hero.querySelector(".hero-last")!);
    canvas.addEventListener("webglcontextlost", finish);
    calm.addEventListener("change", finish);
    begin();
  }, 60);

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
