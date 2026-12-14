/**
 * The backlit oak and the ground share one perspective and four time-of-day exposures.
 * Every rule reveals more foliage at its own twigs, with matching light and perspective.
 */
import {
  TREE_X as OFF_X,
  TREE_Y as OFF_Y,
  TREE_SCALE as SCALE,
  type TreeLayout,
} from '../../practice/treeLayout';
import { TREE_H, TREE_LIMBS, TREE_SPRITES, TREE_W } from '../../practice/treeMap';

export interface RuleLook {
  /** 0 not started … 4 mastered */
  stage: number;
  /** due for review: the tips yellow */
  wilting: boolean;
  /** keeps going wrong in real use: the whole spray yellows */
  shaky: boolean;
}

export interface TreeAssets {
  scenes: HTMLImageElement[];
  canopies: HTMLImageElement[];
  sprites: Record<string, HTMLImageElement>;
}

export interface TreeScene {
  setState: (looks: RuleLook[]) => void;
  setLight: (hour: number | null) => void;
  setFocus: (limb: number) => void;
  setSelected: (rule: number) => void;
  setHover: (rule: number) => void;
  /** rule under a pointer position, or -1 */
  ruleAt: (clientX: number, clientY: number) => number;
  setRunning: (on: boolean) => void;
  destroy: () => void;
}

const PHASES = ['night', 'sunrise', 'day', 'sunset'];
/** hour at which each phase starts fading into the next one */
const PHASE_ENDS = [5, 9, 17, 21];
const SPRITE_NAMES = Object.keys(TREE_SPRITES);
const TAU = Math.PI * 2;

let assetsPromise: Promise<TreeAssets> | null = null;

export function loadTreeAssets(): Promise<TreeAssets> {
  if (assetsPromise) return assetsPromise;
  const base = `${import.meta.env.BASE_URL}tree/`;
  const load = (name: string, format = 'webp') =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`tree image missing: ${name}`));
      img.src = `${base}${name}.${format}`;
    });
  assetsPromise = Promise.all([
    Promise.all(PHASES.map((p) => load(`oak-${p}`, 'jpg'))),
    Promise.all(PHASES.map((p) => load(`canopy-${p}`, 'jpg'))),
    Promise.all(SPRITE_NAMES.map((n) => load(`spr_${n}`))),
  ]).then(([scenes, canopies, sprites]) => ({
    canopies,
    scenes,
    sprites: Object.fromEntries(SPRITE_NAMES.map((n, i) => [n, sprites[i]])),
  }));
  assetsPromise.catch(() => {
    assetsPromise = null;
  });
  return assetsPromise;
}

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

/** How much of each phase to show at a given hour: one phase, or two while they cross-fade. */
export function phaseWeights(hour: number): number[] {
  const w = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    let d = hour - PHASE_ENDS[i];
    if (d > 12) d -= 24;
    if (d < -12) d += 24;
    if (Math.abs(d) < 0.5) {
      w[i] = 0.5 - d;
      w[(i + 1) % 4] = 0.5 + d;
      return w;
    }
  }
  w[hour >= 21 || hour < 5 ? 0 : hour < 9 ? 1 : hour < 17 ? 2 : 3] = 1;
  return w;
}

/** Soft light textures are painted once. No blur filters on the animation path. */
function makeLight(core: string, halo: string) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 96;
  const c = sprite.getContext('2d') as CanvasRenderingContext2D;
  const glow = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  glow.addColorStop(0, core);
  glow.addColorStop(0.095, core);
  glow.addColorStop(0.18, `${halo}bb`);
  glow.addColorStop(0.45, `${halo}48`);
  glow.addColorStop(1, `${halo}00`);
  c.fillStyle = glow;
  c.fillRect(0, 0, 96, 96);
  return sprite;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  colour: string;
  ground: number;
  rest: number;
}

export function createTreeScene(
  canvas: HTMLCanvasElement,
  assets: TreeAssets,
  layout: TreeLayout,
  options: { reduceMotion: boolean },
): TreeScene {
  canvas.width = TREE_W;
  canvas.height = TREE_H;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const make = (w: number, h: number) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return { canvas: c, ctx: c.getContext('2d') as CanvasRenderingContext2D };
  };
  const tree = make(TREE_W, TREE_H);
  const growth = make(TREE_W, TREE_H);
  const canopy = make(TREE_W, TREE_H);
  const tips = layout.points.filter((p) => p.tip || p.first);
  const markersAt = tips.filter((p) => p.first);
  let exposure = '';
  let growthChanged = true;
  const paths = layout.outlines.map((loops) => {
    const path = new Path2D();
    for (const p of loops) {
      path.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) path.lineTo(p[i], p[i + 1]);
      path.closePath();
    }
    return path;
  });
  const limbOfRule: number[] = [];
  for (const p of layout.points) if (p.rule >= 0) limbOfRule[p.rule] = p.limb;

  let looks: RuleLook[] = [];
  const lantern = makeLight('#fffad0', '#ffb844');
  const moonlight = makeLight('#edfffe', '#67e3e3');
  const random = rng(33);
  const motes = Array.from({ length: 36 }, () => ({
    x: random() * TREE_W,
    y: TREE_H * (0.53 + random() * 0.46),
    phase: random() * TAU,
    radius: 9 + random() * 19,
    speed: 0.35 + random() * 0.66,
  }));
  let hour: number | null = null;
  let selected = -1;
  let focus = -1;
  let hover = -1;
  let running = false;
  let frameId = 0;
  let last = 0;
  let lastDraw = 0;
  let nextLeaf = 0;
  let dirty = true;
  let destroyed = false;
  const particles: Particle[] = [];

  // Paint several lobes around each stem. Their union reveals a single continuous
  // canopy, so two neighbouring sprays share the same shadows and foreground twigs.
  function grow(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
    const gradient = c.createRadialGradient(x, y, r * 0.56, x, y, r);
    gradient.addColorStop(0, '#fff');
    gradient.addColorStop(1, '#fff0');
    c.fillStyle = gradient;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function paintGrowth() {
    const c = growth.ctx;
    c.clearRect(0, 0, TREE_W, TREE_H);
    for (const p of tips) {
      const look = looks[p.rule];
      if (!look) continue;
      const stage = look.shaky ? 1 : look.stage;
      if (stage < 1) continue;
      const random = rng(p.seed);
      const r = [0, 24, 39, 54, 64][stage] * (0.92 + random() * 0.16);
      const dx = Math.cos(p.a);
      const dy = Math.sin(p.a);
      const x = p.x + 22 * dx;
      const y = p.y + 22 * dy;
      c.globalAlpha = focus >= 0 && p.limb !== focus ? 0.1 : 1;
      grow(c, x - 10 * dx, y - 10 * dy, r);
      grow(c, x - 23 * dx, y - 23 * dy, r * 0.75);
      for (let j = -1; j <= 1; j++) {
        const a = p.a + j * 1.32 + (random() - 0.5) * 0.7;
        const d = r * (0.32 + random() * 0.33);
        grow(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * (0.45 + random() * 0.33));
      }
    }
    c.globalAlpha = 1;
  }

  function drawExposure(
    c: CanvasRenderingContext2D,
    images: HTMLImageElement[],
    weights: number[],
  ) {
    let first = true;
    for (let i = 0; i < images.length; i++) {
      if (!weights[i]) continue;
      c.globalAlpha = first ? 1 : weights[i];
      c.drawImage(images[i], 0, 0, TREE_W, TREE_H);
      first = false;
    }
    c.globalAlpha = 1;
  }

  // This layer stays registered to the photographed branches, even in a close-up.
  // Cache the result across frames. Only particles and pointer feedback animate.
  function paintTree(weights: number[]) {
    const c = canopy.ctx;
    drawExposure(tree.ctx, assets.scenes, weights);
    drawExposure(c, assets.canopies, weights);
    c.save();
    c.globalCompositeOperation = 'color';
    for (const p of tips) {
      const look = looks[p.rule];
      if (!look?.shaky && !look?.wilting) continue;
      const x = p.x + 22 * Math.cos(p.a);
      const y = p.y + 22 * Math.sin(p.a);
      const r = look.shaky ? 35 : 25;
      const tint = c.createRadialGradient(x, y, r * 0.24, x, y, r);
      tint.addColorStop(0, look.shaky ? '#f69a27' : '#f3c141');
      tint.addColorStop(1, '#efae2400');
      c.fillStyle = tint;
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(growth.canvas, 0, 0);
    c.restore();
    tree.ctx.drawImage(canopy.canvas, 0, 0);

    // Keep the learning milestones, at the scale of the surrounding foliage.
    const markers = tree.ctx;
    markers.save();
    markers.shadowColor = 'rgba(27, 16, 5, 0.55)';
    markers.shadowBlur = 3;
    markers.shadowOffsetY = 2;
    for (const p of markersAt) {
      const look = looks[p.rule];
      if (!look || look.shaky || look.wilting || look.stage < 3) continue;
      const blossom = look.stage === 3;
      const name = blossom ? 'blossom' : 'apple';
      const [, , x, y, axis] = TREE_SPRITES[name];
      const size = (blossom ? 0.162 : 0.119) * (0.83 + rng(p.seed)() * 0.34);
      markers.save();
      markers.globalAlpha =
        (focus >= 0 && p.limb !== focus ? 0.2 : 1) * (0.97 - 0.44 * weights[0] - 0.12 * weights[3]);
      markers.translate(p.x + 17 * Math.cos(p.a), p.y + 17 * Math.sin(p.a));
      markers.rotate((blossom ? p.a : Math.PI / 2) - axis);
      markers.scale(size, size);
      markers.drawImage(assets.sprites[name], -x, -y);
      markers.restore();
    }
    markers.restore();
  }

  function dropLeaves(l: number, n: number) {
    const leafy = layout.byLimb[l].filter((p) => (looks[p.rule]?.stage ?? 0) >= 2);
    if (leafy.length === 0) return;
    for (let i = 0; i < n && particles.length < 60; i++) {
      const p = leafy[(Math.random() * leafy.length) | 0];
      const look = looks[p.rule];
      particles.push({
        x: p.x + (Math.random() - 0.5) * 50,
        y: p.y + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.25) * 50,
        vy: 40 + Math.random() * 60,
        phase: Math.random() * 6,
        colour: look?.shaky
          ? '#d9a52e'
          : (look?.stage ?? 0) >= 3 && Math.random() < 0.5
            ? '#ffdbe6'
            : ['#6f9a2e', '#8fb23a', '#55852a'][(Math.random() * 3) | 0],
        ground: 870 + Math.random() * 150,
        rest: 0,
      });
    }
  }

  function outline(path: Path2D, width: number, colour: string) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = width + 2.5;
    ctx.stroke(path);
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.stroke(path);
  }

  function highlight(rule: number, chosen: boolean) {
    const path = paths[rule];
    if (!path) return;
    ctx.fillStyle = chosen ? 'rgba(255,223,135,0.22)' : 'rgba(255,255,255,0.18)';
    ctx.fill(path);
    outline(path, 3.2, chosen ? '#ffeb97' : '#ffffff');
  }

  function lights(t: number, night: number) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const p of motes) {
      const phase = t * p.speed + p.phase;
      const x = p.x + Math.sin(phase) * 22;
      const y = p.y + Math.cos(phase * 0.66) * 15;
      ctx.globalAlpha = (0.05 + 0.68 * night) * (0.55 + 0.45 * Math.sin(phase * 1.6));
      ctx.drawImage(
        p.phase > 4 ? moonlight : lantern,
        x - p.radius,
        y - p.radius,
        p.radius * 2,
        p.radius * 2,
      );
    }
    ctx.restore();
  }

  function render(t: number, dt: number) {
    const now = new Date();
    const w = phaseWeights(hour ?? now.getHours() + now.getMinutes() / 60);
    if (options.reduceMotion) t = 0;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const light = w.join(',');
    if (growthChanged || light !== exposure) {
      if (growthChanged) paintGrowth();
      paintTree(w);
      exposure = light;
      growthChanged = false;
    }
    ctx.drawImage(tree.canvas, 0, 0);

    ctx.setTransform(SCALE, 0, 0, SCALE, OFF_X, OFF_Y);
    if (hover >= 0 && hover !== selected) highlight(hover, false);
    if (selected >= 0) highlight(selected, true);
    for (const p of markersAt) {
      if (focus >= 0 && p.limb !== focus) continue;
      const look = looks[p.rule];
      if (!look) continue;
      const x = p.x + 22 * Math.cos(p.a);
      const y = p.y + 22 * Math.sin(p.a);
      if (look.shaky) {
        ctx.strokeStyle = '#ffc669';
        ctx.lineWidth = 3;
        ctx.setLineDash([9, 7]);
        ctx.beginPath();
        ctx.arc(x, y, 29, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (look.stage === 0 && (focus >= 0 || w[0] > 0)) {
        const r = 16 + 6 * w[0];
        ctx.globalAlpha = (focus >= 0 ? 0.81 : 0.38 * w[0]) * (0.78 + 0.22 * Math.sin(t * 1.5 + x));
        ctx.drawImage(lantern, x - r, y - r, 2 * r, 2 * r);
        ctx.globalAlpha = 1;
      }
    }
    lights(t, w[0]);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.y < p.ground) {
        p.x += (p.vx + Math.sin(t * 3 + p.phase) * 60) * dt;
        p.y += p.vy * dt;
      } else {
        p.rest += dt;
        if (p.rest > 5) {
          particles.splice(i, 1);
          continue;
        }
      }
      ctx.globalAlpha = p.rest > 3 ? Math.max(0, 1 - (p.rest - 3) / 2) : 1;
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 7, 3.4, p.rest ? p.phase : t * 2.5 + p.phase, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(ms: number) {
    frameId = 0;
    if (destroyed || !running) return;
    // ~30 frames a second is plenty for drifting leaves, and still: only when something changed
    if (ms - lastDraw >= 30 && (!options.reduceMotion || dirty)) {
      const t = ms / 1000;
      const dt = Math.min(0.1, t - last || 0);
      last = t;
      lastDraw = ms;
      dirty = false;
      if (!options.reduceMotion && t > nextLeaf) {
        nextLeaf = t + 0.6 + Math.random() * 1.2;
        dropLeaves((Math.random() * TREE_LIMBS.length) | 0, 1);
      }
      render(t, dt);
    }
    if (!options.reduceMotion || dirty) frameId = requestAnimationFrame(frame);
  }

  function wake() {
    dirty = true;
    if (running && !frameId && !destroyed) frameId = requestAnimationFrame(frame);
  }

  return {
    setLight(value) {
      hour = value;
      wake();
    },
    setFocus(value) {
      if (focus === value) return;
      focus = value;
      growthChanged = true;
      wake();
    },
    setState(nextLooks) {
      const changed = TREE_LIMBS.map((_, l) =>
        layout.byLimb[l].some((p) => {
          const a = looks[p.rule];
          const b = nextLooks[p.rule];
          return (
            !a !== !b ||
            (a && b && (a.stage !== b.stage || a.wilting !== b.wilting || a.shaky !== b.shaky))
          );
        }),
      );
      const firstPaint = looks.length === 0;
      looks = nextLooks;

      changed.forEach((yes, l) => {
        if (!yes && !firstPaint) return;
        growthChanged = true;
        if (!firstPaint && !options.reduceMotion) {
          dropLeaves(l, 6);
        }
      });
      wake();
    },
    setSelected(rule) {
      if (rule === selected) return;
      selected = rule;
      if (rule >= 0 && !options.reduceMotion) dropLeaves(limbOfRule[rule], 2);
      wake();
    },
    setHover(rule) {
      if (rule === hover) return;
      hover = rule;
      wake();
    },
    ruleAt(clientX, clientY) {
      const box = canvas.getBoundingClientRect();
      if (box.width === 0) return -1;
      const x = ((clientX - box.left) * TREE_W) / box.width;
      const y = ((clientY - box.top) * TREE_H) / box.height;
      const rule = layout.hit((x - OFF_X) / SCALE, (y - OFF_Y) / SCALE);
      return focus < 0 || limbOfRule[rule] === focus ? rule : -1;
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      if (on) wake();
      else if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    },
    destroy() {
      destroyed = true;
      if (frameId) cancelAnimationFrame(frameId);
    },
  };
}
