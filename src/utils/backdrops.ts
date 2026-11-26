// The soft, blurred picture behind a framed cover, poster or screenshot. Each one is a tiny, already
// blurred image (48px wide, about 0.5 KB) right next to the picture in its media repo, made by
// `npm run backdrops`; the browser only scales it up. A CSS blur() did this before, but Safari redraws a
// blurred image piece by piece (while scrolling, or when a card lifts), and every piece got its own dark
// edges: the cards flashed.
const MEDIA = /^(https:\/\/davit-badalyan\.github\.io\/portfolio-media-.+)\.\w+$/;

/** "https://…/portfolio-media-playrix/x/cover.jpg" → "https://…/portfolio-media-playrix/x/cover.backdrop.webp" */
export function backdropUrl(mediaUrl: string): string {
  const match = MEDIA.exec(mediaUrl);
  if (!match) throw new Error(`No backdrop for ${mediaUrl}`);
  return `${match[1]}.backdrop.webp`;
}
