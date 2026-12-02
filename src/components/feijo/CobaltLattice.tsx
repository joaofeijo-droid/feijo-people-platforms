import { useEffect, useRef } from "react";

/**
 * Treliça 3×3×3: cada nó é uma pessoa, cada aresta um processo.
 * Quatro nós viram cubos sólidos, um por plataforma (P.01–P.04).
 *
 * Motor 3D mínimo em Canvas 2D (projeção em perspectiva + algoritmo do pintor),
 * sem dependências: ~4 KB. Pausa fora da tela e com a aba oculta.
 * Com prefers-reduced-motion desenha um único quadro estático.
 */

type V = [number, number, number];

const COBALT = "#245BFF";
const SOFT = "#8FABFF";
const MUTED = "#A6B2C8";
const FACE_DARK: V = [10, 24, 82];
const FACE_MID: V = [36, 91, 255];
const FACE_LIGHT: V = [143, 171, 255];

const CUBE_HALF = 0.3;
const GRID = [-1, 0, 1];
const CUBES: { at: V; label: string }[] = [
  { at: [-1, -1, 0], label: "P.01" },
  { at: [1, 0, -1], label: "P.02" },
  { at: [0, 1, 1], label: "P.03" },
  { at: [1, -1, 1], label: "P.04" },
];
const isCube = (p: V) =>
  CUBES.some((c) => c.at[0] === p[0] && c.at[1] === p[1] && c.at[2] === p[2]);

// Arestas da treliça (nós adjacentes), encurtadas onde tocam um cubo para não atravessá-lo.
const NODES: V[] = GRID.flatMap((x) => GRID.flatMap((y) => GRID.map((z) => [x, y, z] as V)));
const EDGES: [V, V][] = [];
const step = (p: V, axis: number, by: number): V => {
  const r: V = [p[0], p[1], p[2]];
  r[axis] = (r[axis] ?? 0) + by;
  return r;
};
for (const a of NODES) {
  for (let axis = 0; axis < 3; axis++) {
    if (a[axis] === 1) continue;
    const b = step(a, axis, 1);
    EDGES.push([
      isCube(a) ? step(a, axis, CUBE_HALF) : a,
      isCube(b) ? step(b, axis, -CUBE_HALF) : b,
    ]);
  }
}

const FACES: { n: V; v: V[] }[] = (() => {
  const h = CUBE_HALF;
  const q = (n: V, u: V, w: V) => ({
    n,
    v: [
      [
        n[0] * h + u[0] * h + w[0] * h,
        n[1] * h + u[1] * h + w[1] * h,
        n[2] * h + u[2] * h + w[2] * h,
      ],
      [
        n[0] * h - u[0] * h + w[0] * h,
        n[1] * h - u[1] * h + w[1] * h,
        n[2] * h - u[2] * h + w[2] * h,
      ],
      [
        n[0] * h - u[0] * h - w[0] * h,
        n[1] * h - u[1] * h - w[1] * h,
        n[2] * h - u[2] * h - w[2] * h,
      ],
      [
        n[0] * h + u[0] * h - w[0] * h,
        n[1] * h + u[1] * h - w[1] * h,
        n[2] * h + u[2] * h - w[2] * h,
      ],
    ] as V[],
  });
  return [
    q([1, 0, 0], [0, 1, 0], [0, 0, 1]),
    q([-1, 0, 0], [0, 1, 0], [0, 0, 1]),
    q([0, 1, 0], [1, 0, 0], [0, 0, 1]),
    q([0, -1, 0], [1, 0, 0], [0, 0, 1]),
    q([0, 0, 1], [1, 0, 0], [0, 1, 0]),
    q([0, 0, -1], [1, 0, 0], [0, 1, 0]),
  ];
})();

const FRAME = 1.75; // caixa de referência
const FLOOR_Y = 1.75;
const CAM = 7.4;
const FOCAL = 3.2;
const LIGHT: V = (() => {
  const l: V = [-0.45, -0.75, -0.5];
  const m = Math.hypot(...l);
  return [l[0] / m, l[1] / m, l[2] / m];
})();

const mix = (a: V, b: V, t: number) => a.map((v, i) => Math.round(v + (b[i]! - v) * t)) as V;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

type Props = {
  className?: string;
  reducedMotion?: boolean;
  /** Recebe os ângulos (graus) ~8x/s, para exibir como leitura técnica. */
  onReadout?: (yaw: number, pitch: number) => void;
};

export function CobaltLattice({ className, reducedMotion = false, onReadout }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const readout = useRef(onReadout);
  readout.current = onReadout;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let lastReadout = 0;
    let yaw = 0.62;
    let pitch = 0.46;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scroll = 0;
    let scrollT = 0;
    let t = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const project = (
      p: V,
      cy: number,
      sy: number,
      cp: number,
      sp: number,
    ): { x: number; y: number; z: number } => {
      // yaw (eixo Y), depois pitch (eixo X)
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const k = FOCAL / (CAM + z2);
      const s = Math.min(w, h) * 0.255;
      return { x: w / 2 + x1 * k * s, y: h / 2 + y2 * k * s, z: z2 };
    };
    const rot = (n: V, cy: number, sy: number, cp: number, sp: number): V => {
      const x1 = n[0] * cy + n[2] * sy;
      const z1 = -n[0] * sy + n[2] * cy;
      return [x1, n[1] * cp - z1 * sp, n[1] * sp + z1 * cp];
    };

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      const cy = Math.cos(yaw),
        sy = Math.sin(yaw),
        cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      const P = (p: V) => project(p, cy, sy, cp, sp);
      const px = Math.max(1, Math.min(w, h) / 520);

      // 1) piso e caixa de referência (fundo, sempre atrás)
      ctx!.lineWidth = px;
      ctx!.strokeStyle = "rgba(38,51,77,.9)";
      ctx!.beginPath();
      for (let i = -4; i <= 4; i++) {
        const g = (i / 4) * FRAME * 1.4;
        const a = P([g, FLOOR_Y, -FRAME * 1.4]),
          b = P([g, FLOOR_Y, FRAME * 1.4]);
        const c = P([-FRAME * 1.4, FLOOR_Y, g]),
          d = P([FRAME * 1.4, FLOOR_Y, g]);
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
        ctx!.moveTo(c.x, c.y);
        ctx!.lineTo(d.x, d.y);
      }
      ctx!.stroke();

      ctx!.setLineDash([4 * px, 6 * px]);
      ctx!.strokeStyle = "rgba(143,171,255,.28)";
      ctx!.beginPath();
      const cs: V[] = [];
      for (const x of [-FRAME, FRAME])
        for (const y of [-FRAME, FRAME]) for (const z of [-FRAME, FRAME]) cs.push([x, y, z]);
      const seg = (i: number, j: number) => {
        const a = P(cs[i]!),
          b = P(cs[j]!);
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
      };
      [
        [0, 1],
        [2, 3],
        [4, 5],
        [6, 7],
        [0, 2],
        [1, 3],
        [4, 6],
        [5, 7],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
      ].forEach(([i, j]) => seg(i!, j!));
      ctx!.stroke();
      ctx!.setLineDash([]);

      // 2) lista de desenho ordenada por profundidade (pintor)
      type Item = { z: number; run: () => void };
      const items: Item[] = [];

      for (const [a, b] of EDGES) {
        const A = P(a),
          B = P(b);
        const z = (A.z + B.z) / 2;
        items.push({
          z,
          run: () => {
            const depth = clamp(1 - (z + 2.4) / 4.8);
            ctx!.strokeStyle = COBALT;
            ctx!.globalAlpha = 0.28 + depth * 0.7;
            ctx!.lineWidth = px * (1 + depth * 0.8);
            ctx!.beginPath();
            ctx!.moveTo(A.x, A.y);
            ctx!.lineTo(B.x, B.y);
            ctx!.stroke();
            ctx!.globalAlpha = 1;
          },
        });
      }

      for (const n of NODES) {
        if (isCube(n)) continue;
        const A = P(n);
        items.push({
          z: A.z,
          run: () => {
            const depth = clamp(1 - (A.z + 2.4) / 4.8);
            const s = px * (2.5 + depth * 2.5);
            ctx!.fillStyle = SOFT;
            ctx!.globalAlpha = 0.35 + depth * 0.65;
            ctx!.fillRect(A.x - s / 2, A.y - s / 2, s, s);
            ctx!.globalAlpha = 1;
          },
        });
      }

      const labels: { x: number; y: number; z: number; text: string }[] = [];
      for (const c of CUBES) {
        for (const f of FACES) {
          const n = rot(f.n, cy, sy, cp, sp);
          const fw: V = [
            c.at[0] + f.n[0] * CUBE_HALF,
            c.at[1] + f.n[1] * CUBE_HALF,
            c.at[2] + f.n[2] * CUBE_HALF,
          ];
          const center = P(fw);
          // face visível: a normal aponta contra o vetor câmera→face (câmera em z = -CAM, espaço da vista)
          const fv = rot(fw, cy, sy, cp, sp);
          if (n[0] * fv[0] + n[1] * fv[1] + n[2] * (fv[2] + CAM) >= 0) continue;
          const pts = f.v.map((v) => P([c.at[0] + v[0], c.at[1] + v[1], c.at[2] + v[2]]));
          const lit = clamp(-(n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]) * 0.5 + 0.5);
          const col =
            lit < 0.5
              ? mix(FACE_DARK, FACE_MID, lit * 2)
              : mix(FACE_MID, FACE_LIGHT, (lit - 0.5) * 2);
          items.push({
            z: center.z - 0.01,
            run: () => {
              ctx!.beginPath();
              pts.forEach((q, i) => (i ? ctx!.lineTo(q.x, q.y) : ctx!.moveTo(q.x, q.y)));
              ctx!.closePath();
              ctx!.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
              ctx!.fill();
              ctx!.strokeStyle = "rgba(200,215,255,.55)";
              ctx!.lineWidth = px;
              ctx!.stroke();
            },
          });
        }
        const L = P(c.at);
        labels.push({ x: L.x, y: L.y, z: L.z, text: c.label });
      }

      items.sort((a, b) => b.z - a.z);
      items.forEach((i) => i.run());

      // 3) rótulos das plataformas, por cima, com linha-guia reta
      const fs = Math.max(10, Math.min(w, h) / 46);
      ctx!.font = `500 ${fs}px "Space Grotesk", Inter, sans-serif`;
      ctx!.textBaseline = "alphabetic";
      for (const l of labels) {
        const ox = l.x + Math.min(w, h) * 0.075;
        const oy = l.y - Math.min(w, h) * 0.075;
        ctx!.strokeStyle = "rgba(166,178,200,.6)";
        ctx!.lineWidth = px;
        ctx!.beginPath();
        ctx!.moveTo(l.x, l.y);
        ctx!.lineTo(ox, oy);
        ctx!.lineTo(ox + ctx!.measureText(l.text).width + 6 * px, oy);
        ctx!.stroke();
        ctx!.fillStyle = MUTED;
        ctx!.fillText(l.text, ox + 3 * px, oy - 4 * px);
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;
      // Suavização exponencial: independente do frame rate e interrompível (retarget).
      const k = 1 - Math.exp(-dt * 4.5);
      pointer.x += (pointer.tx - pointer.x) * k;
      pointer.y += (pointer.ty - pointer.y) * k;
      scroll += (scrollT - scroll) * k;
      yaw = 0.62 + t * 0.14 + pointer.x * 0.5 + scroll * 1.6;
      pitch = 0.46 + pointer.y * 0.2 - scroll * 0.35;
      draw();
      if (readout.current && now - lastReadout > 120) {
        lastReadout = now;
        const deg = (r: number) => ((r * 180) / Math.PI) % 360;
        readout.current(deg(yaw), deg(pitch));
      }
    };

    const start = () => {
      if (running || reducedMotion || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollT = clamp(window.scrollY / Math.max(1, window.innerHeight));
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    resize();

    if (reducedMotion) {
      readout.current?.((yaw * 180) / Math.PI, (pitch * 180) / Math.PI);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      onScroll();
      start();
    }
    // Garante a fonte carregada antes do quadro estático (reduced-motion) e dos rótulos.
    document.fonts?.ready.then(draw);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
