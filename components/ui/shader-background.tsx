"use client";

/**
 * ShaderBackground
 * ---------------------------------------------------------------------------
 * Fundo WebGL2 extraído de animated-shader-hero.tsx. O GLSL
 * (`defaultShaderSource`) está copiado literalmente. Ajustes feitos:
 *   1. Só o canvas (sem Hero, badge, botões nem <style jsx>).
 *   2. WebGLRenderer e PointerHandler no nível de módulo.
 *   3. useRef<number | null>(null) (tipos do React 19).
 *   4. Resize pelo elemento pai (ResizeObserver); dpr = Math.max(1, 0.5 * DPR).
 *   5. Loop pausado por IntersectionObserver quando sai da tela.
 *   6. prefers-reduced-motion: um único frame, sem loop.
 *   7. Sem WebGL2 (ou shader inválido): fallback estático no próprio canvas.
 *   8. Cleanup completo (rAF, observers, listeners, renderer.reset()).
 *
 * O elemento pai do canvas precisa de `position: relative`.
 */

import {useEffect, useRef} from "react";

/* ── Fallback estático (sem WebGL2) ──────────────────────────────────── */
const FALLBACK_BACKGROUND = "radial-gradient(ellipse at 50% 40%, #4C0B14 0%, #000000 70%)";

/* ── WebGL Renderer ──────────────────────────────────────────────────── */
class WebGLRenderer {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext;
  private program: WebGLProgram | null = null;
  private vs: WebGLShader | null = null;
  private fs: WebGLShader | null = null;
  private buffer: WebGLBuffer | null = null;
  private scale: number;
  private shaderSource: string;
  private mouseMove: [number, number] = [0, 0];
  private mouseCoords: [number, number] = [0, 0];
  private pointerCoords: number[] = [0, 0];
  private nbrOfPointers = 0;

  private uniforms: Record<
    "resolution" | "time" | "move" | "touch" | "pointerCount" | "pointers",
    WebGLUniformLocation | null
  > = {
    resolution: null,
    time: null,
    move: null,
    touch: null,
    pointerCount: null,
    pointers: null,
  };

  private vertexSrc = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

  private vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, scale: number) {
    this.canvas = canvas;
    this.scale = scale;
    this.gl = gl;
    this.gl.viewport(0, 0, canvas.width * scale, canvas.height * scale);
    this.shaderSource = defaultShaderSource;
  }

  updateShader(source: string) {
    this.reset();
    this.shaderSource = source;
    this.setup();
    this.init();
  }

  updateMove(deltas: [number, number]) {
    this.mouseMove = deltas;
  }

  updateMouse(coords: [number, number]) {
    this.mouseCoords = coords;
  }

  updatePointerCoords(coords: number[]) {
    this.pointerCoords = coords;
  }

  updatePointerCount(nbr: number) {
    this.nbrOfPointers = nbr;
  }

  updateScale(scale: number) {
    this.scale = scale;
    this.gl.viewport(0, 0, this.canvas.width * scale, this.canvas.height * scale);
  }

  compile(shader: WebGLShader, source: string) {
    const gl = this.gl;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const error = gl.getShaderInfoLog(shader);
      console.error("Shader compilation error:", error);
    }
  }

  test(source: string) {
    let result: string | null = null;
    const gl = this.gl;
    const shader = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      result = gl.getShaderInfoLog(shader);
    }
    gl.deleteShader(shader);
    return result;
  }

  reset() {
    const gl = this.gl;
    if (this.program && !gl.getProgramParameter(this.program, gl.DELETE_STATUS)) {
      if (this.vs) {
        gl.detachShader(this.program, this.vs);
        gl.deleteShader(this.vs);
      }
      if (this.fs) {
        gl.detachShader(this.program, this.fs);
        gl.deleteShader(this.fs);
      }
      gl.deleteProgram(this.program);
    }
    // Libera o buffer anterior (init() cria um novo a cada chamada).
    if (this.buffer) {
      gl.deleteBuffer(this.buffer);
    }
    this.program = null;
    this.vs = null;
    this.fs = null;
    this.buffer = null;
  }

  setup() {
    const gl = this.gl;
    this.vs = gl.createShader(gl.VERTEX_SHADER)!;
    this.fs = gl.createShader(gl.FRAGMENT_SHADER)!;
    this.compile(this.vs, this.vertexSrc);
    this.compile(this.fs, this.shaderSource);
    this.program = gl.createProgram()!;
    gl.attachShader(this.program, this.vs);
    gl.attachShader(this.program, this.fs);
    gl.linkProgram(this.program);

    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(this.program));
    }
  }

  init() {
    const gl = this.gl;
    const program = this.program!;

    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    this.uniforms = {
      resolution: gl.getUniformLocation(program, "resolution"),
      time: gl.getUniformLocation(program, "time"),
      move: gl.getUniformLocation(program, "move"),
      touch: gl.getUniformLocation(program, "touch"),
      pointerCount: gl.getUniformLocation(program, "pointerCount"),
      pointers: gl.getUniformLocation(program, "pointers"),
    };
  }

  render(now = 0) {
    const gl = this.gl;
    const program = this.program;

    if (!program || gl.getProgramParameter(program, gl.DELETE_STATUS)) return;

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);

    gl.uniform2f(this.uniforms.resolution, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.uniforms.time, now * 1e-3);
    gl.uniform2f(this.uniforms.move, this.mouseMove[0], this.mouseMove[1]);
    gl.uniform2f(this.uniforms.touch, this.mouseCoords[0], this.mouseCoords[1]);
    gl.uniform1i(this.uniforms.pointerCount, this.nbrOfPointers);
    gl.uniform2fv(this.uniforms.pointers, this.pointerCoords);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

/* ── Pointer Handler ─────────────────────────────────────────────────── */
class PointerHandler {
  private scale: number;
  private active = false;
  private pointers = new Map<number, [number, number]>();
  private lastCoords: [number, number] = [0, 0];
  private moves: [number, number] = [0, 0];
  private disposers: Array<() => void> = [];

  constructor(element: HTMLCanvasElement, scale: number) {
    this.scale = scale;

    const map = (el: HTMLCanvasElement, s: number, x: number, y: number): [number, number] => [
      x * s,
      el.height - y * s,
    ];

    const listen = <K extends keyof HTMLElementEventMap>(type: K, handler: (e: HTMLElementEventMap[K]) => void) => {
      element.addEventListener(type, handler);
      this.disposers.push(() => element.removeEventListener(type, handler));
    };

    listen("pointerdown", (e) => {
      this.active = true;
      this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
    });

    listen("pointerup", (e) => {
      if (this.count === 1) {
        this.lastCoords = this.first;
      }
      this.pointers.delete(e.pointerId);
      this.active = this.pointers.size > 0;
    });

    listen("pointerleave", (e) => {
      if (this.count === 1) {
        this.lastCoords = this.first;
      }
      this.pointers.delete(e.pointerId);
      this.active = this.pointers.size > 0;
    });

    listen("pointermove", (e) => {
      if (!this.active) return;
      this.lastCoords = [e.clientX, e.clientY];
      this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
      this.moves = [this.moves[0] + e.movementX, this.moves[1] + e.movementY];
    });
  }

  /** Remove todos os listeners registrados no canvas. */
  destroy() {
    this.disposers.forEach((dispose) => dispose());
    this.disposers = [];
    this.pointers.clear();
  }

  getScale() {
    return this.scale;
  }

  updateScale(scale: number) {
    this.scale = scale;
  }

  get count() {
    return this.pointers.size;
  }

  get move(): [number, number] {
    return this.moves;
  }

  get coords(): number[] {
    return this.pointers.size > 0 ? Array.from(this.pointers.values()).flat() : [0, 0];
  }

  get first(): [number, number] {
    return this.pointers.values().next().value || this.lastCoords;
  }
}

/* ── Hook ────────────────────────────────────────────────────────────── */
const getDpr = () => Math.max(1, 0.5 * window.devicePixelRatio);

const useShaderBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const pointersRef = useRef<PointerHandler | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    // Sem WebGL2: mantém o canvas, com o fallback estático como fundo.
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    const renderer = new WebGLRenderer(canvas, gl, getDpr());

    // Shader inválido: mesmo fallback, sem quebrar a página.
    if (renderer.test(defaultShaderSource) !== null) {
      canvas.style.background = FALLBACK_BACKGROUND;
      return;
    }

    const pointers = new PointerHandler(canvas, getDpr());
    rendererRef.current = renderer;
    pointersRef.current = pointers;
    renderer.updateShader(defaultShaderSource);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    let lastNow = 0;

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      const dpr = getDpr();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      renderer.updateScale(dpr);
      pointers.updateScale(dpr);

      // Redimensionar limpa o buffer: redesenha se o loop não estiver rodando.
      if (animationFrameRef.current === null) {
        renderer.render(reducedMotion.matches ? 0 : lastNow);
      }
    };

    const loop = (now: number) => {
      lastNow = now;
      renderer.updateMouse(pointers.first);
      renderer.updatePointerCount(pointers.count);
      renderer.updatePointerCoords(pointers.coords);
      renderer.updateMove(pointers.move);
      renderer.render(now);
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    const start = () => {
      if (animationFrameRef.current === null) {
        animationFrameRef.current = requestAnimationFrame(loop);
      }
    };

    const stop = () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };

    // Roda só se estiver visível e sem prefers-reduced-motion.
    const sync = () => {
      if (!reducedMotion.matches && isVisible) start();
      else stop();
    };

    const onReducedMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        renderer.render(0);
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

    resize();
    if (reducedMotion.matches) {
      renderer.render(0); // frame único
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      stop();
      pointers.destroy();
      renderer.reset();
      rendererRef.current = null;
      pointersRef.current = null;
    };
  }, []);

  return canvasRef;
};

/* ── Componente ──────────────────────────────────────────────────────── */
export function ShaderBackground() {
  const canvasRef = useShaderBackground();

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full touch-none"
      style={{background: "black"}}
    />
  );
}

export default ShaderBackground;

/* ── Shader (GLSL original, sem alterações) ──────────────────────────── */
const defaultShaderSource = `#version 300 es
/*********
* made by Matthias Hurrle (@atzedent)
*
*	To explore strange new worlds, to seek out new life
*	and new civilizations, to boldly go where no man has
*	gone before.
*/
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
// Returns a pseudo random number for a given point (white noise)
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
// Returns a pseudo random number for a given point (value noise)
float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float
  a=rnd(i),
  b=rnd(i+vec2(1,0)),
  c=rnd(i+vec2(0,1)),
  d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
// Returns a pseudo random number for a given point (fractal noise)
float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}
float clouds(vec2 p) {
	float d=1., t=.0;
	for (float i=.0; i<3.; i++) {
		float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
		t=mix(t,d,a);
		d=a;
		p*=2./(i+1.);
	}
	return t;
}
void main(void) {
	vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
	vec3 col=vec3(0);
	float bg=clouds(vec2(st.x+T*.5,-st.y));
	uv*=1.-.3*(sin(T*.2)*.5+.5);
	for (float i=1.; i<12.; i++) {
		uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.5+.1*uv.x);
		vec2 p=uv;
		float d=length(p);
		col+=.00125/d*(cos(sin(i)*vec3(1,2,3))+1.);
		float b=noise(i+p+bg*1.731);
		col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
		col=mix(col,vec3(bg*.25,bg*.137,bg*.05),d);
	}
	O=vec4(col,1);
}`;
