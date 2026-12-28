const STILLS = [
  "traxy", "onehand", "homy", "skydive", "jellykit", "escape", "contextdev", "claude56", "godraw", "deepline",
  "launchxd-trailer", "monid", "o11", "tryzen", "valley",
];
const NAMES = ["final", "final-2", "final-FINAL", "final-FINAL-2", "final-use-this", "final-ok-now", "final-FINAL-real", "fianl-FINAL"];
const NAMES_SMALL = ["final", "final-2", "final-FINAL", "fianl-FINAL"];
const SOURCE = { w: 384, h: 216 };
const DEPTHS = 1.6;

/** How often the keyframe is nudged. */
export const NUDGES = 9;

type Pose = { x: number; y: number; w: number; h: number; rot: number };
/** One cut of a still. The timeline moves the three weights; the rest is dealt once. */
export type Tile = {
  track: number;
  file: number;
  cue: number;
  /** the pile it lands in */
  pile: number;
  half: 0 | 1;
  still: number;
  crop: { size: number; x: number; y: number };
  depth: number;
  x: number;
  y: number;
  spin: number;
  turn: number;
  size: number;
  mess: { x: number; y: number; rot: number };
  /** how far each nudge knocks it out of its track, 0 for most */
  knocks: number[];
};

const between = (min: number, max: number) => min + Math.random() * (max - min);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const blend = (a: Pose, b: Pose, t: number): Pose => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  w: mix(a.w, b.w, t),
  h: mix(a.h, b.h, t),
  rot: mix(a.rot, b.rot, t),
});

const WEDGE = [[40, 37], [85, 60], [40, 83]] as const;
const EYES = [46, 64];
const PIVOT = { x: 56, y: 60 };
const LEAN = (-4 * Math.PI) / 180;

/** How deep a point is inside Cue's body, in units of its 120 box. Below 0 is outside. */
function inside(x: number, y: number) {
  let near = Infinity;
  let within = true;
  WEDGE.forEach(([ax, ay], i) => {
    const [bx, by] = WEDGE[(i + 1) % 3];
    const dx = bx - ax;
    const dy = by - ay;
    const along = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    near = Math.min(near, Math.hypot(x - ax - along * dx, y - ay - along * dy));
    if (dx * (y - ay) - dy * (x - ax) < 0) within = false;
  });
  return within ? 12 + near : 12 - near;
}

/** A place in Cue's body for every tile, clear of the eyes, each no bigger than the edge allows. */
function cuePlaces(count: number) {
  for (let pitch = 7; ; pitch -= 0.05) {
    const places: { x: number; y: number; size: number }[] = [];
    for (let y = 25 + pitch / 2; y < 95; y += pitch) {
      for (let x = 28 + pitch / 2; x < 97; x += pitch) {
        const depth = inside(x, y);
        const onEye = EYES.some((eye) => ((x - eye) / 6) ** 2 + ((y - 58) / 10.5) ** 2 < 1);
        if (depth > 1 && !onEye) places.push({ x, y, size: Math.min(pitch * 1.08, depth * 1.4) });
      }
    }
    if (places.length >= count) return places.sort((a, b) => b.size - a.size).slice(0, count).sort(() => Math.random() - 0.5);
  }
}

/** A still at small size, and the same still in flare for when it is part of Cue. */
function cutStill(image: HTMLImageElement, flare: string) {
  const paint = (tinted: boolean) => {
    const canvas = document.createElement("canvas");
    canvas.width = SOURCE.w;
    canvas.height = SOURCE.h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    if (tinted) {
      ctx.fillStyle = flare;
      ctx.fillRect(0, 0, SOURCE.w, SOURCE.h);
      ctx.globalCompositeOperation = "luminosity";
      ctx.globalAlpha = 0.28;
    }
    const scale = Math.max(SOURCE.w / image.naturalWidth, SOURCE.h / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    ctx.drawImage(image, (SOURCE.w - w) / 2, (SOURCE.h - h) / 2, w, h);
    return canvas;
  };
  return { plain: paint(false), tinted: paint(true) };
}

/**
 * The picture behind the story: tiles that drift, pack into timeline tracks, pile up as files, and become Cue.
 * Everything drawn follows from `state` and the tiles' weights, so it plays the same in both directions.
 */
export function createStory(canvas: HTMLCanvasElement, lines: HTMLElement[], spot: HTMLElement, small: boolean) {
  const ctx = canvas.getContext("2d");
  const count = small ? 140 : 260;
  const names = small ? NAMES_SMALL : NAMES;
  const columns = names.length / 2;
  const places = cuePlaces(count);
  const style = getComputedStyle(canvas);
  const color = (name: string) => style.getPropertyValue(name).trim();
  // on charcoal its lines are light; the eyes and the words on a light label are dark
  const ink = color("--foreground");
  const paper = color("--ink");
  const flare = color("--flare");
  const lane = "rgba(252, 252, 251, 0.08)"; // --muted is a color-mix(), which not every canvas can read
  const wedge = new Path2D("M40 37 85 60 40 83Z");
  const corners = ["M8 30V14a6 6 0 0 1 6-6h16", "M90 8h16a6 6 0 0 1 6 6v16", "M112 90v16a6 6 0 0 1-6 6H90", "M30 112H14a6 6 0 0 1-6-6V90"].map((d) => new Path2D(d));
  const jumps = Array.from({ length: NUDGES + 1 }, (_, n) => Array.from({ length: 12 }, () => (n ? between(-1, 1) * mix(0.05, 0.17, n / NUDGES) : 0)));

  const state = { drift: 0, lanes: 0, nudge: 0, names: 0, labels: 1, body: 0, eyes: 0, lids: 1, brackets: 0 };
  const tiles = Array.from({ length: count }, (_, i): Tile => {
    const half = (i % 2) as 0 | 1;
    const size = between(0.5, 1);
    return {
      track: 0,
      file: 0,
      cue: 0,
      half,
      pile: half * columns + (Math.floor(i / 2) % columns),
      still: Math.floor(Math.random() * STILLS.length),
      crop: { size, x: Math.random() * (1 - size), y: Math.random() * (1 - size) },
      depth: Math.random() ** 2.2,
      x: Math.random() * DEPTHS,
      y: (half ? 1 : -1) * Math.random(),
      spin: between(-0.5, 0.5),
      turn: between(0, Math.PI * 2),
      size: between(0.4, 2.2),
      mess: { x: between(-1, 1), y: between(-1, 1), rot: between(-0.24, 0.24) },
      knocks: Array.from({ length: NUDGES + 1 }, (_, n) => (Math.random() < 0.3 * (n / NUDGES) ? between(0.4, 1.3) : 0)),
    };
  }).sort((a, b) => a.depth - b.depth);

  const stills: (ReturnType<typeof cutStill> | undefined)[] = [];
  let width = 0;
  let height = 0;
  let top = 0;
  let bottom = 0;
  let band = 0;
  let words = { x: 0, y: 0 };
  let cue = { x: 0, y: 0, unit: 1 };
  let rows = 1;
  let rowHeight = 0;
  let clips: { row: number; x: number; w: number }[] = [];

  function measure() {
    const box = canvas.getBoundingClientRect();
    const place = spot.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Clear of the pill above and the page's timeline below.
    top = 80;
    bottom = height - (window.innerWidth >= 1024 ? 86 : 20);
    band = Math.max(...lines.map((line) => line.offsetHeight)) / 2 + 26;
    words = { x: Math.max(...lines.slice(0, 2).map((line) => line.offsetWidth)) * 0.62, y: Math.max(...lines.slice(0, 2).map((line) => line.offsetHeight)) * 0.68 };
    cue = { x: place.left - box.left, y: place.top - box.top, unit: place.width / 120 };

    const room = Math.max(40, Math.min(height / 2 - band - top, bottom - height / 2 - band));
    rows = Math.min(4, Math.max(1, Math.round(room / 52)));
    rowHeight = Math.min(76, room / rows);

    // Share each track between its tiles, wider than the stage so a jump never shows its end.
    const tracks = Array.from({ length: rows * 2 }, () => ({ sum: 0, x: 0 }));
    const dealt = [0, 0];
    const rowOf = tiles.map((tile) => tile.half * rows + (dealt[tile.half]++ % rows));
    tiles.forEach((tile, i) => (tracks[rowOf[i]].sum += tile.size));
    clips = tiles.map((tile, i) => {
      const track = tracks[rowOf[i]];
      const w = (tile.size / track.sum) * width * 1.4;
      const x = track.x + w / 2 - width * 0.2;
      track.x += w;
      return { row: rowOf[i], x, w };
    });
  }

  /** The middle of a track. Tracks are counted outwards from the words. */
  const rowY = (row: number) => (row < rows ? height / 2 - band - rowHeight * (row + 0.5) : height / 2 + band + rowHeight * (row - rows + 0.5));

  function drifting(tile: Tile): Pose {
    const w = mix(26, Math.min(200, 70 + width * 0.1), tile.depth);
    const travel = tile.x - state.drift * mix(0.25, 1.5, tile.depth);
    const x = ((((travel % DEPTHS) + DEPTHS) % DEPTHS) - (DEPTHS - 1) / 2) * width;
    const y = height / 2 + tile.y * height * 0.56;
    // The words part the stream: every point is pushed out of an ellipse around them.
    const dx = (x - width / 2) / (words.x + w / 2);
    const dy = (y - height / 2) / (words.y + w / 2);
    const push = Math.sqrt(1 + 1 / Math.max(dx * dx + dy * dy, 0.0001));
    return {
      x: width / 2 + (x - width / 2) * push,
      y: height / 2 + (y - height / 2) * push,
      w,
      h: w * 0.5625,
      rot: tile.spin + tile.spin * state.drift * 5,
    };
  }

  function onTrack(tile: Tile, i: number): Pose {
    const { row, x, w } = clips[i];
    const step = Math.min(NUDGES - 1, Math.floor(state.nudge));
    const part = state.nudge - step;
    const knock = mix(tile.knocks[step], tile.knocks[step + 1], part);
    return {
      x: x + mix(jumps[step][row], jumps[step + 1][row], part) * width,
      y: rowY(row) + (tile.half ? 1 : -1) * knock * rowHeight * 0.6,
      w: Math.max(2, w - 3),
      h: rowHeight - 8,
      rot: knock * tile.spin * 1.4,
    };
  }

  function pileAt(pile: number) {
    const cell = Math.min(width, 1500) / columns;
    const low = pile >= columns;
    const from = low ? height / 2 + band : top;
    const to = low ? bottom : height / 2 - band;
    const label = 40;
    const h = Math.max(24, Math.min((to - from - label) * 0.78, cell * 0.33));
    return { cell, x: width / 2 + ((pile % columns) - (columns - 1) / 2) * cell, y: (from + to - label) / 2, w: h * 1.7778, h };
  }

  function inPile(tile: Tile): Pose {
    const { x, y, w, h } = pileAt(tile.pile);
    return { x: x + tile.mess.x * w * 0.12, y: y + tile.mess.y * h * 0.1, w: w * 0.92, h: h * 0.92, rot: tile.mess.rot };
  }

  function inCue(i: number): Pose {
    const place = places[i];
    const dx = place.x - PIVOT.x;
    const dy = place.y - PIVOT.y;
    const size = place.size * cue.unit;
    return {
      x: cue.x + (PIVOT.x + dx * Math.cos(LEAN) - dy * Math.sin(LEAN)) * cue.unit,
      y: cue.y + (PIVOT.y + dx * Math.sin(LEAN) + dy * Math.cos(LEAN)) * cue.unit,
      w: size,
      h: size,
      rot: LEAN,
    };
  }

  function poseOf(tile: Tile, i: number): Pose {
    if (tile.cue === 1) return inCue(i);
    let pose = tile.track < 1 ? drifting(tile) : onTrack(tile, i);
    if (tile.track > 0 && tile.track < 1) pose = blend(pose, onTrack(tile, i), tile.track);
    if (tile.file > 0) pose = blend(pose, inPile(tile), tile.file);
    if (tile.cue > 0) {
      const from = pose;
      const to = inCue(i);
      const arc = Math.sin(tile.cue * Math.PI) * tile.spin * 0.6;
      pose = blend(from, to, tile.cue);
      pose.x += (to.y - from.y) * arc;
      pose.y -= (to.x - from.x) * arc;
      pose.rot += arc * 8;
    }
    return pose;
  }

  function drawTile(ctx: CanvasRenderingContext2D, tile: Tile, i: number) {
    const { x, y, w, h, rot } = poseOf(tile, i);
    if (x < -w || x > width + w || y < -w || y > height + w) return;
    // While it drifts a tile also turns over, like a dropped photo.
    const flat = Math.max(tile.track, tile.cue);
    const turn = mix(Math.cos(tile.turn + state.drift * 9 * tile.spin), 1, flat);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(Math.abs(turn) < 0.06 ? 0.06 : turn, 1);
    ctx.globalAlpha = mix(mix(0.35, 1, Math.min(1, tile.depth * 2.5)), 1, flat);
    const source = stills[tile.still];
    if (source) {
      const { crop } = tile;
      const scale = Math.min((SOURCE.w * crop.size) / w, (SOURCE.h * crop.size) / h);
      const sw = w * scale;
      const sh = h * scale;
      const sx = crop.x * SOURCE.w + (SOURCE.w * crop.size - sw) / 2;
      const sy = crop.y * SOURCE.h + (SOURCE.h * crop.size - sh) / 2;
      if (tile.cue < 1) ctx.drawImage(source.plain, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
      if (tile.cue > 0) {
        ctx.globalAlpha *= tile.cue;
        ctx.drawImage(source.tinted, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
      }
    } else {
      ctx.fillStyle = tile.cue > 0.5 ? flare : lane;
      ctx.fillRect(-w / 2, -h / 2, w, h);
    }
    ctx.restore();
  }

  function drawLanes(ctx: CanvasRenderingContext2D) {
    ctx.globalAlpha = state.lanes;
    ctx.fillStyle = lane;
    for (let row = 0; row < rows * 2; row++) ctx.fillRect(0, rowY(row) - rowHeight / 2 + 1, width, rowHeight - 2);
    ctx.globalAlpha = 1;
  }

  /** The playhead, and the one keyframe that all of this is about. It moves three pixels a time. */
  function drawPlayhead(ctx: CanvasRenderingContext2D) {
    const x = width / 2 + state.nudge * 3;
    const inner = height / 2 - band;
    const outer = inner - rows * rowHeight;
    ctx.globalAlpha = state.lanes;
    ctx.fillStyle = ink;
    ctx.fillRect(x - 1.5, outer, 3, rows * rowHeight);
    ctx.fillRect(x - 1.5, height / 2 + band, 3, rows * rowHeight);

    const frames = Math.round(state.nudge);
    const label = `+${frames} ${frames === 1 ? "frame" : "frames"}`;
    ctx.font = `500 13px ${style.fontFamily}`;
    const w = ctx.measureText(label).width + 20;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, outer - 8, w, 26, 13);
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.fillText(label, x, outer + 5.5);

    ctx.translate(x, inner - 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = flare;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-10, -10, 20, 20, 3);
    ctx.fill();
    ctx.stroke();
  }

  function drawNames(ctx: CanvasRenderingContext2D) {
    names.forEach((name, i) => {
      const shown = Math.min(1, Math.max(0, state.names - i)) * state.labels;
      if (!shown) return;
      const { cell, x, y, h } = pileAt(i);
      const size = Math.min(24, (cell * 0.92) / (20 * 0.6));
      const text = `${name}.mp4`;
      const base = y + h * 0.6 + 8 + size * 0.6;
      ctx.globalAlpha = shown;
      ctx.font = `500 ${size}px ${style.fontFamily}`;
      ctx.fillStyle = ink;
      ctx.fillText(text, x, base);
      if (!name.startsWith("fianl")) return;
      // The typo, underlined the way an editor would.
      const from = x - ctx.measureText(text).width / 2;
      const long = ctx.measureText("fianl").width;
      ctx.strokeStyle = flare;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let at = 0; at <= long; at++) ctx.lineTo(from + at, base + size * 0.72 + Math.sin(at * 0.9) * 2);
      ctx.stroke();
    });
  }

  /** Puts the canvas in Cue's own 120 box, leaning the way Cue does. */
  function enterCue(ctx: CanvasRenderingContext2D) {
    ctx.translate(cue.x, cue.y);
    ctx.scale(cue.unit, cue.unit);
  }
  function lean(ctx: CanvasRenderingContext2D) {
    ctx.translate(PIVOT.x, PIVOT.y);
    ctx.rotate(LEAN);
    ctx.translate(-PIVOT.x, -PIVOT.y);
  }
  function drawBody(ctx: CanvasRenderingContext2D) {
    enterCue(ctx);
    lean(ctx);
    ctx.globalAlpha = state.body;
    ctx.fillStyle = flare;
    ctx.strokeStyle = flare;
    ctx.lineWidth = 24;
    ctx.lineJoin = "round";
    ctx.fill(wedge);
    ctx.stroke(wedge);
  }
  function drawFace(ctx: CanvasRenderingContext2D) {
    enterCue(ctx);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    corners.forEach((corner, i) => {
      const away = 4 + (1 - state.brackets) * 34;
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.brackets * 1.5);
      ctx.translate((i === 0 || i === 3 ? -1 : 1) * away, (i < 2 ? -1 : 1) * away);
      ctx.stroke(corner);
      ctx.restore();
    });
    if (!state.eyes) return;
    lean(ctx);
    ctx.fillStyle = paper;
    EYES.forEach((eye) => {
      ctx.beginPath();
      ctx.ellipse(eye + 1, 57, 4.5, 8.5 * 1.1 * state.eyes * state.lids, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function draw() {
    if (!ctx || !width) return;
    const layer = (shown: number, paint: (ctx: CanvasRenderingContext2D) => void) => {
      if (shown <= 0) return;
      ctx.save();
      paint(ctx);
      ctx.restore();
    };
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    layer(state.lanes, drawLanes);
    layer(state.body, drawBody);
    tiles.forEach((tile, i) => drawTile(ctx, tile, i));
    layer(state.lanes, drawPlayhead);
    layer(state.names, drawNames);
    layer(Math.max(state.brackets, state.eyes), drawFace);
  }

  function load() {
    STILLS.forEach((slug, i) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        stills[i] = cutStill(image, flare);
        draw();
      };
      image.src = `/films/${slug}.webp`;
    });
  }

  return { state, tiles, piles: names.length, measure, draw, load };
}
