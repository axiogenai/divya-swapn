import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export type CloudShaderProps = {
  className?: string;
  children?: React.ReactNode;
  /** Animation speed multiplier. 0.42 = smooth visible sky drift. */
  speed?: number;
  /** Number of cloud banks (1-6). */
  count?: number;
  /** Cloud highlight color (hex or rgb string). */
  cloudColor?: string;
  /** Sky color at the zenith (hex or rgb string). */
  skyTopColor?: string;
  /** Sky color near the horizon (hex or rgb string). */
  skyBottomColor?: string;
};

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Clear-sky realistic cumulus shader:
// Distinct sunlit cumulus clouds with FBM/billow volume and cool underside shadows
// drifting gently across a clear blue sky without glazing over the sky color.
const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform vec2 u_res;
uniform float u_time;
uniform float u_count;
uniform vec3 u_cloud;
uniform vec3 u_skyTop;
uniform vec3 u_skyBottom;

const mat2 R = mat2(0.80, 0.60, -0.60, 0.80);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.52;
  for (int i = 0; i < 5; i++) {
    sum += amp * vnoise(p);
    p = R * p * 2.03 + 19.19;
    amp *= 0.49;
  }
  return sum;
}

float billow(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * (1.0 - abs(2.0 * vnoise(p) - 1.0));
    p = R * p * 2.11 + 13.37;
    amp *= 0.49;
  }
  return sum;
}

float cloudDensity(vec2 p, vec2 c, vec2 r, float seed, float t) {
  vec2 q = p - c;

  // Dome top, flatter cumulus base
  float ry = q.y > 0.0 ? r.y : r.y * 0.44;
  float env = 1.0 - length(vec2(q.x / r.x, q.y / ry));
  if (env < -0.35) return 0.0;

  vec2 dp = q * (2.3 / r.x) + seed;
  dp += 0.58 * vec2(
    fbm(dp * 1.35 + t * 0.03),
    fbm(dp * 1.35 + 7.7 - t * 0.025)
  );
  float softDetail = mix(fbm(dp * 1.8), billow(dp * 1.5), 0.56);

  return env + (softDetail - 0.62) * 0.66;
}

vec3 shadeCloud(vec3 color, vec3 sky, vec2 p, vec2 c, vec2 r, float seed, float t, float dist) {
  float d = cloudDensity(p, c, r, seed, t);
  if (d < 0.01) return color;

  // Upward light occlusion -> bright sunlit crest, cool sky-tinted base
  float dUp = cloudDensity(p + vec2(0.0, r.y * 0.52), c, r, seed, t);
  float occl = clamp((dUp - d) * 1.05 + d * 0.50, 0.0, 1.0);

  vec3 lit = min(vec3(1.0), u_cloud * 1.04);
  vec3 shadow = mix(u_cloud * 0.66, sky, 0.36);
  vec3 cloudCol = mix(lit, shadow, occl * 0.82);

  float alpha = smoothstep(0.01, 0.42, d);

  // Delicate sunlit silver rim on outer cumulus wisps
  float rim = smoothstep(0.01, 0.14, d) * (1.0 - smoothstep(0.14, 0.42, d));
  cloudCol += rim * 0.08;

  // Atmospheric distance integration into the clear blue sky
  cloudCol = mix(cloudCol, sky, dist * 0.34);
  alpha *= mix(1.0, 0.82, dist);

  return mix(color, cloudCol, alpha);
}

vec3 cloudPass(vec3 color, vec3 sky, vec2 p, float aspect, float t,
               float spd, float phase, float y, vec2 r, float seed, float dist) {
  float cx = mix(-r.x - 0.25, aspect + r.x + 0.25, fract(t * spd + phase));
  float cy = y + sin(t * 0.04 + phase * 6.2831) * 0.010;
  return shadeCloud(color, sky, p, vec2(cx, cy), r, seed, t, dist);
}

void main() {
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2(v_uv.x * aspect, v_uv.y);
  float t = u_time;

  vec3 sky = mix(u_skyBottom, u_skyTop, v_uv.y);
  vec3 color = sky;

  // Subtle sunlit warmth near horizon without bleaching the sky white
  color = mix(color, u_skyBottom * 1.05, smoothstep(0.28, 0.0, v_uv.y) * 0.35);

  // Soft upper sunlight glow
  vec2 sunPos = vec2(aspect * 0.80, 0.90);
  float sunDist = length(p - sunPos);
  color += vec3(1.0, 0.96, 0.86) * exp(-sunDist * sunDist * 4.5) * 0.22;

  // Fine high-altitude cirrus wisps
  float cirrusBand = smoothstep(0.58, 0.82, v_uv.y) * (1.0 - smoothstep(0.92, 1.0, v_uv.y));
  if (cirrusBand > 0.01) {
    float streak = fbm(vec2(p.x * 1.5 - t * 0.005, p.y * 11.0));
    float wisp = smoothstep(0.55, 0.80, streak) * cirrusBand;
    color = mix(color, u_cloud * 0.98, wisp * 0.26);
  }

  // Far small cumulus
  if (u_count > 5.5) {
    color = cloudPass(color, sky, p, aspect, t, 0.006, 0.12, 0.84, vec2(0.22, 0.10), 43.7, 0.95);
  }
  if (u_count > 4.5) {
    color = cloudPass(color, sky, p, aspect, t, 0.008, 0.64, 0.74, vec2(0.26, 0.12), 71.3, 0.80);
  }

  // Mid well-spaced clouds leaving clear blue sky patches
  if (u_count > 3.5) {
    color = cloudPass(color, sky, p, aspect, t, 0.010, 0.24, 0.62, vec2(0.32, 0.15), 17.3, 0.52);
  }
  if (u_count > 2.5) {
    color = cloudPass(color, sky, p, aspect, t, 0.012, 0.78, 0.48, vec2(0.30, 0.14), 29.9, 0.42);
  }

  // Lower dramatic sunlit clouds framing horizon
  if (u_count > 1.5) {
    color = cloudPass(color, sky, p, aspect, t, 0.015, 0.08, 0.26, vec2(0.46, 0.19), 91.1, 0.14);
  }
  color = cloudPass(color, sky, p, aspect, t, 0.018, 0.56, 0.18, vec2(0.54, 0.22), 57.2, 0.0);

  gl_FragColor = vec4(color, 1.0);
}
`;

function parseHex(color: string): [number, number, number] {
  const value = color.trim();
  if (value.startsWith('#')) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16) / 255,
        parseInt(hex[1] + hex[1], 16) / 255,
        parseInt(hex[2] + hex[2], 16) / 255,
      ];
    }
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = value.match(/[\d.]+/g);
  if (rgb && rgb.length >= 3) {
    return [Number(rgb[0]) / 255, Number(rgb[1]) / 255, Number(rgb[2]) / 255];
  }
  return [0.98, 0.97, 0.95];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function CloudShader({
  className,
  children,
  speed = 0.42,
  count = 6,
  cloudColor = '#fbf9f4',
  skyTopColor = '#4280be',
  skyBottomColor = '#95c8ec',
}: CloudShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({
    speed,
    count,
    cloudColor,
    skyTopColor,
    skyBottomColor,
  });

  useEffect(() => {
    paramsRef.current = {
      speed,
      count,
      cloudColor,
      skyTopColor,
      skyBottomColor,
    };
  }, [speed, count, cloudColor, skyTopColor, skyBottomColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vert = compile(gl, gl.VERTEX_SHADER, VERT);
    const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.bindAttribLocation(program, 0, 'a_pos');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      res: gl.getUniformLocation(program, 'u_res'),
      time: gl.getUniformLocation(program, 'u_time'),
      count: gl.getUniformLocation(program, 'u_count'),
      cloud: gl.getUniformLocation(program, 'u_cloud'),
      skyTop: gl.getUniformLocation(program, 'u_skyTop'),
      skyBottom: gl.getUniformLocation(program, 'u_skyBottom'),
    };

    let frame = 0;
    let disposed = false;
    let inViewport = true;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.res, w, h);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const start = performance.now();
    const draw = (now: number) => {
      if (disposed || !inViewport || document.hidden) {
        frame = 0;
        return;
      }
      const p = paramsRef.current;
      const motionScale = reduceMotion ? 0.35 : 1.0;
      const elapsed = ((now - start) / 1000) * p.speed * motionScale;
      const cloud = parseHex(p.cloudColor);
      const skyTop = parseHex(p.skyTopColor);
      const skyBottom = parseHex(p.skyBottomColor);

      gl.uniform1f(loc.time, elapsed);
      gl.uniform1f(loc.count, Math.min(6, Math.max(1, p.count)));
      gl.uniform3f(loc.cloud, cloud[0], cloud[1], cloud[2]);
      gl.uniform3f(loc.skyTop, skyTop[0], skyTop[1], skyTop[2]);
      gl.uniform3f(loc.skyBottom, skyBottom[0], skyBottom[1], skyBottom[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!disposed && inViewport && !document.hidden && frame === 0) {
        frame = requestAnimationFrame(draw);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        if (inViewport) startLoop();
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(canvas);

    const onVisChange = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    startLoop();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div
      className={cn(
        'relative h-full min-h-80 w-full overflow-hidden bg-gradient-to-b from-[#4280be] via-[#6daadd] to-[#95c8ec]',
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {children ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export default CloudShader;
