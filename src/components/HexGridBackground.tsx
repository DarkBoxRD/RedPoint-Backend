import { useRef, useEffect } from "react";

const VERT = `
attribute vec2 a_pos;
varying vec2 v_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_pos = a_pos;
}
`;

const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_hexSize;
uniform float u_pulseSpeed;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define SQRT3 1.73205087768

mat2 rotate2D(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 hexGrid(vec2 p, float size) {
  vec2 s = vec2(1.0, SQRT3);
  vec2 h = s * 0.5;
  vec2 a = mod(p, s) - h;
  vec2 b = mod(p - h, s) - h;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;
  float hexDist = max(dot(g, normalize(vec2(1.0, 1.73))), max(abs(g.x), abs(g.y)));
  return vec3((p - g) / size, hexDist / size);
}

vec3 hexTile(vec2 p, float t) {
  float r = length(p);
  float a = atan(p.y, p.x);
  float edge = abs(sin(a * 6.0));
  float glow = edge * 0.5;
  float pulse = sin(t * 2.0 + r * 4.0) * 0.5 + 0.5;
  float breath = sin(t * 0.7) * 0.5 + 0.5;
  return vec3(glow * pulse, pulse, breath);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 rt = rotate2D(u_time * 0.05) * uv;
  rt += vec2(sin(u_time * 0.03) * 0.1, cos(u_time * 0.02) * 0.1);
  vec3 hex = hexGrid(rt * 4.0, u_hexSize);
  vec2 hexCoord = hex.xy;
  float hexDist = hex.z;
  vec3 tile = hexTile(hexCoord, u_time * u_pulseSpeed);
  float glow = tile.x;
  float pulse = tile.y;
  float breath = tile.z;

  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    float mDist = length(mUV - uv);
    float mInfluence = smoothstep(0.5, 0.0, mDist);
    glow += mInfluence * 0.5;
  }

  float edgeGlow = smoothstep(0.5, 0.3, hexDist) * pulse * 0.8;
  vec3 edgeColor = vec3(1.0, 0.117, 0.152);
  vec3 innerColor = vec3(0.0, 0.0, 0.02);
  vec3 glowColor = vec3(1.0, 0.117, 0.152);
  vec3 col = mix(innerColor, edgeColor, edgeGlow) + glowColor * glow * 0.5 * breath;
  col += glowColor * pulse * 0.1 * exp(-length(uv) * 2.0);
  col += hash(gl_FragCoord.xy + fract(u_time)) * 0.02;
  float vig = smoothstep(0.8, 0.2, length(uv * 0.8));
  col *= vig;
  gl_FragColor = vec4(col, 1.0);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function HexGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uHexSize = gl.getUniformLocation(prog, "u_hexSize");
    const uPulseSpeed = gl.getUniformLocation(prog, "u_pulseSpeed");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    let mouseX = -1;
    let mouseY = -1;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const dpr = window.devicePixelRatio || 1;
      mouseX = e.clientX * dpr;
      mouseY = (canvas.clientHeight - e.clientY) * dpr;
    };
    const onLeave = () => {
      mouseX = -1;
      mouseY = -1;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    window.addEventListener("resize", resize);
    resize();

    const render = (t: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, t * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uHexSize, 1.0);
      gl.uniform1f(uPulseSpeed, 1.0);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
