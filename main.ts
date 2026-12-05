import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Tiap subuh Sari, 16, memutar kunci menara jam pasar — selalu berhenti di tangga terakhir, tempat ayahnya jatuh. Pagi itu jam berdentang tiga belas kali; satu menit lepas: ngengat kuningan bersayap cahaya. Pasar membeku: cangkir berhenti di udara, pengamen membeku di tengah petikan.

Sari mengejarnya: meluncur bawah gerobak jeruk, memanjat tali jemuran, melompat atap ke atap; ngengat itu menggerogoti gema lonceng, sebesar layangan. Di tangga terakhir kakinya berhenti, terpaku. Di bawah, pengamen itu masih membeku — lagunya lagu ayahnya.

Sari naik. Satu langkah, dua. Di puncak ia mengangkat jaring — berhenti. Di sayap ngengat, ayahnya jatuh lagi dan lagi, tak pernah sampai tanah. Sari menurunkan jaringnya. Ia membuka jendela lebar-lebar; ngengat itu terbang ke fajar, membawa jatuh itu pergi.

Cangkir pecah. Petikan itu selesai — nada terakhir lagu ayahnya, utuh. Pengamen menoleh. "Lagu ayahmu. Akhirnya selesai." Sari memutar kunci ayahnya. Pasar berdetak lagi, satu menit lebih ringan.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
const bytes = Buffer.byteLength(story, "utf8");
console.log(`wrote entry.txt (${story.length} characters, ${bytes} bytes UTF-8)`);
