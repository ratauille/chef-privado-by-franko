import React, { useEffect, useRef } from 'react';

/**
 * Slow "mesh drift" WebGL background in the Chef Franko Salgado palette.
 * Adapted from the 21st.dev Shader Builder component (zero dependencies).
 * - Renders only while on screen and while the tab is visible.
 * - Draws a single still frame when the visitor prefers reduced motion.
 * - Falls back to the parent's background colour when WebGL is unavailable.
 */

const VERT = `attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;

const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 u_colors[8];
uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;
uniform vec4 u_finish;
uniform vec4 u_transform;
uniform vec4 u_space;
#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_vignette u_finish.y
#define u_grain u_finish.w
#define u_seed mod(u_transform.x, 31.0)
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_offset u_space.xy
float hash21(vec2 p) { p = mod(p, 31.0); p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float grainHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.0, 9.2); a *= 0.5; } return v; }
vec3 shade(vec2 p, float t) {
  vec3 acc = u_colors[0] * 0.15; float total = 0.15;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= u_colorCount) break;
    float fi = float(i);
    vec2 c = vec2(sin(t * (0.21 + fi * 0.071) + fi * 2.4 + u_seed), cos(t * (0.17 + fi * 0.093) + fi * 1.7)) * (0.45 + u_intensity * 0.35);
    float w = exp(-dot(p - c, p - c) * 6.0);
    acc += u_colors[i] * w; total += w;
  }
  return acc / total;
}
void main() {
  vec2 screenUv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  p *= u_scale;
  float cr = cos(u_rotate), sr = sin(u_rotate);
  p = mat2(cr, -sr, sr, cr) * p;
  p += u_offset;
  p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  p += u_warp * (vec2(fbm(p * u_detail + u_seed), fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);
  vec3 col = shade(p, u_time);
  col = (col - 0.5) * u_contrast + 0.5;
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, u_saturation);
  col += u_brightness;
  float vd = length(screenUv - 0.5) * 1.41421356;
  col *= 1.0 - u_vignette * smoothstep(0.35, 1.0, vd);
  col += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
// Deep sea, sea green, bronze, sand.
const BRAND = ['#0b2a2b', '#0f4446', '#8c6a3e', '#e9d3a8'];
const COLORS = new Float32Array([...BRAND, ...Array(4).fill('#e9d3a8')].flatMap(hex));

const U = {
  scale: 1.3,
  intensity: 0.5,
  warp: 0.19,
  detail: 2.0,
  contrast: 1.05,
  brightness: -0.04,
  saturation: 0.95,
  vignette: 0.25,
  grain: 0.05,
  seed: 5069,
  rotate: 2.72,
  drift: 0.15,
  offsetX: 0.09,
  offsetY: 0.15,
  timeScale: -0.45,
  colorCount: BRAND.length,
};

// Deferred context release survives React StrictMode's mount → unmount → mount.
const pendingRelease = new WeakMap<HTMLCanvasElement, number>();

export const ShaderBackground: React.FC<{ className?: string }> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pending = pendingRelease.get(canvas);
    if (pending !== undefined) window.clearTimeout(pending);
    pendingRelease.delete(canvas);
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    gl.uniform3fv(uniform('u_colors'), COLORS);
    gl.uniform4f(uniform('u_shape'), U.scale, U.intensity, 0, U.warp);
    gl.uniform4f(uniform('u_surface'), U.detail, U.contrast, U.brightness, U.saturation);
    gl.uniform4f(uniform('u_finish'), 0, U.vignette, 0, U.grain);
    gl.uniform4f(uniform('u_transform'), U.seed, U.rotate, U.drift, 0);
    gl.uniform4f(uniform('u_space'), U.offsetX, U.offsetY, 0, 0);
    const scene = uniform('u_scene');

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf = 0;
    let inView = false;
    let disposed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const rawW = Math.max(1, Math.round(rect.width * dpr));
      const rawH = Math.max(1, Math.round(rect.height * dpr));
      const scale = Math.min(1, Math.sqrt(1_500_000 / (rawW * rawH)));
      const w = Math.max(1, Math.round(rawW * scale));
      const h = Math.max(1, Math.round(rawH * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      resize();
      gl.uniform4f(scene, canvas.width, canvas.height, ((now - start) / 1000) * U.timeScale, U.colorCount);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce && inView && document.visibilityState === 'visible') raf = requestAnimationFrame(frame);
    };
    const requestFrame = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(frame);
    };

    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      if (inView) requestFrame();
    });
    viewObserver.observe(canvas);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') requestFrame();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', requestFrame);
    requestFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', requestFrame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      const timer = window.setTimeout(() => {
        if (pendingRelease.get(canvas) !== timer) return;
        pendingRelease.delete(canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }, 0);
      pendingRelease.set(canvas, timer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default ShaderBackground;
