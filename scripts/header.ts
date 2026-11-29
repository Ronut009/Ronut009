/**
 * Retro RPG battle-screen banner for the profile README, drawn from live data.
 *
 * Rendered as an <img>, so: no external fonts, no scripts, no CSS files.
 * Motion is SMIL + internal CSS keyframes; both run in <img>-embedded SVG.
 *
 * Mapping of game stats to GitHub data:
 *   LV    = public repos        HP    = contributions in the last year
 *   EXP   = commits             PARTY = followers        ★ = stars earned
 */

const F = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const W = 1000;
const H = 540;

const WHITE = "#ffffff";
const DIM = "#8a8a8a";
const YELLOW = "#ffe14d";
const RED = "#ff2d3c";
const GREEN = "#5cf07a";

/* ── pixel letters ─────────────────────────────────────────────────────── */

const ART = [
  "████   ███  █   █ ███ █████",
  "█   █ █   █ ██  █  █    █  ",
  "█   █ █   █ ██  █  █    █  ",
  "████  █   █ █ █ █  █    █  ",
  "█ █   █   █ █  ██  █    █  ",
  "█  █  █   █ █  ██  █    █  ",
  "█   █  ███  █   █ ███   █  ",
];
const COLS = 27;
const ROWS = 7;
const PITCH = 16;
const DOT = 13;
const ART_X = 48;
const ART_Y = 70;

const CELLS: [number, number][] = ART.flatMap((row, r) =>
  [...row].flatMap((ch, c) =>
    ch === "█" ? ([[ART_X + c * PITCH, ART_Y + r * PITCH]] as [number, number][]) : [],
  ),
);

function artPanel(): string {
  const out: string[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      out.push(`<rect x="${ART_X + c * PITCH}" y="${ART_Y + r * PITCH}" width="${DOT}" height="${DOT}" fill="#ffffff" opacity="0.05"/>`);
  return out.join("");
}

function artLayer(dx: number, dy: number, fill: string): string {
  return CELLS.map(([x, y]) => `<rect x="${x + dx}" y="${y + dy}" width="${DOT}" height="${DOT}" fill="${fill}"/>`).join("");
}

/* ── sprites ───────────────────────────────────────────────────────────── */

function sprite(bitmap: string[], s: number, fill: string, ox = 0, oy = 0): string {
  return bitmap
    .flatMap((row, r) =>
      [...row].flatMap((ch, c) =>
        ch === "X" ? [`<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${fill}"/>`] : [],
      ),
    )
    .join("");
}

const HEART = [
  ".XX.XX.",
  "XXXXXXX",
  "XXXXXXX",
  ".XXXXX.",
  "..XXX..",
  "...X...",
];

const BUG = [
  "X.....X",
  ".X...X.",
  "..XXX..",
  ".XXXXX.",
  "XX.X.XX",
  ".XXXXX.",
  "X.....X",
];

const FLOPPY = [
  "XXXXXXX.",
  "X.XXX.XX",
  "X.XXX..X",
  "X......X",
  "X.XXXX.X",
  "X.X..X.X",
  "XXXXXXXX",
];

/* ── text helpers ──────────────────────────────────────────────────────── */

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let clipId = 0;
/** Letter-by-letter reveal, like an RPG text box. */
function typewriter(text: string, x: number, y: number, size: number, cls: string, begin: number, cps = 32): string {
  const id = `tw${clipId++}`;
  const n = text.length;
  const cw = size * 0.62;
  const values = Array.from({ length: n + 1 }, (_, i) => (i * cw).toFixed(1)).join(";");
  const keyTimes = Array.from({ length: n + 1 }, (_, i) => (i / n).toFixed(4)).join(";");
  return `<clipPath id="${id}"><rect x="${x}" y="${y - size}" width="0" height="${size + 6}">
      <animate attributeName="width" values="${values}" keyTimes="${keyTimes}" calcMode="discrete" dur="${(n / cps).toFixed(2)}s" begin="${begin}s" fill="freeze"/>
    </rect></clipPath>
    <text x="${x}" y="${y}" class="mono ${cls}" clip-path="url(#${id})" style="font-size:${size}px">${esc(text)}</text>`;
}

function fadeIn(inner: string, begin: number): string {
  return `<g opacity="0">${inner}<animate attributeName="opacity" from="0" to="1" dur="0.25s" begin="${begin}s" fill="freeze"/></g>`;
}

/** Chunky pixel-game box: hard corners, thick white stroke. */
function box(x: number, y: number, w: number, h: number, stroke = WHITE, sw = 4): string {
  return `<rect x="${x + sw / 2}" y="${y + sw / 2}" width="${w - sw}" height="${h - sw}" fill="#000" stroke="${stroke}" stroke-width="${sw}"/>`;
}

/* ── banner ────────────────────────────────────────────────────────────── */

export function buildHeader(u: any, today: string): string {
  clipId = 0;
  const c = u.contributionsCollection;
  const hp = Number(c.contributionCalendar.totalContributions) || 0;
  const exp = Number(c.totalCommitContributions) || 0;
  const lv = u.repositories.totalCount;
  const stars = (u.repositories.nodes ?? []).reduce((n: number, r: any) => n + (r.stargazerCount || 0), 0);
  const party = u.followers?.totalCount ?? 0;

  /* save file panel */
  const save: [string, string][] = [
    ["NAME", "Ronut009"],
    ["LV", String(lv)],
    ["EXP", exp.toLocaleString("en-US")],
    ["LAST SAVE", today],
  ];
  const saveRows = save
    .map(([k, v], i) => `<text x="${622}" y="${116 + i * 22}" class="mono s13 dim">${k}</text>
    <text x="${940}" y="${116 + i * 22}" class="mono s13 fg" text-anchor="end">${esc(v)}</text>`)
    .join("\n    ");

  /* quest log */
  const quests: [string, string][] = [
    ["RAKTI", "2D platformer · PC + mobile, offline"],
    ["PULSEGRAPH", "500 alert pings → 1 useful message"],
    ["HOUSING MGR", "Flask · Supabase · Razorpay"],
    ["DEMO APP", "6 planted bugs, zero hints"],
  ];
  const questRows = quests
    .map(([name, note], i) => {
      const y = 280 + i * 26;
      return fadeIn(
        `${sprite(HEART, 2, RED, 64, y - 11)}
      <text x="84" y="${y}" class="mono s14 yel b">${name}</text>
      <text x="220" y="${y}" class="mono s13 fg">${esc(note)}</text>`,
        2.9 + i * 0.3,
      );
    })
    .join("\n    ");

  /* arena: heart dodging bugs */
  const AX = 632, AY = 210, AW = 328, AH = 190;
  const bugs = [
    { y: 238, dur: 4.2, dir: 1, delay: 0 },
    { y: 288, dur: 5.6, dir: -1, delay: 1.1 },
    { y: 340, dur: 3.8, dir: 1, delay: 2.0 },
    { y: 368, dur: 6.4, dir: -1, delay: 0.4 },
  ]
    .map(({ y, dur, dir, delay }) => {
      const from = dir > 0 ? AX - 30 : AX + AW + 10;
      const to = dir > 0 ? AX + AW + 10 : AX - 30;
      return `<g>${sprite(BUG, 3, GREEN, 0, y - 10)}
      <animateTransform attributeName="transform" type="translate" values="${from} 0;${to} 0" dur="${dur}s" begin="-${delay}s" repeatCount="indefinite"/></g>`;
    })
    .join("\n      ");
  const glyphs = [
    { t: "{ }", x: 680, dur: 5, delay: 0 },
    { t: "</>", x: 760, dur: 6.5, delay: 2.2 },
    { t: ";", x: 850, dur: 4.4, delay: 1.3 },
    { t: "[ ]", x: 910, dur: 5.8, delay: 3.1 },
  ]
    .map(({ t, x, dur, delay }) => `<text x="${x}" y="0" class="mono s14 dim">${esc(t)}
      <animateTransform attributeName="transform" type="translate" values="0 ${AY - 10};0 ${AY + AH + 20}" dur="${dur}s" begin="-${delay}s" repeatCount="indefinite"/></text>`)
    .join("\n      ");
  const heartPath = "M 0 0 C 40 -50, 110 -30, 90 20 S -10 60, -60 20 S -40 -40, 0 0 Z";

  /* menu buttons + moving cursor */
  const labels = ["CODE", "SHIP", "PLAY", "SAVE"];
  const BW = 212, BG = 24, BX = 40, BY = 466, BH = 50;
  const buttons = labels
    .map((l, i) => {
      const x = BX + i * (BW + BG);
      return `${box(x, BY, BW, BH, WHITE, 3)}
    <text x="${x + BW / 2 + 12}" y="${BY + 33}" class="mono s20 fg b" text-anchor="middle" letter-spacing="4">${l}</text>`;
    })
    .join("\n    ");
  const stepXs = labels.map((_, i) => BX + i * (BW + BG));
  const cursorValues = stepXs.map((x) => `${x} 0`).join(";") + `;${stepXs[0]} 0`;
  const cursorKeys = "0;0.25;0.5;0.75;1";

  /* HP bar */
  const HPX = 360, HPW = 220;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Ronit Jaiswal — retro RPG banner">
  <defs>
    <style>
      .mono { font-family: ${F}; }
      .b { font-weight: 700 }
      .s12 { font-size: 12px } .s13 { font-size: 13px } .s14 { font-size: 14px } .s15 { font-size: 15px } .s20 { font-size: 20px }
      .fg  { fill: ${WHITE} }
      .dim { fill: ${DIM} }
      .yel { fill: ${YELLOW} }
      .red { fill: ${RED} }
      @keyframes blink { 0%,49% { opacity: 1 } 50%,100% { opacity: 0 } }
      .blink { animation: blink 1s steps(1) infinite }
      @keyframes twinkle { 0%,100% { opacity: .25 } 50% { opacity: 1 } }
      .twinkle { animation: twinkle 1.6s ease-in-out infinite }
      @keyframes bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
      .bob { animation: bob 2.4s ease-in-out infinite }
    </style>
    <pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse">
      <rect width="3" height="1" fill="#fff" opacity="0.025"/>
    </pattern>
    <clipPath id="arena"><rect x="${AX + 4}" y="${AY + 4}" width="${AW - 8}" height="${AH - 8}"/></clipPath>
  </defs>

  <rect width="${W}" height="${H}" fill="#000"/>

  <!-- top flavour text -->
  ${typewriter("* Ronut009 draws near!", 48, 44, 15, "fg b", 0.2)}

  <!-- name in pixel letters -->
  ${artPanel()}
  <g class="bob">
    <g>${artLayer(3, 3, "#9b1426")}</g>
    <g>${artLayer(0, 0, WHITE)}</g>
  </g>

  <!-- save file -->
  ${box(600, 60, 360, 138, WHITE, 3)}
  <g class="twinkle">${sprite(FLOPPY, 2, YELLOW, 622, 79)}</g>
  <text x="646" y="92" class="mono s13 yel b" letter-spacing="2">SAVE FILE</text>
  ${saveRows}

  <!-- dialogue box -->
  ${box(40, 210, 572, 190)}
  ${typewriter("* You open your quest log.", 62, 246, 15, "fg b", 1.6)}
  ${questRows}
  ${fadeIn(`<text x="62" y="384" class="mono s13 dim">* (Pushing to main fills you with resolve.)</text>`, 4.2)}
  <text x="586" y="386" class="mono s12 fg blink" text-anchor="end">▼</text>

  <!-- arena -->
  ${box(AX, AY, AW, AH)}
  <g clip-path="url(#arena)">
      ${glyphs}
      ${bugs}
    <g transform="translate(${AX + AW / 2} ${AY + AH / 2 + 6})">
      <g>
        ${sprite(HEART, 3, RED, -10, -9)}
        <animateMotion dur="7s" repeatCount="indefinite" path="${heartPath}"/>
      </g>
    </g>
  </g>

  <!-- stats line -->
  <text x="40" y="446" class="mono s15 fg b">RONUT009</text>
  <text x="150" y="446" class="mono s15 fg b">LV ${lv}</text>
  <text x="${HPX - 34}" y="446" class="mono s13 fg b">HP</text>
  <rect x="${HPX}" y="430" width="${HPW}" height="20" fill="${RED}"/>
  <rect x="${HPX}" y="430" width="${HPW}" height="20" fill="${YELLOW}">
    <animate attributeName="width" values="0;${HPW}" dur="1.4s" begin="0.4s" calcMode="spline" keySplines="0.2 0.8 0.2 1" keyTimes="0;1" fill="freeze"/>
  </rect>
  <text x="${HPX + HPW + 14}" y="446" class="mono s15 fg b">${hp.toLocaleString("en-US")} / ${hp.toLocaleString("en-US")}</text>
  <text x="960" y="446" class="mono s13 dim" text-anchor="end">PARTY <tspan class="fg b">${party}</tspan>  ·  ★ <tspan class="yel b">${stars}</tspan></text>

  <!-- menu -->
  ${buttons}
  <g>
    <rect x="1.5" y="${BY + 1.5}" width="${BW - 3}" height="${BH - 3}" fill="none" stroke="${YELLOW}" stroke-width="3"/>
    ${sprite(HEART, 3, RED, 22, BY + 16)}
    <animateTransform attributeName="transform" type="translate" values="${cursorValues}" keyTimes="${cursorKeys}" calcMode="discrete" dur="6s" begin="0s" repeatCount="indefinite"/>
  </g>

  <rect width="${W}" height="${H}" fill="url(#scan)"/>
</svg>
`;
}
