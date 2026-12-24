/** The WebGL shared by the site's two Moons: the hero (moon-scene.ts) and the footer (footer-moon.ts). */

/** A test frame slower than this means no real GPU: the still image stays. */
const MAX_FRAME_MS = 24;

const VERTEX_SHADER = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

/** Values for the shader's uniforms: a number (float) or 2 to 4 numbers (vec2 to vec4). */
type Uniforms = Record<string, number | number[]>;

export type Renderer = NonNullable<ReturnType<typeof createRenderer>>;

/**
 * A fragment shader that fills the canvas. `maps` are its textures, by uniform name; the
 * shader also gets the canvas size as `uRes`. Null when WebGL isn't available.
 */
export function createRenderer(canvas: HTMLCanvasElement, fragmentShader: string, maps: Record<string, HTMLImageElement>) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const locate = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name) ?? null;
  };

  Object.entries(maps).forEach(([name, image], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    // The maps are data, not pictures: no color conversion.
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(locate(name), unit);
  });

  return {
    /** Draws at `width` × `height` device px. */
    draw(width: number, height: number, uniforms: Uniforms) {
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      for (const [name, value] of Object.entries({ uRes: [width, height], ...uniforms })) {
        if (typeof value === "number") gl.uniform1f(locate(name), value);
        else if (value.length === 2) gl.uniform2fv(locate(name), value);
        else if (value.length === 3) gl.uniform3fv(locate(name), value);
        else gl.uniform4fv(locate(name), value);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** Waits for the GPU to finish what was drawn. */
    flush() {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    },
    free() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** Times a frame: the first one compiles and uploads, the second one tells how fast the GPU is. */
export function isFastEnough(renderer: Renderer, paint: () => void) {
  paint();
  renderer.flush();
  const start = performance.now();
  paint();
  renderer.flush();
  return performance.now() - start <= MAX_FRAME_MS;
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}
