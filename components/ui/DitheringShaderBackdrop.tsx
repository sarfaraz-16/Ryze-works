'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const VERTEX_SHADER = `#version 300 es
precision mediump float;
layout(location = 0) in vec4 a_position;
void main() {
  gl_Position = a_position;
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_pxSize;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_scale;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

void main() {
  float t = 0.5 * u_time;

  float pxSize = max(1.0, u_pxSize * u_pixelRatio);
  vec2 pxSizeUV = gl_FragCoord.xy - 0.5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + 0.5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / max(u_resolution, vec2(1.0));

  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec2 shapeUV = normalizedUV;

  float minDim = min(u_resolution.x, u_resolution.y);
  float ratio = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 patternBoxSize = vec2(ratio * min(u_resolution.x / ratio, u_resolution.y), min(u_resolution.x / ratio, u_resolution.y));
  vec2 patternScale = u_resolution.xy / max(patternBoxSize, vec2(1.0));

  shapeUV *= u_resolution.xy;
  shapeUV /= max(u_pixelRatio, 1.0);
  shapeUV /= max(u_scale, 0.1);
  shapeUV += 0.5 * patternScale;

  // Flowing warp domain distortion from Paper Dithering shader
  shapeUV *= 0.0028;
  for (float i = 1.0; i < 6.0; i++) {
    shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
    shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
  }
  float shape = 0.16 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
  shape = smoothstep(0.02, 1.0, shape);

  // Random organic film-grain dithering
  float dithering = step(hash21(ditheringNoiseUV), shape) - 0.5;
  float res = step(0.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;
  color += bgColor * (1.0 - opacity);
  opacity += bgOpacity * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`;

function hexToVec4(hex: string): [number, number, number, number] {
  const clean = hex.replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('') + 'ff'
      : clean.length === 6
        ? clean + 'ff'
        : clean;
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
    parseInt(full.slice(6, 8), 16) / 255,
  ];
}

export interface DitheringShaderBackdropProps {
  colorBack?: string;
  colorFront?: string;
  pxSize?: number;
  scale?: number;
  speed?: number;
  className?: string;
}

export function DitheringShaderBackdrop({
  colorBack = '#090414',
  colorFront = '#5B21B6',
  pxSize = 0.75,
  scale = 1.0,
  speed = 0.38,
  className = '',
}: DitheringShaderBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        powerPreference: 'default',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallbackMode(true);
      return;
    }

    gl.detachShader(program, vs);
    gl.detachShader(program, fs);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uPixelRatio = gl.getUniformLocation(program, 'u_pixelRatio');
    const uPxSize = gl.getUniformLocation(program, 'u_pxSize');
    const uColorBack = gl.getUniformLocation(program, 'u_colorBack');
    const uColorFront = gl.getUniformLocation(program, 'u_colorFront');
    const uScale = gl.getUniformLocation(program, 'u_scale');

    const backVec = hexToVec4(colorBack);
    const frontVec = hexToVec4(colorFront);

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let visible = true;
    let raf = 0;
    let lastTime = 0;
    let elapsed = 2.4;

    const resize = () => {
      if (!gl) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(container.clientWidth * dpr));
      const h = Math.max(1, Math.round(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      if (!gl) return;
      if (lastTime > 0 && !shouldReduceMotion && speed > 0) {
        const dt = Math.min(0.1, (now - lastTime) / 1000);
        elapsed += dt * speed;
      }
      lastTime = now;

      gl.useProgram(program);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uPixelRatio, dpr);
      gl.uniform1f(uPxSize, pxSize);
      gl.uniform4fv(uColorBack, backVec);
      gl.uniform4fv(uColorFront, frontVec);
      gl.uniform1f(uScale, scale);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (visible && !shouldReduceMotion && speed > 0 && !document.hidden) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    resize();
    draw(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw(performance.now());
    });
    ro.observe(container);

    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1]?.isIntersecting ?? true;
      if (visible && !raf && !shouldReduceMotion && speed > 0) {
        lastTime = 0;
        raf = requestAnimationFrame(draw);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!document.hidden && visible && !raf && !shouldReduceMotion && speed > 0) {
        lastTime = 0;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (gl) {
        if (buffer) gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
    };
  }, [colorBack, colorFront, pxSize, scale, speed, shouldReduceMotion]);

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 ${className}`}>
      {fallbackMode ? (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 25% 30%, rgba(112, 66, 255, 0.35), transparent 65%), radial-gradient(ellipse 55% 75% at 78% 70%, rgba(91, 33, 182, 0.42), #090414 75%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}

export default DitheringShaderBackdrop;
