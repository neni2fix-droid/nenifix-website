/**
 * One-off: restyle the copied site from the Apple-flavoured token set to the
 * Resend token set. Only class NAMES whose role changed are rewritten; every
 * other class keeps working because tailwind.config.js was re-pointed instead.
 *
 * Run: node scripts/restyle.mjs
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'public');
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(root);

// Ordered, whole-file string substitutions.
const global = [
  // Light-surface button that already carried black text: becomes the white CTA.
  ['bg-apple-white px-6 py-2.5 text-body-sm font-medium text-apple-black transition-colors hover:bg-apple-gray',
   'bg-primary px-6 py-2.5 text-body-sm font-medium text-apple-black transition-colors hover:bg-primary-hover'],
  // Wordmark: the display face is now a serif, keep the mark in the sans.
  ['font-display text-body-lg font-semibold', 'font-body text-body-lg font-semibold'],
  // Font payload: Domaine->Instrument Serif, ABC Favorit->Geist, Plex Mono->Geist Mono.
  ['family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Manrope:wght@400;500;600;700',
   'family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600&family=Instrument+Serif:ital@0;1'],
  // Work rows: light-grey hover is invisible on a black canvas.
  ['hover:bg-apple-gray/60', 'hover:bg-apple-white/5'],
  // DESIGN.md text-input radius is 8px (Tailwind rounded-lg), not 12px.
  ['rounded-xl border-apple-border', 'rounded-lg border-apple-border'],
  // DESIGN.md card radius is 12px (Tailwind rounded-xl), not 24px.
  ['rounded-3xl', 'rounded-xl'],
  // White CTA: primary button background is white, pressed state is surface-light.
  ['hover:bg-apple-blue-hover', 'hover:bg-primary-hover'],
  ['focus:bg-apple-blue', 'focus:bg-primary'],
  ['bg-apple-blue', 'bg-primary'],
  // Body copy on dark cards was borrowing the border colour; it is text now.
  ['text-apple-border', 'text-apple-muted'],
  // Page, section and well backgrounds are the true-black canvas.
  ['bg-apple-white', 'bg-apple-black'],
];

// Line-level: anything sitting on the white CTA gets black text and 8px corners.
const onWhiteCta = (line) => {
  if (!line.includes('bg-primary')) return line;
  return line
    .replace(/text-apple-white/g, 'text-apple-black')
    .replace(/rounded-full/g, 'rounded-lg');
};

const report = [];
for (const file of files) {
  let src = fs.readFileSync(file, 'utf8');
  for (const [from, to] of global) src = src.split(from).join(to);
  const out = src.split(/\r?\n/).map(onWhiteCta).join('\n');
  fs.writeFileSync(file, out);

  // Sanity: every surviving text-apple-white must sit on a dark surface.
  for (const line of out.split(/\r?\n/)) {
    if (line.includes('text-apple-white') && !/bg-apple-black|bg-apple-dark-card|bg-apple-dark|bg-champagne|bg-nenifix/.test(line)) {
      report.push(`${path.relative(root, file)}: ${line.trim().slice(0, 160)}`);
    }
  }
  console.log(`restyle: ${path.relative(root, file)}`);
}

if (report.length) {
  console.log('\nUNRESOLVED text-apple-white (needs a dark surface behind it):');
  report.forEach((l) => console.log('  ' + l));
} else {
  console.log('\nAll text-apple-white occurrences sit on a dark surface.');
}
