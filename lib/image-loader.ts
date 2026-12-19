// Static export (GitHub Pages) has no image optimizer: serve the file as-is,
// under the site's base path. The width param only keeps Next's loader check happy.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${base}${src}?w=${width}`;
}
