import { readFile, writeFile } from "node:fs/promises";
import { openSync } from "fontkit";
import sharp from "sharp";

const latin = openSync("node_modules/@fontsource/cairo/files/cairo-latin-700-normal.woff");
const arabic = openSync("node_modules/@fontsource/cairo/files/cairo-arabic-700-normal.woff");

function fontFor(text) {
  return /[\u0600-\u06FF]/.test(text) ? arabic : latin;
}

function textToPaths(text, fontSize, fill) {
  const font = fontFor(text);
  const run = font.layout(text);
  const scale = fontSize / font.unitsPerEm;
  let cursor = 0;
  const parts = [];

  for (let index = 0; index < run.glyphs.length; index += 1) {
    const glyph = run.glyphs[index];
    const position = run.positions[index];
    const x = (cursor + position.xOffset) * scale;
    const y = position.yOffset * scale;
    const data = glyph.path.toSVG();
    if (data) {
      parts.push(
        `<path d="${data}" fill="${fill}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})"/>`,
      );
    }
    cursor += position.xAdvance;
  }

  return { markup: parts.join(""), width: cursor * scale };
}

function placedText(text, x, baseline, fontSize, fill, anchor = "start") {
  const { markup, width } = textToPaths(text, fontSize, fill);
  const shift = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
  return `<g transform="translate(${shift.toFixed(2)} ${baseline})">${markup}</g>`;
}

function placeRow(parts, x, baseline, fontSize, fill) {
  const rendered = parts.map((part) =>
    part === "|"
      ? { markup: `<circle cx="4" cy="-8" r="3" fill="${fill}"/>`, width: 14 }
      : textToPaths(part, fontSize, fill),
  );
  let cursor = x;
  return rendered
    .map((part) => {
      const chunk = `<g transform="translate(${cursor.toFixed(2)} ${baseline})">${part.markup}</g>`;
      cursor += part.width + 12;
      return chunk;
    })
    .join("");
}

const mark = await readFile("src/assets/logo/logo-mark.svg", "utf8");
await writeFile("public/favicon.svg", mark);

async function pngFromSvg(svg, size, file) {
  const sized = svg.replace("<svg ", `<svg width="${size}" height="${size}" `);
  await sharp(Buffer.from(sized)).png().toFile(file);
}

await pngFromSvg(mark, 32, "public/favicon-32.png");
await pngFromSvg(mark, 180, "public/apple-touch-icon.png");
await pngFromSvg(mark, 192, "public/icon-192.png");
await pngFromSvg(mark, 512, "public/icon-512.png");

const arabicWord = textToPaths("نوره الرشيدي", 32, "#0E2A4A");
const arabicSub = textToPaths("خدمات المنازل", 14, "#5A6B7D");
const arLogo = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 72" fill="none" role="img" aria-label="نوره الرشيدي">
  <g transform="translate(${(372 - arabicWord.width).toFixed(2)} 44)">${arabicWord.markup}</g>
  <g transform="translate(${(372 - arabicSub.width).toFixed(2)} 64)">${arabicSub.markup}</g>
  <g transform="translate(394 4)">
    ${mark.replace(/<svg[^>]*>/, "").replace("</svg>", "")}
  </g>
</svg>
`;
await writeFile("src/assets/logo/logo-full-ar-paths.svg", arLogo);

const grid = Array.from({ length: 26 }, (_, row) =>
  Array.from({ length: 50 }, (_, col) => `<path d="M${col * 24} ${row * 24} h24 M${col * 24} ${row * 24} v24" />`).join(""),
).join("");

const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F4F8FC"/>
  <g fill="none" stroke="#D5E3F2" stroke-width="1" opacity="0.95">${grid}</g>
  <radialGradient id="fade" cx="50%" cy="45%" r="70%">
    <stop offset="0%" stop-color="#F4F8FC" stop-opacity="0"/>
    <stop offset="100%" stop-color="#F4F8FC"/>
  </radialGradient>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <ellipse cx="280" cy="250" rx="220" ry="140" fill="#0B63CE" opacity="0.12"/>
  <g transform="translate(88 175) scale(4)">
    ${mark.replace(/<svg[^>]*>/, "").replace("</svg>", "")}
  </g>
  ${placedText("NORA RASHEEDI", 400, 250, 64, "#0E2A4A")}
  ${placedText("نوره الرشيدي", 400, 330, 54, "#0B63CE")}
  ${placedText("Plumbing  |  Electrical  |  Tile & Paint", 400, 400, 22, "#5A6B7D")}
  ${placeRow(["صيانة مباني", "|", "بلاط ودهان", "|", "كهرباء", "|", "سباكة"], 400, 448, 24, "#0B63CE")}
  ${placedText("+966 58 266 5912", 400, 520, 28, "#0E2A4A")}
  ${placedText("CR 7033987160", 400, 564, 20, "#5A6B7D")}
</svg>`;

await sharp(Buffer.from(og)).png().toFile("public/og-image.png");
console.log("Icons and OG image written");
