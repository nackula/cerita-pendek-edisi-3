// Cerita Pendek Terbaik untuk Animasi AI — Edisi 3 — entry program (program/v1).
// Writes one original Indonesian short story to /output/entry.txt for the judge.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "Setiap malam, setelah museum tutup, robot penyapu R-7 mengelilingi lantai marmer dengan lampu hijau yang berkedip pelan. Di dinding tergantung lukisan 'Senja di Pelabuhan': seorang gadis berdiri di dermaga, memandang dinding—bukan laut. R-7 berhenti. Rodanya berdecit pelan. Malam demi malam, ia mendorong cermin kecil dengan tubuh mungilnya, memantulkan cahaya bulan dari skylight ke kanvas, hingga laut dalam lukisan itu berkilau seperti sungguhan. Gadis itu tersenyum. Suatu fajar, baterai R-7 habis di tengah lantai marmer. Petugas mengangkutnya ke gudang dan menggantinya dengan robot baru yang lebih cepat. Malam berikutnya, di dinding, gadis itu tidak lagi memandang laut. Ia menoleh—ke arah pintu gudang.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
