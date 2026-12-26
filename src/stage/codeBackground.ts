import source from "../i18n/LanguageProvider.tsx?raw";
import { clamp } from "./math";

/**
 * Fundo: um monitor à noite, fotografado de perto. O código é o deste próprio
 * site (LanguageProvider.tsx), e só uma faixa dele fica em foco.
 */

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// R resolução, M cursor, T tempo, P posição na página, D brilho, N lado (0 direita, 1 esquerda), X textura do código
const FRAGMENT = `precision highp float;
uniform vec2 R,M;uniform float T,P,D,N;uniform sampler2D X;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// Área atrás da interface: ali o fundo sai de foco e escurece.
float behind(vec2 u,float A){
  float wide=step(1.,A);
  vec2 c=mix(vec2(A*.5,.66),vec2(A*mix(.745,.255,N),.53),wide);
  vec2 d=(u-c)/mix(vec2(A*.40,.17),vec2(.40,.30),wide);
  return exp(-pow(dot(d,d),1.6)*.9);
}
vec4 focus(vec2 q,float b){
  vec2 r=vec2(b*b)*.00022;
  return (texture2D(X,q,b*.55)*2.+texture2D(X,q+r,b*.6)+texture2D(X,q-r,b*.6)+texture2D(X,q+vec2(r.x,-r.y),b*.6)+texture2D(X,q-vec2(r.x,-r.y),b*.6))/6.;
}
vec3 scene(vec2 u,float A){
  float s=mix(1.,-1.,N);
  vec2 p=rot(.13*s)*(u-vec2(A*mix(.70,.30,N),.5)+(M-.5)*vec2(.03,.02));
  float w=1.-p.x*.44*s+p.y*.10;
  vec2 q=p/w,uv=vec2(q.x*.56+.33,-q.y*.56+P*1.55+T*.0012);
  float back=behind(u,A),blur=clamp(max(abs(w-.98)*13.-.7,0.)+back*3.6,0.,5.5);
  vec4 t=focus(uv,blur),h=texture2D(X,uv,5.2),h2=texture2D(X,uv,7.);
  vec3 c=vec3(.88,.30,.075)*t.r+vec3(1.,.66,.38)*t.g*1.15+vec3(.34,.10,.03)*t.b;
  c*=1.+.5*smoothstep(1.5,0.,blur);
  c=mix(c,vec3(1.,.36,.10)*dot(c,vec3(.34,.5,.16))*1.25,smoothstep(.6,3.2,blur)*.75);
  c+=vec3(.70,.19,.04)*(h.r+h.g)*.42+vec3(.55,.14,.03)*(h2.r+h2.g)*.38;
  float m=exp(-pow(max(abs(p.x*s-.08)-.10,0.)*1.9,2.))*exp(-pow(abs(p.y)*1.25,2.6));
  float k=mix(1.,.66,smoothstep(0.,.2,P));
  m*=mix(smoothstep(.12,.32,u.y),1.,step(1.,A));
  return c*m*k*.86*(1.-.62*back)+vec3(.30,.075,.016)*exp(-dot(p,p)*3.4)*.44*k+vec3(.012,.008,.007);
}
void main(){
  vec2 u=gl_FragCoord.xy/R.y;
  vec3 c=scene(u,R.x/R.y)*D;
  c=c/(1.+c*.28);
  float f=mod(floor(T*10.),60.),g=hash(gl_FragCoord.xy+f*17.)+hash(gl_FragCoord.yx+91.+f*11.)-1.;
  c+=g*(.012+.05*sqrt(max(c.r,0.)));
  gl_FragColor=vec4(max(c,0.),1.);
}`;

const TEXTURE_SIZE = 2048;
const LINE_COUNT = 42;
const FRAME_MS = 30;
const TOKENS =
  /(\/\/.*|\/\*.*)|("[^"]*"|`[^`]*`)|\b(import|export|const|return|function|async|await|if|for|of|new|try|catch|finally|typeof|null|throw|type)\b|([A-Za-z_$][\w$]*)|([^\sA-Za-z_$]+)/g;

/** Desenha o código em três canais: vermelho texto, verde destaque, azul comentário e pontuação. */
function drawCode() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TEXTURE_SIZE;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
  ctx.globalCompositeOperation = "lighter";
  ctx.font = '500 33px "JetBrains Mono",Consolas,Menlo,monospace';
  ctx.textBaseline = "middle";

  const all = source.split(/\r?\n/);
  const first = Math.max(
    0,
    all.findIndex((line) => line.startsWith("function readInitialLang")),
  );
  const lineHeight = TEXTURE_SIZE / LINE_COUNT;
  const charWidth = ctx.measureText("m").width;

  for (let i = 0; i < LINE_COUNT; i++) {
    const y = (i + 0.5) * lineHeight;
    ctx.fillStyle = "#0000b0";
    ctx.textAlign = "right";
    ctx.fillText(String(first + i + 1), 92, y);
    ctx.textAlign = "left";
    for (const m of (all[first + i] ?? "").matchAll(TOKENS)) {
      ctx.fillStyle = m[1] ? "#0000ff" : m[2] || m[3] ? "#00ff00" : m[4] ? "#ff0000" : "#5000b0";
      ctx.fillText(m[0], 140 + m.index * charWidth, y);
    }
  }
  return canvas;
}

export type CodeBackground = {
  /** Posição na página, brilho e lado, todos de 0 a 1. */
  set: (state: { progress: number; brightness: number; side: number; paused: boolean }) => void;
  destroy: () => void;
};

/** Devolve null quando o aparelho não tem WebGL; nesse caso o CSS mostra uma luz parada. */
export function createCodeBackground(canvas: HTMLCanvasElement, reduced: boolean): CodeBackground | null {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;

  const names = ["R", "M", "T", "P", "D", "N"] as const;
  let uniforms: Record<(typeof names)[number], WebGLUniformLocation | null> | null = null;
  const state = { progress: 0, brightness: 1, side: 0, paused: false };
  const pointer = { x: 0.5, y: 0.5 };
  const eased = { x: 0.5, y: 0.5, progress: 0 };
  let time = 20;
  let last = 0;
  let frame = 0;

  const compile = (type: number, code: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    return shader;
  };

  function init() {
    if (!gl || gl.isContextLost()) return false;
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawCode());
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const anisotropic = gl.getExtension("EXT_texture_filter_anisotropic");
    if (anisotropic) gl.texParameterf(gl.TEXTURE_2D, anisotropic.TEXTURE_MAX_ANISOTROPY_EXT, 8);

    uniforms = Object.fromEntries(
      names.map((n) => [n, gl.getUniformLocation(program, n)]),
    ) as typeof uniforms;
    return true;
  }

  function draw() {
    if (!gl || !uniforms) return;
    gl.uniform2f(uniforms.R, canvas.width, canvas.height);
    gl.uniform2f(uniforms.M, eased.x, eased.y);
    gl.uniform1f(uniforms.T, time);
    gl.uniform1f(uniforms.P, eased.progress);
    gl.uniform1f(uniforms.D, state.brightness);
    gl.uniform1f(uniforms.N, state.side);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 1.25);
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    gl!.viewport(0, 0, width, height);
    draw();
  }

  // 30 quadros por segundo bastam para um movimento tão lento e poupam bateria.
  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME_MS) return;
    time += Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state.paused) return;
    eased.x += (pointer.x - eased.x) * 0.06;
    eased.y += (pointer.y - eased.y) * 0.06;
    eased.progress += (state.progress - eased.progress) * 0.12;
    draw();
  }

  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth;
    pointer.y = 1 - e.clientY / window.innerHeight;
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    uniforms = null;
  };
  const onRestored = () => {
    if (init()) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    }
  };

  if (!init()) return null;
  resize();
  gl.viewport(0, 0, canvas.width, canvas.height);
  window.addEventListener("resize", resize);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  if (!reduced) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(loop);
  }

  return {
    set(next) {
      Object.assign(state, next, { progress: clamp(next.progress) });
      if (reduced) {
        eased.progress = state.progress;
        draw();
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
    },
  };
}
