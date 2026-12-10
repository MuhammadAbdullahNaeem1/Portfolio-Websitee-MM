// Ajrak-inspired pattern tiles, drawn as SVG and used as CSS backgrounds.
// Ajrak (the block-printed cloth of Sindh) is built on a grid: a central
// star or rosette, framed by borders of dots set between two lines, printed
// in indigo and madder red on undyed cotton. These are simplified, original
// tiles in that vocabulary, not copies of any specific block.

export const COLORS = {
  indigo: '#23336e',
  madder: '#a32a2c',
  paper: '#f3ebdd',
  ink: '#1c1b2b',
};

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** Field tile: an eight-point star with a cream eye, quarter rosettes in the corners. */
export function starTile(a = COLORS.indigo, b = COLORS.madder, size = 64) {
  const s = size;
  const c = s / 2;
  const r = s * 0.3;
  const sq = (rot: number) => {
    const pts = [0, 1, 2, 3].map((k) => {
      const ang = (Math.PI / 2) * k + rot;
      return `${(c + Math.cos(ang) * r).toFixed(2)},${(c + Math.sin(ang) * r).toFixed(2)}`;
    });
    return `<polygon points="${pts.join(' ')}" fill="${a}"/>`;
  };
  const corner = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="${s * 0.16}" fill="${b}"/><circle cx="${x}" cy="${y}" r="${s * 0.07}" fill="${COLORS.paper}"/>`;
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="${s * 0.035}" fill="${a}"/>`;
  return uri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">` +
      sq(Math.PI / 4) +
      sq(0) +
      `<circle cx="${c}" cy="${c}" r="${s * 0.11}" fill="${COLORS.paper}"/>` +
      `<circle cx="${c}" cy="${c}" r="${s * 0.05}" fill="${b}"/>` +
      corner(0, 0) +
      corner(s, 0) +
      corner(0, s) +
      corner(s, s) +
      dot(c, s * 0.06) +
      dot(c, s * 0.94) +
      dot(s * 0.06, c) +
      dot(s * 0.94, c) +
      `</svg>`,
  );
}

/** Border tile: the classic "dots between two lines" with a small diamond. */
export function borderTile(a = COLORS.indigo, b = COLORS.madder, size = 28) {
  const s = size;
  const c = s / 2;
  return uri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">` +
      `<rect x="0" y="${s * 0.06}" width="${s}" height="${s * 0.07}" fill="${a}"/>` +
      `<rect x="0" y="${s * 0.87}" width="${s}" height="${s * 0.07}" fill="${a}"/>` +
      `<polygon points="${c},${s * 0.24} ${s * 0.76},${c} ${c},${s * 0.76} ${s * 0.24},${c}" fill="${b}"/>` +
      `<circle cx="${c}" cy="${c}" r="${s * 0.08}" fill="${COLORS.paper}"/>` +
      `<circle cx="0" cy="${c}" r="${s * 0.07}" fill="${a}"/>` +
      `<circle cx="${s}" cy="${c}" r="${s * 0.07}" fill="${a}"/>` +
      `</svg>`,
  );
}

/** Corner rosette used as an ornament (e.g. in front of section kickers). */
export function rosette(a = COLORS.madder, b = COLORS.indigo, size = 40) {
  const s = size;
  const c = s / 2;
  const petals = Array.from({ length: 8 }, (_, k) => {
    const ang = (Math.PI / 4) * k;
    return `<ellipse cx="${(c + Math.cos(ang) * s * 0.26).toFixed(2)}" cy="${(c + Math.sin(ang) * s * 0.26).toFixed(2)}" rx="${s * 0.13}" ry="${s * 0.07}" transform="rotate(${(ang * 180) / Math.PI} ${(c + Math.cos(ang) * s * 0.26).toFixed(2)} ${(c + Math.sin(ang) * s * 0.26).toFixed(2)})" fill="${a}"/>`;
  }).join('');
  return uri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">${petals}<circle cx="${c}" cy="${c}" r="${s * 0.14}" fill="${b}"/><circle cx="${c}" cy="${c}" r="${s * 0.06}" fill="${COLORS.paper}"/></svg>`,
  );
}

/** Publish the tiles as CSS custom properties once, so stylesheets can use them. */
export function installPatterns() {
  const root = document.documentElement.style;
  root.setProperty('--tile-star', starTile());
  root.setProperty('--tile-star-red', starTile(COLORS.madder, COLORS.indigo));
  root.setProperty('--tile-star-soft', starTile('rgba(35,51,110,0.14)', 'rgba(163,42,44,0.14)'));
  root.setProperty('--tile-border', borderTile());
  root.setProperty('--tile-border-red', borderTile(COLORS.madder, COLORS.indigo));
  root.setProperty('--rosette', rosette());
  // Resist-printed look, as on real Ajrak cloth: cream and red motifs on an indigo (or madder) dyed ground.
  root.setProperty('--tile-star-inv', starTile(COLORS.paper, '#d0564a', 56));
  root.setProperty('--tile-star-inv-red', starTile(COLORS.paper, COLORS.indigo, 56));
}
