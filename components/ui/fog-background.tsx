"use client";

/**
 * FogBackground
 * ---------------------------------------------------------------------------
 * Fundo de névoa em WebGL (fbm/noise/hash mantidos sem alteração na
 * matemática). Ajustes feitos sobre a referência:
 *   1. export function FogBackground() (sem export default).
 *   2. canvas: "absolute inset-0 w-full h-full pointer-events-none"
 *      (vive dentro de uma section, não cobre a tela toda).
 *   3. Resize pelo elemento pai via ResizeObserver.
 *   4. Paleta recolorida para vermelho-acinzentado (compatível com
 *      #101319 / #4C0B14) — sem azul nem roxo aparente.
 *   5. Loop pausado por IntersectionObserver quando a section sai da tela.
 *   6. prefers-reduced-motion: um único frame, sem loop.
 *   7. Sem WebGL: fallback radial-gradient (#4C0B14 → #101319).
 *   8. Cleanup completo no unmount (listeners, observers, rAF, recursos GL).
 *
 * Correção necessária, decorrente do item 3 (não pedida explicitamente):
 * a posição do mouse passou de coordenadas globais da janela para
 * coordenadas relativas ao canvas (getBoundingClientRect). Com o resize
 * usando o tamanho do elemento pai, manter window.innerWidth/innerHeight
 * e clientX/clientY globais desalinharia o brilho do mouse sempre que o
 * canvas não ocupasse a tela inteira a partir de (0,0).
 *
 * O elemento pai do canvas precisa de `position: relative`.
 */

import {useEffect, useRef} from "react";

const FALLBACK_BACKGROUND = "radial-gradient(ellipse at 50% 50%, #4C0B14 0%, #101319 70%)";

const vsSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fsSource = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
  }

  float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 6; i++) {
          v += a * noise(p);
          p *= 2.0;
          a *= 0.5;
      }
      return v;
  }

  void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      uv.x *= u_resolution.x / u_resolution.y;

      vec2 mPos = u_mouse / u_resolution.xy;
      mPos.x *= u_resolution.x / u_resolution.y;
      float dist = distance(uv, mPos);

      vec2 q = vec2(0.0);
      q.x = fbm(uv + 0.07 * u_time);
      q.y = fbm(uv + vec2(1.0, 1.0));

      vec2 r = vec2(0.0);
      r.x = fbm(uv + 1.0 * q + vec2(1.7, 9.2) + 0.15 * u_time);
      r.y = fbm(uv + 1.0 * q + vec2(8.3, 2.8) + 0.126 * u_time);

      float f = fbm(uv + r);

      // Paleta vermelho-acinzentada (#101319 / #4C0B14) — sem azul/roxo.
      vec3 baseColor = vec3(0.03, 0.03, 0.05);
      vec3 mistColor = vec3(0.18, 0.20, 0.25);
      vec3 accentColor = vec3(0.3, 0.35, 0.45);

      vec3 color = mix(baseColor, mistColor, f);
      color = mix(color, accentColor, dot(q, r) * 0.5);

      // Brilho sutil do mouse — tom quente, sem azul.
      float mouseGlow = smoothstep(0.35, 0.0, dist);
      color += mouseGlow * 0.05 * vec3(0.6, 0.7, 1.0);

      color = pow(color, vec3(1.1)) * 1.4;
      gl_FragColor = vec4(color, 1.0);
  }
`;

export function FogBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl");
    if (!gl) {
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("FogBackground shader error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fsSource);

    if (!vertexShader || !fragmentShader) {
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("FogBackground program link error:", gl.getProgramInfoLog(program));
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const posAttrib = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posAttrib);
    gl.vertexAttribPointer(posAttrib, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");

    // Mouse relativo ao canvas (não à janela) — ver nota de correção no topo.
    const mouse = {x: 0, y: 0};
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = rect.height - (e.clientY - rect.top);
    };
    container.addEventListener("mousemove", handleMouseMove);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    let animationFrameId: number | null = null;
    let lastTime = 0;

    const renderFrame = (time: number) => {
      lastTime = time;
      gl.uniform1f(timeLoc, time * 0.001);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      // Redesenha o frame atual se o loop não estiver rodando (evita flash em branco).
      if (animationFrameId === null) {
        renderFrame(reducedMotion.matches ? 0 : lastTime);
      }
    };

    const loop = (time: number) => {
      renderFrame(time);
      animationFrameId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const stop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const sync = () => {
      if (!reducedMotion.matches && isVisible) start();
      else stop();
    };

    const onReducedMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        renderFrame(0);
      } else {
        sync();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[entries.length - 1].isIntersecting;
        sync();
      },
      {threshold: 0},
    );
    intersectionObserver.observe(container);

    reducedMotion.addEventListener("change", onReducedMotionChange);

    resize(); // primeiro frame (estático até o IntersectionObserver confirmar visibilidade)

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      container.removeEventListener("mousemove", handleMouseMove);
      stop();
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}
