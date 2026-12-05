export const drawingInstagram = 'https://www.instagram.com/sdanieldrawing/';

type Drawing = { image: string; alt: string; postUrl?: string };

const selectedDrawings: readonly Drawing[] = [
  { image: 'images/drawings/portrait-with-glasses.jpg', alt: 'Pen portrait of a man wearing glasses' },
  { image: 'images/drawings/reader-by-bookshelves.jpg', alt: 'Pen drawing of a person seated in front of bookshelves' },
  { image: 'images/drawings/portrait-with-knit-cap.jpg', alt: 'Pen portrait of a person wearing sunglasses and a knit cap' },
  { image: 'images/drawings/figure-with-backpack.jpg', alt: 'Pen drawing of a person carrying a backpack' },
] as const;

const synced = import.meta.glob<{ default: Drawing[] }>('./instagram-drawings.json', { eager: true });
export const drawings = synced['./instagram-drawings.json']?.default ?? selectedDrawings;
