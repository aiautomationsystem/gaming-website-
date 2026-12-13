// DEMO DATA ONLY. Replaced by Supabase in Phase 2. No ratings, players or popularity are invented.
export interface Game {
  slug: string; title: string; short: string; description: string;
  instructions: string; category: string; tags: string[];
  featured: boolean; published: string; hue: number; demo: true;
}
export const categories = [
  { slug: 'puzzle', name: 'Puzzle', description: 'Think, match and solve.' },
  { slug: 'arcade', name: 'Arcade', description: 'Quick reflex fun.' },
  { slug: 'brain', name: 'Brain', description: 'Memory and logic games.' }
];
export const games: Game[] = [
  { slug: 'color-path-brain', title: 'Color Path Brain', short: 'Connect colors without crossing paths.', description: 'Demo listing. A path-drawing puzzle where each color must reach its partner.', instructions: 'Drag from a dot to its match. Paths cannot cross.', category: 'puzzle', tags: ['puzzle', 'colors'], featured: true, published: '2026-12-10', hue: 270, demo: true },
  { slug: 'neon-dash', title: 'Neon Dash', short: 'Dodge blocks as the speed rises.', description: 'Demo listing for an arcade runner.', instructions: 'Tap or press Space to jump.', category: 'arcade', tags: ['runner', 'arcade'], featured: true, published: '2026-12-08', hue: 300, demo: true },
  { slug: 'memory-grid', title: 'Memory Grid', short: 'Remember the pattern, repeat it.', description: 'Demo listing for a memory game.', instructions: 'Watch the tiles light up, then tap them in order.', category: 'brain', tags: ['memory'], featured: false, published: '2026-12-05', hue: 250, demo: true },
  { slug: 'block-slide', title: 'Block Slide', short: 'Slide blocks to clear the board.', description: 'Demo listing for a sliding puzzle.', instructions: 'Swipe to slide blocks.', category: 'puzzle', tags: ['puzzle', 'sliding'], featured: false, published: '2026-12-01', hue: 285, demo: true },
  { slug: 'orb-pop', title: 'Orb Pop', short: 'Pop matching orbs before time runs out.', description: 'Demo listing for an arcade popper.', instructions: 'Tap groups of 3+ matching orbs.', category: 'arcade', tags: ['arcade', 'match'], featured: false, published: '2026-11-28', hue: 320, demo: true }
];
export const byNewest = () => [...games].sort((a, b) => b.published.localeCompare(a.published));
export const catName = (s: string) => categories.find(c => c.slug === s)?.name ?? s;
