import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import translations from "../src/config/translations.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const asset = (name) => resolve(root, "src/assets", name);
const fontFile = (name) => resolve(root, "scripts/fonts", name);

// 16:9 landscape, mismo estilo que el press kit
const W = 960;
const H = 540;
const M = 48;
const BG = "#161210";
const PANEL = "#241c18";
const FG = "#e6d9c8";
const MUTED = "#a89a88";
const LINE = "#4a3c34";
const ACCENT = "#e0552b";

const DISPLAY = "Display";
const BODY = "Body";
const BODY_BOLD = "BodyBold";
const MONO = "Mono";

const contacts = [
  ["Web", "somosruido.netlify.app", "https://somosruido.netlify.app/"],
  ["Email", "somosruidostoner@gmail.com", "mailto:somosruidostoner@gmail.com"],
  ["Facebook", "/ruidostoner", "https://www.facebook.com/ruidostoner"],
  ["Instagram", "/ruidostoner", "https://www.instagram.com/ruidostoner/"],
  ["YouTube", "@RuidoStoner", "https://www.youtube.com/@RuidoStoner"],
  [
    "Spotify",
    "R U I D O",
    "https://open.spotify.com/intl-es/artist/5JtPSYR8LqBD2iHtn045tM?si=Hdt4LHlNT2WkZj7YflqwAQ",
  ],
];

const content = {
  es: {
    cover: ["Rider", "técnico"],
    footerName: "RIDER TÉCNICO",
    lineup: {
      kicker: "01 — Formación",
      title: "Formación",
      members: [
        ["Germán Trigueiro Soler", "Voz"],
        ["Ariel Karlen", "Guitarra"],
        ["Luis Sanguinet", "Bajo"],
        ["Gino Bailone", "Batería"],
      ],
    },
    requirements: {
      title: "Requerimientos",
      items: [
        "Consola mínima: 16 canales",
        "4 mezclas independientes de monitores de piso",
        "Sistema de PA profesional acorde al espacio",
        "Tiempo mínimo de armado: 15 minutos",
        "Tiempo mínimo de prueba de sonido: 30 minutos",
        "Reverb tipo plate o hall para voz principal",
      ],
    },
    monitors: {
      title: "Monitoreo (4 mezclas de piso)",
      rows: [
        ["Voz", "Mucha voz. Algo de guitarra. Algo de bajo. Bombo leve."],
        ["Guitarra", "Voz. Guitarra propia. Algo de bajo."],
        ["Bajo", "Bajo propio. Voz. Bombo."],
        ["Batería", "Bombo. Bajo. Voz. Guitarra."],
      ],
    },
    stage: {
      kicker: "03 — Plano de escenario",
      title: "Plano de escenario",
      audience: "Público",
      amps: ["Orange TH30 / Orange 2x12", "Marshall MB450H"],
      people: [
        ["Ariel Karlen", "Guitarra"],
        ["Germán Trigueiro Soler", "Voz"],
        ["Luis Sanguinet", "Bajo"],
      ],
      drummer: ["Gino Bailone", "Batería"],
    },
    backline: {
      kicker: "04 — Backline",
      title: "Backline",
      groups: [
        [
          "Guitarra",
          [
            "Cabezal valvular (preferentemente Orange)",
            "Caja 4x12 o 2x12 en buen estado",
            "Microfoneo obligatorio (sin salida directa)",
          ],
        ],
        [
          "Bajo",
          [
            "Cabezal para bajo",
            "Caja 4x10, 1x15 o equivalente",
            "Microfoneo obligatorio (sin salida directa)",
          ],
        ],
        [
          "Batería (configuración estándar rock)",
          [
            "Bombo, redoblante, 2 toms, tom de piso",
            "Hi-Hat, Ride, 2 Crash",
            "Atrilería completa en buen estado",
          ],
        ],
      ],
      table: {
        head: ["Canal", "Fuente", "Mic sugerido"],
        rows: [
          ["1", "Bombo", "Beta 52 / D112"],
          ["2", "Redoblante", "SM57"],
          ["3", "Tom 1", "e604 / similar"],
          ["4", "Tom 2", "e604 / similar"],
          ["5", "Tom piso", "e604 / similar"],
          ["6", "Hi-Hat", "Condenser"],
          ["7", "Overhead L", "Condenser"],
          ["8", "Overhead R", "Condenser"],
          ["9", "Bajo (amp)", "SM57 / Beta 52"],
          ["10", "Guitarra", "SM57"],
          ["11", "Voz principal", "SM58"],
          ["12–16", "Spare", "—"],
        ],
      },
    },
  },
  en: {
    cover: ["Technical", "rider"],
    footerName: "TECHNICAL RIDER",
    lineup: {
      kicker: "01 — Lineup",
      title: "Lineup",
      members: [
        ["Germán Trigueiro Soler", "Vocals"],
        ["Ariel Karlen", "Guitar"],
        ["Luis Sanguinet", "Bass"],
        ["Gino Bailone", "Drums"],
      ],
    },
    requirements: {
      title: "Requirements",
      items: [
        "Minimum console: 16 channels",
        "4 independent floor monitor mixes",
        "Professional PA system suited to the venue",
        "Minimum setup time: 15 minutes",
        "Minimum soundcheck time: 30 minutes",
        "Plate or hall reverb for lead vocals",
      ],
    },
    monitors: {
      title: "Monitoring (4 floor mixes)",
      rows: [
        ["Vocals", "Lots of vocals. Some guitar. Some bass. Light kick."],
        ["Guitar", "Vocals. Own guitar. Some bass."],
        ["Bass", "Own bass. Vocals. Kick."],
        ["Drums", "Kick. Bass. Vocals. Guitar."],
      ],
    },
    stage: {
      kicker: "03 — Stage plot",
      title: "Stage plot",
      audience: "Audience",
      amps: ["Orange TH30 / Orange 2x12", "Marshall MB450H"],
      people: [
        ["Ariel Karlen", "Guitar"],
        ["Germán Trigueiro Soler", "Vocals"],
        ["Luis Sanguinet", "Bass"],
      ],
      drummer: ["Gino Bailone", "Drums"],
    },
    backline: {
      kicker: "04 — Backline",
      title: "Backline",
      groups: [
        [
          "Guitar",
          [
            "Tube head (Orange preferred)",
            "4x12 or 2x12 cabinet in good condition",
            "Mic'd cabinet required (no direct out)",
          ],
        ],
        [
          "Bass",
          [
            "Bass head",
            "4x10, 1x15 or equivalent cabinet",
            "Mic'd cabinet required (no direct out)",
          ],
        ],
        [
          "Drums (standard rock setup)",
          [
            "Kick, snare, 2 toms, floor tom",
            "Hi-Hat, Ride, 2 Crash",
            "Full hardware in good condition",
          ],
        ],
      ],
      table: {
        head: ["Channel", "Source", "Suggested mic"],
        rows: [
          ["1", "Kick", "Beta 52 / D112"],
          ["2", "Snare", "SM57"],
          ["3", "Tom 1", "e604 / similar"],
          ["4", "Tom 2", "e604 / similar"],
          ["5", "Floor tom", "e604 / similar"],
          ["6", "Hi-Hat", "Condenser"],
          ["7", "Overhead L", "Condenser"],
          ["8", "Overhead R", "Condenser"],
          ["9", "Bass (amp)", "SM57 / Beta 52"],
          ["10", "Guitar", "SM57"],
          ["11", "Lead vocal", "SM58"],
          ["12–16", "Spare", "—"],
        ],
      },
    },
  },
};

function build(lang) {
  const c = content[lang];
  const t = translations[lang];
  const output = resolve(root, `public/ruido-rider-${lang}.pdf`);
  const doc = new PDFDocument({
    size: [W, H],
    margin: 0,
    info: { Title: `R U I D O - ${c.footerName}` },
  });
  if (lang === "en") {
    const text = doc.text.bind(doc);
    const plain = (s) =>
      typeof s === "string" ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
    doc.text = (s, ...args) => text(plain(s), ...args);
  }
  doc.registerFont(DISPLAY, fontFile("Unbounded-Black.ttf"));
  doc.registerFont(BODY, fontFile("WorkSans-Light.ttf"));
  doc.registerFont(BODY_BOLD, fontFile("WorkSans-SemiBold.ttf"));
  doc.registerFont(MONO, fontFile("JetBrainsMono-Medium.ttf"));

  mkdirSync(dirname(output), { recursive: true });
  doc.pipe(createWriteStream(output));

  const background = () => doc.rect(0, 0, W, H).fill(BG);
  const rule = (x1, y, x2) =>
    doc.moveTo(x1, y).lineTo(x2, y).lineWidth(0.5).strokeColor(LINE).stroke();

  const kicker = (text, x, y, width) =>
    doc.font(MONO).fontSize(8.5).fillColor(ACCENT).text(text.toUpperCase(), x, y, {
      characterSpacing: 2,
      width,
    });

  const title = (text, x, y, width, size = 24) =>
    doc.font(DISPLAY).fontSize(size).fillColor(FG).text(text.toUpperCase(), x, y, {
      width,
      lineGap: -2,
    });

  const heading = (text, x, y, width) =>
    doc
      .font(DISPLAY)
      .fontSize(12)
      .fillColor(FG)
      .text(text.toUpperCase(), x, y, { width, lineGap: -2 });

  const bullet = (text, x, y, width) => {
    doc.rect(x, y + 4, 3, 3).fill(ACCENT);
    doc
      .font(BODY)
      .fontSize(10)
      .fillColor(FG)
      .text(text, x + 12, y, { width: width - 12 });
  };

  const center = (text, cx, y, w = 160) =>
    doc.text(text, cx - w / 2, y, { width: w, align: "center", lineBreak: false });

  const footer = (n, total) => {
    doc.rect(M, H - 38, 40, 1.5).fill(ACCENT);
    doc
      .font(MONO)
      .fontSize(7.5)
      .fillColor(MUTED)
      .text(`R U I D O - ${c.footerName}`, M, H - 28, { characterSpacing: 1.5 });
    doc.text(`${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, M, H - 28, {
      width: W - 2 * M,
      align: "right",
    });
  };
  const TOTAL = 4;

  // 1. Cover
  doc.image(asset("ruido-hero.jpg"), 0, 0, { cover: [W, H], align: "center", valign: "center" });
  const shade = doc.linearGradient(0, 0, 0, H);
  shade.stop(0, BG, 0.35).stop(0.4, BG, 0.2).stop(1, BG, 0.95);
  doc.rect(0, 0, W, H).fill(shade);
  doc.image(asset("logoFinal.png"), M, M, { fit: [170, 70] });
  kicker(t.hero.kicker, M, H - 250, W - 2 * M);
  doc
    .font(DISPLAY)
    .fontSize(54)
    .fillColor(FG)
    .text(c.cover[0].toUpperCase(), M, H - 228, { lineGap: -6, width: W - 2 * M });
  doc.fillColor(ACCENT).text(c.cover[1].toUpperCase(), { lineGap: -6 });
  doc.font(MONO).fontSize(7.5).fillColor(MUTED);
  doc.text(t.hero.volume.toUpperCase(), M, H - 36, { characterSpacing: 1.5 });
  doc.text(c.footerName, M, H - 36, { width: W - 2 * M, align: "right", characterSpacing: 1.5 });

  // 2. Lineup, requirements, monitoring
  doc.addPage();
  background();
  kicker(c.lineup.kicker, M, 36, 400);
  title(c.lineup.title, M, 52, 420);
  let y = 104;
  for (const [name, role] of c.lineup.members) {
    rule(M, y, M + 400);
    doc
      .font(BODY_BOLD)
      .fontSize(12)
      .fillColor(FG)
      .text(name, M, y + 8, { lineBreak: false });
    doc
      .font(MONO)
      .fontSize(8.5)
      .fillColor(ACCENT)
      .text(role.toUpperCase(), M, y + 10, {
        width: 400,
        align: "right",
        characterSpacing: 1.5,
        lineBreak: false,
      });
    y += 32;
  }
  rule(M, y, M + 400);
  heading(c.requirements.title, M, y + 28, 400);
  y += 62;
  for (const item of c.requirements.items) {
    bullet(item, M, y, 400);
    y += 22;
  }

  const rx = 520;
  const rw = W - rx - M;
  kicker(`02 — ${c.monitors.title.split(" (")[0]}`, rx, 36, rw);
  title(c.monitors.title.split(" (")[0], rx, 52, rw);
  doc
    .font(MONO)
    .fontSize(8.5)
    .fillColor(MUTED)
    .text(`(${c.monitors.title.split(" (")[1]}`, rx, doc.y + 6, {
      characterSpacing: 1,
    });
  let my = 130;
  c.monitors.rows.forEach(([who, mix], i) => {
    doc.rect(rx, my, rw, 70).fill(PANEL);
    doc.rect(rx, my, 3, 70).fill(ACCENT);
    doc
      .font(MONO)
      .fontSize(8.5)
      .fillColor(ACCENT)
      .text(`MON.${i + 1} · ${who.toUpperCase()}`, rx + 18, my + 14, {
        characterSpacing: 1.5,
        lineBreak: false,
      });
    doc
      .font(BODY)
      .fontSize(11)
      .fillColor(FG)
      .text(mix, rx + 18, my + 34, { width: rw - 36, lineGap: 2 });
    my += 82;
  });
  footer(2, TOTAL);

  // 3. Stage plot
  doc.addPage();
  background();
  kicker(c.stage.kicker, M, 36, 400);
  title(c.stage.title, M, 52, 600);

  const sx = 120;
  const sy = 100;
  const sw = 720;
  const sh = 340;
  doc.rect(sx, sy, sw, sh).lineWidth(1).fillAndStroke("#1d1714", LINE);

  // Drums
  const dx = 380;
  const dy = sy + 18;
  doc.rect(dx, dy, 200, 112).lineWidth(0.8).fillAndStroke("#2e241f", LINE);
  doc.lineWidth(1).strokeColor(ACCENT);
  [
    [480, dy + 66, 22],
    [448, dy + 34, 12],
    [482, dy + 28, 11],
    [545, dy + 64, 15],
    [418, dy + 70, 11],
    [408, dy + 36, 9],
    [552, dy + 26, 13],
  ].forEach(([cx, cy, r]) => doc.circle(cx, cy, r).stroke());
  doc.font(BODY_BOLD).fontSize(9).fillColor(FG);
  center(c.stage.drummer[0].toUpperCase(), 480, dy + 120, 200);
  doc.font(MONO).fontSize(7).fillColor(MUTED);
  center(c.stage.drummer[1].toUpperCase(), 480, dy + 133, 200);

  // MON.4
  doc
    .polygon([600, dy + 12], [652, dy + 0], [652, dy + 50], [600, dy + 56])
    .lineWidth(0.8)
    .fillAndStroke("#4a4038", LINE);
  doc.font(MONO).fontSize(7).fillColor(FG);
  center("MON.4", 628, dy + 24, 50);

  // Amps
  const ampY = dy + 30;
  doc.rect(150, ampY, 120, 48).lineWidth(0.8).fillAndStroke("#3a2e27", LINE);
  doc.rect(690, ampY, 120, 48).lineWidth(0.8).fillAndStroke("#3a2e27", LINE);
  doc.font(MONO).fontSize(7).fillColor(MUTED);
  center(c.stage.amps[0].toUpperCase(), 210, ampY - 14, 160);
  center(c.stage.amps[1].toUpperCase(), 750, ampY - 14, 160);

  // Front line
  const fy = 290;
  [250, 480, 710].forEach((px, i) => {
    const [name, role] = c.stage.people[i];
    doc.font(BODY_BOLD).fontSize(9).fillColor(FG);
    center(name.toUpperCase(), px, fy - 34, 200);
    doc.font(MONO).fontSize(7).fillColor(MUTED);
    center(role.toUpperCase(), px, fy - 21, 200);
    doc.circle(px, fy + 2, 9).fill(ACCENT);
  });
  doc.lineWidth(0.8);
  // MON.1 / MON.3 trapezoids, MON.2 pair
  const trap = (cx, cy, label) => {
    doc
      .polygon([cx - 32, cy], [cx + 32, cy], [cx + 24, cy + 30], [cx - 24, cy + 30])
      .fillAndStroke("#4a4038", LINE);
    doc.font(MONO).fontSize(7).fillColor(FG);
    center(label, cx, cy + 11, 64);
  };
  trap(250, 330, "MON.1");
  trap(436, 336, "MON.2");
  trap(524, 336, "MON.2");
  trap(710, 330, "MON.3");

  // Audience
  doc
    .moveTo(sx, sy + sh + 14)
    .lineTo(sx + sw, sy + sh + 14)
    .dash(4, { space: 4 })
    .lineWidth(0.8)
    .strokeColor(ACCENT)
    .stroke()
    .undash();
  doc.font(MONO).fontSize(8).fillColor(MUTED);
  doc.text(c.stage.audience.toUpperCase(), sx, sy + sh + 24, {
    width: sw,
    align: "center",
    characterSpacing: 3,
  });
  footer(3, TOTAL);

  // 4. Backline, input list, contact
  doc.addPage();
  background();
  kicker(c.backline.kicker, M, 36, 300);
  title(c.backline.title, M, 52, 300);
  let by = 100;
  for (const [group, items] of c.backline.groups) {
    doc.font(BODY_BOLD).fontSize(11).fillColor(ACCENT).text(group, M, by, { width: 320 });
    by = doc.y + 6;
    for (const item of items) {
      bullet(item, M, by, 320);
      by = doc.y + 4;
    }
    by += 10;
  }

  const tx = 420;
  const colX = [tx, tx + 80, tx + 280];
  const rowH = 22;
  let ty = 100;
  doc.font(MONO).fontSize(8).fillColor(ACCENT);
  c.backline.table.head.forEach((h, i) =>
    doc.text(h.toUpperCase(), colX[i], ty, { characterSpacing: 1.5, lineBreak: false }),
  );
  ty += 18;
  for (const row of c.backline.table.rows) {
    rule(tx, ty, W - M);
    doc
      .font(MONO)
      .fontSize(8.5)
      .fillColor(MUTED)
      .text(row[0], colX[0], ty + 6, { lineBreak: false });
    doc
      .font(BODY_BOLD)
      .fontSize(10)
      .fillColor(FG)
      .text(row[1], colX[1], ty + 5, { lineBreak: false });
    doc
      .font(BODY)
      .fontSize(10)
      .fillColor(FG)
      .text(row[2], colX[2], ty + 5, { lineBreak: false });
    ty += rowH;
  }
  rule(tx, ty, W - M);

  // Contact strip
  const cy = 428;
  rule(M, cy - 14, W - M);
  const cw = (W - 2 * M) / contacts.length;
  contacts.forEach(([label, text, url], i) => {
    const x = M + i * cw;
    doc
      .font(MONO)
      .fontSize(7.5)
      .fillColor(ACCENT)
      .text(label.toUpperCase(), x, cy, { characterSpacing: 1.5, lineBreak: false });
    doc
      .font(BODY_BOLD)
      .fontSize(9)
      .fillColor(FG)
      .text(text, x, cy + 14, { link: url, underline: true, lineBreak: false });
  });
  footer(4, TOTAL);

  doc.end();
  console.log(`Rider generado: ${output}`);
}

for (const lang of ["es", "en"]) build(lang);
