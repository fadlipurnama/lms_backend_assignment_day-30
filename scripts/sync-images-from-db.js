/**
 * sync-images-from-db.js
 *
 * Membaca URL image dari database lalu update file data JS
 * dengan mencocokkan berdasarkan TITLE course (bukan slug,
 * karena slug di DB dan di file JS bisa berbeda).
 *
 * Jalankan: node scripts/sync-images-from-db.js
 */

import 'dotenv/config';
import postgres from 'postgres';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const sql = postgres(process.env.DATABASE_URL, { ssl: 'require', max: 1 });

async function main() {
  console.log('[sync] Fetching courses from database...\n');

  const rows = await sql`
    SELECT title, slug, image FROM courses
    WHERE image IS NOT NULL
    ORDER BY title
  `;

  // Map: title (lowercase, trimmed) → { slug, image }
  const titleMap = {};
  for (const row of rows) {
    titleMap[row.title.toLowerCase().trim()] = row;
  }

  console.log(`[sync] ${rows.length} courses found in DB.\n`);

  const dataFiles = [
    join(__dir, 'data/courses-web-development.js'),
    join(__dir, 'data/courses-uiux.js'),
    join(__dir, 'data/courses-data-analytics.js'),
    join(__dir, 'data/courses-devops.js'),
    join(__dir, 'data/courses-product-ai.js'),
  ];

  let totalUpdated = 0;
  let totalNotFound = 0;

  for (const filePath of dataFiles) {
    const fileName = filePath.split(/[\\/]/).pop();
    let content = readFileSync(filePath, 'utf8');
    let fileUpdated = 0;

    // Ambil semua pasangan title + posisinya
    const titlePattern = /title:\s*'([^']+)'/g;
    let match;
    const replacements = [];

    while ((match = titlePattern.exec(content)) !== null) {
      const title = match[1].toLowerCase().trim();
      const dbRow = titleMap[title];

      if (!dbRow) {
        console.log(`  ? [${fileName}] title tidak ditemukan di DB: "${match[1]}"`);
        totalNotFound++;
        continue;
      }

      // Cari image: '...' setelah posisi title ini (dalam 500 char)
      const searchFrom = match.index;
      const searchTo = Math.min(searchFrom + 600, content.length);
      const block = content.slice(searchFrom, searchTo);

      const imagePattern = /image:\s*'([^']*)'/;
      const imgMatch = imagePattern.exec(block);
      if (!imgMatch) continue;

      const currentImage = imgMatch[1];
      const newImage = dbRow.image;

      if (currentImage === newImage) continue;

      // Simpan replacement yang perlu dilakukan (dengan posisi absolut)
      replacements.push({
        start: searchFrom + imgMatch.index,
        oldStr: imgMatch[0],
        newStr: `image: '${newImage}'`,
        title: match[1],
        oldImage: currentImage,
        newImage,
      });
    }

    // Lakukan replacement dari belakang agar posisi tidak bergeser
    replacements.sort((a, b) => b.start - a.start);
    for (const rep of replacements) {
      content =
        content.slice(0, rep.start) +
        rep.newStr +
        content.slice(rep.start + rep.oldStr.length);

      console.log(`  ✓ [${fileName}] "${rep.title}"`);
      console.log(`      ${rep.oldImage}`);
      console.log(`    → ${rep.newImage}\n`);
      fileUpdated++;
      totalUpdated++;
    }

    if (fileUpdated > 0) {
      writeFileSync(filePath, content, 'utf8');
      console.log(`[sync] ${fileName}: ${fileUpdated} image(s) updated.\n`);
    } else {
      console.log(`[sync] ${fileName}: nothing to update.\n`);
    }
  }

  console.log(`[sync] Done. ${totalUpdated} updated, ${totalNotFound} titles not found in DB.`);
  await sql.end();
}

main().catch((err) => {
  console.error('[sync] Fatal:', err);
  process.exit(1);
});
