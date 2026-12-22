/**
 * Neural / mesh visuals for the AI-era positioning.
 *
 * Inline SVG keeps them flat (build.mjs rejects CSS depth), weightless over the
 * network and free of layout shift. Two rules hold throughout:
 *   - every label is text-anchored "middle" and pushed radially clear of its
 *     node, so the same geometry survives the RTL/LTR flip without collisions;
 *   - a label only gets a ground-coloured halo when it sits on a light fill.
 */

import { esc } from '../lib/html.mjs';

const INK = '#16202e';
const ACCENT = '#1f3c78';
const MID = '#40639f';
const SOFT = '#b9c6dd';
const PALER = '#dbe2ee';
const HOT = '#b4491f';
const GROUND = '#ffffff';
const FONT = 'Vazirmatn, system-ui, sans-serif';

function r2(n) {
  return Math.round(n * 10) / 10;
}

function circle(x, y, r, fill, cls) {
  return `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${fill}"${cls ? ` class="${cls}"` : ''}/>`;
}

/** Text with a punched hole behind it so edges never read through the glyphs. */
function label(x, y, text, { size = 16, fill = INK, weight = 600, halo = GROUND } = {}) {
  const paint = halo ? ` stroke="${halo}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${r2(x)}" y="${r2(y)}" text-anchor="middle" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}"${paint}>${esc(text)}</text>`;
}

function edge(x1, y1, x2, y2, bow) {
  return `M${r2(x1)} ${r2(y1)} Q${r2((x1 + x2) / 2)} ${r2((y1 + y2) / 2 + bow)} ${r2(x2)} ${r2(y2)}`;
}

/** Connect each node of layer A to its k nearest nodes of layer B. */
function link(a, b, k, bow) {
  const out = [];
  for (const from of a) {
    const near = [...b].sort((p, q) => Math.abs(p.y - from.y) - Math.abs(q.y - from.y)).slice(0, k);
    for (const to of near) out.push(edge(from.x, from.y, to.x, to.y, bow));
  }
  return out;
}

function column(x, count, top, bottom) {
  const step = count > 1 ? (bottom - top) / (count - 1) : 0;
  return Array.from({ length: count }, (_, i) => ({ x, y: r2(top + i * step) }));
}

/** Point on an ellipse, plus its outward unit vector. */
function orbit(cx, cy, rx, ry, angle) {
  const a = angle * (Math.PI / 180);
  return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), ux: Math.cos(a), uy: Math.sin(a) };
}

/* ------------------------------------------------------------------ mesh --- */

/**
 * Hero graph: signal sources on one side, three hidden layers of decisions in
 * the middle, outbound actions on the other. Pulses travel a hand-picked subset
 * of edges so the eye reads flow instead of noise.
 */
export function neuralMesh(locale, { sources, out, aria }) {
  const rtl = locale === 'fa';
  // A deliberately small canvas: the graph renders in a ~560px column, so every
  // unit here is scaled down and the geometry has to start out chunky.
  const W = 660;
  const H = 470;
  const mx = (x) => (rtl ? W - x : x);

  const design = {
    in: column(96, 5, 104, 390),
    l1: column(214, 4, 140, 354),
    l2: column(330, 5, 104, 390),
    l3: column(446, 4, 140, 354),
    out: column(562, 3, 170, 324),
  };
  const L = Object.fromEntries(Object.entries(design).map(([k, c]) => [k, c.map((p) => ({ x: mx(p.x), y: p.y }))]));

  const edges = [
    ...link(L.in, L.l1, 2, 0),
    ...link(L.l1, L.l2, 3, 14),
    ...link(L.l2, L.l3, 3, -14),
    ...link(L.l3, L.out, 2, 0),
  ];

  const pulses = [2, 9, 16, 23, 31, 40, 47, 55, 62, 70]
    .filter((i) => edges[i])
    .map((i) => `<path class="ix-pulse" style="--d:${(i % 6) * 0.55}s" d="${edges[i]}"/>`)
    .join('\n  ');

  const hidden = [...L.l1, ...L.l3].map((p) => circle(p.x, p.y, 5, PALER)).join('\n  ');
  const cores = L.l2.map((p, i) => circle(p.x, p.y, 8.5, SOFT, `ix-ignite ix-ignite-${i % 5}`)).join('\n  ');
  const coresIn = L.l2.map((p) => circle(p.x, p.y, 3.2, GROUND)).join('\n  ');
  const ins = L.in.map((p) => circle(p.x, p.y, 7, MID)).join('\n  ');
  const insIn = L.in.map((p) => circle(p.x, p.y, 2.8, GROUND)).join('\n  ');
  const outs = L.out.map((p) => circle(p.x, p.y, 8, HOT)).join('\n  ');
  const outsIn = L.out.map((p) => circle(p.x, p.y, 2.8, GROUND)).join('\n  ');

  const inLabels = L.in.map((p, i) => label(p.x, p.y - 18, sources[i], { size: 14 })).join('\n  ');
  const outLabels = L.out.map((p, i) => label(p.x, p.y - 20, out[i], { size: 14, fill: HOT })).join('\n  ');

  const rails = [86, 122]
    .map((r) => `<circle cx="${r2(mx(330))}" cy="247" r="${r}" fill="none" stroke="${PALER}" stroke-width="1" stroke-dasharray="3 9"/>`)
    .join('\n  ');

  return `<svg class="ix-mesh-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="ixdots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.7" fill="#e7ecf4"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#ixdots)"/>
  ${rails}
  <g fill="none" stroke="${SOFT}" stroke-width="1.6">
  ${edges.map((d) => `<path d="${d}"/>`).join('\n  ')}
  </g>
  <g fill="none" stroke="${ACCENT}" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="18 460">
  ${pulses}
  </g>
  ${hidden}
  ${cores}
  ${coresIn}
  <g>${ins}</g>
  <g>${insIn}</g>
  <g>${outs}</g>
  <g>${outsIn}</g>
  <g class="ix-mesh-text">
  ${inLabels}
  ${outLabels}
  ${label(L.in[2].x, 50, rtl ? 'ورودی' : 'Inbound', { size: 13, fill: MID, weight: 700 })}
  ${label(L.out[1].x, 440, rtl ? 'اقدام' : 'Action', { size: 13, fill: HOT, weight: 700 })}
  </g>
</svg>`;
}

/* ------------------------------------------------------------------ loop --- */

/**
 * The operating loop. The dashed ring rotates so the diagram is never static and
 * the closing stage holds the action colour, because every cycle should end in
 * revenue. Stage names live in the list beside it, so the ring only carries the
 * one-word glyph plus its index — which is what keeps the geometry clean.
 */
export function signalLoop(locale, { center, stages }) {
  const rtl = locale === 'fa';
  const W = 620;
  const H = 480;
  const cx = W / 2;
  const cy = H / 2;
  const R = 166;

  // RTL readers trace the cycle counter-clockwise, so the sweep direction flips
  // with the locale instead of the whole diagram being mirrored.
  const sweep = rtl ? -1 : 1;
  const points = stages.map((_, i) => orbit(cx, cy, R, R, -90 + sweep * i * (360 / stages.length)));

  const nodes = points
    .map(({ x, y }, i) => {
      const last = i === stages.length - 1;
      return [
        circle(x, y, 31, last ? HOT : GROUND, 'ix-loopnode'),
        label(x, y + 6, stages[i].short, { size: 16, fill: last ? '#ffffff' : ACCENT, weight: 700, halo: false }),
      ].join('');
    })
    .join('\n  ');

  const marks = points
    .map(({ x, y, ux, uy }, i) => {
      const last = i === stages.length - 1;
      return label(x + ux * 52, y + uy * 52 + 5, String(i + 1).padStart(2, '0'), {
        size: 13,
        fill: last ? HOT : MID,
        weight: 700,
        halo: false,
      });
    })
    .join('\n  ');

  return `<svg class="ix-loop-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(stages.map((s) => s.label).join(rtl ? ' ← ' : ' → '))}" xmlns="http://www.w3.org/2000/svg">
  <g class="ix-ring-spin${rtl ? ' is-rtl' : ''}" style="transform-origin:${cx}px ${cy}px">
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="10 16"/>
  </g>
  <circle cx="${cx}" cy="${cy}" r="108" fill="none" stroke="#2a3b57" stroke-width="1"/>
  ${circle(cx, cy, 66, ACCENT, 'ix-core')}
  ${label(cx, cy - 5, center.title, { size: 17, fill: '#ffffff', weight: 700, halo: false })}
  ${label(cx, cy + 16, center.sub, { size: 12, fill: '#b9cbe8', weight: 500, halo: false })}
  ${nodes}
  ${marks}
</svg>`;
}

/* ------------------------------------------------------------------ mesh --- */

/**
 * The business mesh: the customer record at the hub and the systems already in
 * the building wired to it, on a ring so no single node reads as the owner of
 * the data.
 */
export function businessMesh(locale, { hub, systems }) {
  const W = 700;
  const H = 420;
  const cx = W / 2;
  const cy = H / 2;
  const rx = 228;
  const ry = 134;

  const points = systems.map((_, i) => orbit(cx, cy, rx, ry, 180 + i * (360 / systems.length)));

  const rim = points
    .map((p, i) => {
      const q = points[(i + 1) % points.length];
      return `<path d="M${r2(p.x)} ${r2(p.y)} L${r2(q.x)} ${r2(q.y)}" fill="none" stroke="${PALER}" stroke-width="1.2"/>`;
    })
    .join('\n  ');

  const spokes = points
    .map((p, i) => `<path class="ix-spoke" style="--d:${i * 0.34}s" d="M${cx} ${cy} L${r2(p.x)} ${r2(p.y)}" fill="none" stroke="${SOFT}" stroke-width="1.4" stroke-dasharray="7 11"/>`)
    .join('\n  ');

  const leaves = points
    .map((p, i) =>
      [
        circle(p.x, p.y, 11, MID),
        circle(p.x, p.y, 4, GROUND),
        label(p.x + p.ux * 46, p.y + p.uy * 46 + 5, systems[i], { size: 15, weight: 600 }),
      ].join('')
    )
    .join('\n  ');

  const hubMark = [
    `<circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${SOFT}" stroke-width="1.5" class="ix-halo"/>`,
    circle(cx, cy, 46, ACCENT),
    label(cx, cy + 6, hub, { size: 17, fill: '#ffffff', weight: 700, halo: false }),
  ].join('');

  return `<svg class="ix-business-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${hub}: ${systems.join('، ')}`)}" xmlns="http://www.w3.org/2000/svg">
  ${rim}
  ${spokes}
  ${leaves}
  ${hubMark}
</svg>`;
}
