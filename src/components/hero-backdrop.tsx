"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Box, useColorMode } from "@chakra-ui/react";

/**
 * Hero background: a glowing grid seen at an angle, with pulses of light running
 * along its lines. The cursor casts a violet light and gently shifts the grid for
 * depth. Drawn on a canvas, so it stays crisp at any size.
 */

type Palette = {
  ground: string;
  road: string;
  roadGlow: string;
  node: string;
  pulse: string; // rgba prefix
  blend: GlobalCompositeOperation;
};

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: {
    ground: "rgba(139, 140, 248, 0.13)",
    road: "rgba(196, 181, 253, 0.75)",
    roadGlow: "rgba(124, 58, 237, 0.9)",
    node: "#ddd6fe",
    pulse: "rgba(221, 214, 254, ",
    blend: "lighter",
  },
  light: {
    ground: "rgba(79, 70, 229, 0.1)",
    road: "rgba(99, 102, 241, 0.55)",
    roadGlow: "rgba(99, 102, 241, 0.5)",
    node: "#6366f1",
    pulse: "rgba(79, 70, 229, ",
    blend: "source-over",
  },
};

const BLOCK = 3; // bright lines every 3 cells

type Layout = {
  W: number;
  H: number;
  t: number; // half tile width in px
  ox: number;
  oy: number;
  R: number; // grid radius
};

function layoutFor(W: number, H: number): Layout {
  const t = Math.max(30, Math.min(60, W / 28));
  return { W, H, t, ox: W * 0.55, oy: H * 0.38, R: Math.ceil(W / (2 * t) + H / t) + 3 };
}

function iso(L: Layout, i: number, j: number, z = 0): [number, number] {
  return [L.ox + (i - j) * L.t, L.oy + ((i + j) * L.t) / 2 - z];
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

function drawGrid(ctx: CanvasRenderingContext2D, L: Layout, pal: Palette) {
  const { W, H, R } = L;
  ctx.clearRect(0, 0, W, H);

  // Ground grid.
  ctx.lineWidth = 1;
  ctx.strokeStyle = pal.ground;
  ctx.beginPath();
  for (let k = -R; k <= R; k++) {
    if (mod(k, BLOCK) === 0) continue;
    let a = iso(L, k, -R), b = iso(L, k, R);
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
    a = iso(L, -R, k); b = iso(L, R, k);
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  }
  ctx.stroke();

  // Roads: glowing lines every BLOCK cells.
  ctx.save();
  ctx.strokeStyle = pal.road;
  ctx.shadowColor = pal.roadGlow;
  ctx.shadowBlur = 14;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let k = -R; k <= R; k++) {
    if (mod(k, BLOCK) !== 0) continue;
    const m = k + 0.5;
    let a = iso(L, m, -R), b = iso(L, m, R);
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
    a = iso(L, -R, m); b = iso(L, R, m);
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  }
  ctx.stroke();

  // Junctions.
  ctx.fillStyle = pal.node;
  ctx.shadowBlur = 14;
  for (let i = -R; i <= R; i++) {
    if (mod(i, BLOCK) !== 0) continue;
    for (let j = -R; j <= R; j++) {
      if (mod(j, BLOCK) !== 0) continue;
      const [x, y] = iso(L, i + 0.5, j + 0.5);
      if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
      ctx.beginPath();
      ctx.ellipse(x, y, 2.4, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

type Pulse = { axis: 0 | 1; k: number; s: number; v: number; len: number; age: number; life: number };

function newPulse(L: Layout): Pulse {
  // Start on a bright line that crosses a random point on screen, a little before that point.
  const x = (Math.random() * L.W - L.ox) / L.t;
  const y = (Math.random() * L.H - L.oy) / (L.t / 2);
  const i = (x + y) / 2;
  const j = (y - x) / 2;
  const axis: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
  const k = Math.round(((axis === 0 ? i : j) - 0.5) / BLOCK) * BLOCK;
  const dir = Math.random() < 0.5 ? 1 : -1;
  const along = axis === 0 ? j : i;
  return {
    axis,
    k,
    s: along - dir * (2 + Math.random() * 8),
    v: dir * (2.5 + Math.random() * 4.5),
    len: 1.5 + Math.random() * 2.5,
    age: 0,
    life: 3 + Math.random() * 4, // seconds; fades in and out over this
  };
}

function HeroBackdrop() {
  const { colorMode } = useColorMode();
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const layoutRef = useRef<Layout | null>(null);
  const modeRef = useRef(colorMode);
  modeRef.current = colorMode;

  // Draw the static grid on mount, on resize and when the theme changes.
  // Layout effect so the theme toggle's view transition captures the new grid.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const grid = gridRef.current;
    const fx = fxRef.current;
    if (!root || !grid || !fx) return;
    const render = () => {
      const { width: W, height: H } = grid.getBoundingClientRect();
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [grid, fx]) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      const L = layoutFor(W, H);
      layoutRef.current = L;
      const ctx = grid.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid(ctx, L, PALETTES[modeRef.current === "dark" ? "dark" : "light"]);
    };
    render();
    const ro = new ResizeObserver(render);
    ro.observe(root);
    return () => ro.disconnect();
  }, [colorMode]);

  // Light pulses along the roads, only while the hero is visible.
  useEffect(() => {
    const root = rootRef.current;
    const fx = fxRef.current;
    if (!root || !fx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = fx.getContext("2d");
    if (!ctx) return;

    let pulses: Pulse[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const L = layoutRef.current;
      if (!L) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const count = L.W < 768 ? 12 : 22;
      while (pulses.length < count) pulses.push(newPulse(L));

      const dpr = fx.width / L.W;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, L.W, L.H);
      const pal = PALETTES[modeRef.current === "dark" ? "dark" : "light"];
      ctx.globalCompositeOperation = pal.blend;
      ctx.lineCap = "round";

      pulses = pulses.map((p) => {
        p.s += p.v * dt;
        p.age += dt;
        if (p.age > p.life) return newPulse(L);
        const fade = Math.sin((Math.PI * p.age) / p.life);
        const tail = p.s - Math.sign(p.v) * p.len;
        const at = (s: number) => (p.axis === 0 ? iso(L, p.k + 0.5, s) : iso(L, s, p.k + 0.5));
        const [hx, hy] = at(p.s);
        const [tx, ty] = at(tail);
        if ((hx < -50 && tx < -50) || (hx > L.W + 50 && tx > L.W + 50) || (hy < -50 && ty < -50) || (hy > L.H + 50 && ty > L.H + 50)) return p;
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, pal.pulse + "0)");
        g.addColorStop(1, pal.pulse + (0.95 * fade).toFixed(3) + ")");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.shadowColor = pal.pulse + "1)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = pal.pulse + "1)";
        ctx.beginPath();
        ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return p;
      });
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(root);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Cursor: a violet light plus a gentle parallax shift (desktop only).
  useEffect(() => {
    const el = rootRef.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--px", (x / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", (y / r.height - 0.5).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      el.dataset.active = "true";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      el.dataset.active = "false";
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Box ref={rootRef} className="hero-backdrop" aria-hidden position="absolute" inset={0} pointerEvents="none" overflow="hidden" zIndex={0}>
      <div className="grid">
        <canvas ref={gridRef} />
        <canvas ref={fxRef} />
      </div>
      <div className="spot" />
      <div className="scrim" />
    </Box>
  );
}

export default HeroBackdrop;
