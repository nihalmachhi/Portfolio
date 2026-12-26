import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const dataFile = join(root, "lib", "manga.ts");
const publicDir = join(root, "public", "manga");
const rawDir = join(publicDir, "raw");
await mkdir(publicDir, { recursive: true });
const sourceText = await readFile(dataFile, "utf8");
const books = [...sourceText.matchAll(/\{\s*slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*author:\s*"([^"]+)",\s*genre:\s*"([^"]+)",\s*isbn:\s*"([^"]+)"\s*\}/g)].map(m => ({ slug:m[1], title:m[2], author:m[3], genre:m[4], isbn:m[5] }));
if (!books.length) throw new Error("No manga entries found in lib/manga.ts");
const sources = ["# Manga cover sources", "", "All files are normalized local WebP images. Raw local photos take precedence over Open Library.", ""];
const colors = {};
const paths = {};

function placeholder(title) {
  const safe = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900"><rect width="600" height="900" fill="#e9e9e7"/><text x="300" y="430" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" fill="#5f6775">${safe}</text><text x="300" y="490" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" fill="#5f6775">Cover coming soon</text></svg>`);
}

for (const book of books) {
  const rawPath = join(rawDir, `${book.slug}.jpg`);
  const metadataUrl = `https://openlibrary.org/api/books?bibkeys=ISBN:${book.isbn}&format=json&jscmd=data`;
  const coverUrl = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`;
  let input;
  if (existsSync(rawPath)) {
    input = await readFile(rawPath);
    sources.push(`- ${book.title}, volume 1: local photo public/manga/raw/${book.slug}.jpg`);
  } else {
    try {
      const metaRes = await fetch(metadataUrl, { headers: { "User-Agent": "NihalPortfolio/1.0" } });
      if (!metaRes.ok) throw new Error(`Open Library metadata ${metaRes.status}`);
      const json = await metaRes.json();
      const record = json[`ISBN:${book.isbn}`];
      const recordTitle = record?.title ?? "";
      const authorMatch = (record?.authors ?? []).some(a => a.name?.toLowerCase().includes(book.author.toLowerCase()));
      const seriesMatch = recordTitle.toLowerCase().includes(book.title.toLowerCase());
      if (!seriesMatch || !authorMatch || !/\b1\b|volume one|vol\. 1/i.test(recordTitle)) throw new Error(`Could not verify English volume 1 (${recordTitle || "record missing"})`);
      const imageRes = await fetch(coverUrl, { headers: { "User-Agent": "NihalPortfolio/1.0" } });
      if (!imageRes.ok) throw new Error(`Cover request ${imageRes.status}`);
      input = Buffer.from(await imageRes.arrayBuffer());
      sources.push(`- ${book.title}, volume 1 — ${book.author}: ${coverUrl} (ISBN ${book.isbn}; metadata ${metadataUrl})`);
    } catch (error) {
      input = placeholder(book.title);
      sources.push(`- ${book.title}, volume 1 — ${book.author}: placeholder; attempted ${metadataUrl} and ${coverUrl}. ${String(error)}`);
      console.warn(`${book.title}: placeholder used (${String(error)})`);
    }
  }

  const processed = sharp(input).rotate().trim().resize(600, 900, { fit: "cover", position: "centre" }).webp({ quality: 88 });
  const outputPath = join(publicDir, `${book.slug}.webp`);
  await processed.toFile(outputPath);
  const stats = await sharp(outputPath).stats();
  colors[book.slug] = `rgb(${stats.dominant.r}, ${stats.dominant.g}, ${stats.dominant.b})`;
  paths[book.slug] = `/manga/${book.slug}.webp`;
  console.log(`${book.title}: wrote ${outputPath}`);
}
await writeFile(join(publicDir, "SOURCES.md"), sources.join("\n") + "\n", "utf8");
await writeFile(join(root, "lib", "manga-colors.json"), JSON.stringify(colors, null, 2) + "\n", "utf8");
