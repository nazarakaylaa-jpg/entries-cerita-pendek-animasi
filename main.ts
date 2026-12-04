// Cerita Pendek Terbaik untuk Animasi AI — u-coral-stork-91
// Satu cerita pendek Bahasa Indonesia, ditulis untuk divisualisasikan
// adegan demi adegan sebagai film animasi pendek.
// Program ini merakit cerita dari paragraf-paragrafnya lalu menulisnya
// ke /output/entry.txt (atau $MAKEFUN_OUTPUT_DIR bila diset).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARAGRAPHS: string[] = [
  "Setiap pagi, Pak Darman mendayung perahunya ke tengah danau. Di dalam tas kulitnya ada satu surat — alamatnya rumah nomor 12, Jalan Kenanga, yang sudah sepuluh tahun tenggelam di bawah air.",
  "Ia berhenti di titik yang sama, mengikat perahu pada cerobong asap yang mencuat seperti jari dari permukaan danau. Surat itu sudah lecek, tintanya luntur, tapi nama penerimanya masih terbaca: Ratna. Ia sudah berjanji.",
  "Darman menyelam. Air dingin menelan bunyinya. Di bawah sana, rumah-rumah berdiri diam, jendela-jendelanya gelap, ikan-ikan kecil berenang keluar-masuk lewat pintu yang tak pernah dikunci.",
  "Di depan rumah nomor 12, ia menyelipkan surat itu ke celah kotak pos yang berkarat.",
  "Saat ia muncul ke permukaan, matahari terbenam memerahkan danau. Dari dalam air, satu jendela menyala — kuning hangat, dan di balik kacanya, sesosok bayangan melambaikan tangan, seperti seseorang baru saja pulang.",
];

const story = PARAGRAPHS.join("\n\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, story, "utf8");

const charCount = [...story].length;
console.log(`Wrote ${outPath}: ${charCount} characters, ${Buffer.byteLength(story, "utf8")} bytes`);
if (charCount < 1 || charCount > 1000) {
  throw new Error(`Character count ${charCount} outside the 1-1000 gate`);
}
