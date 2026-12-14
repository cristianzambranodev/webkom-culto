// Contenido real de su canal (reels de Instagram, dic 2026). Miniaturas tomadas de su perfil.
// video: ruta a un .mp4 corto en /public/videos/ (sin audio, 360p–540p). Si existe, se reproduce solo, en silencio y en bucle.
export type Reel = { kicker: string; titulo: string; foto: string; url: string; video?: string };
export const news: Reel[] = [
  { kicker: 'Ranking', titulo: 'Rankeando sneakers de famosos: Drake', foto: '/comunidad/famosos-drake.webp', url: 'https://www.instagram.com/culto.sneakers/reel/DfqRMteOvFC/' },
  { kicker: 'Top 5', titulo: '5 sneakers que no pasan de moda', foto: '/comunidad/5-sneakers.webp', url: 'https://www.instagram.com/culto.sneakers/reel/DfGQ3LwNqM0/' },
  { kicker: 'CULTO NEWS', titulo: 'J Balvin x Jordan, Feid x Salomon y más', foto: '/comunidad/culto-news.webp', url: 'https://www.instagram.com/culto.sneakers/reel/DeS0HvGt5zt/' },
  { kicker: 'Sneakers de famosos', titulo: 'Ryan Castro y sus sneakers', foto: '/comunidad/ryan-castro.webp', url: 'https://www.instagram.com/culto.sneakers/reel/DdH4z8RNS__/' },
];
// Si hay un archivo /public/videos/<id>.mp4 para un reel, se usa solo.
import fs from 'node:fs';
import path from 'node:path';
for (const n of news) {
  const id = n.url.split('/reel/')[1]?.replace(/\/$/, '');
  if (id && fs.existsSync(path.join(process.cwd(), 'public', 'videos', `${id}.mp4`))) n.video = `/videos/${id}.mp4`;
}
