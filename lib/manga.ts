export type Manga = { slug: string; title: string; author: string; genre: string; isbn: string };
export const manga: Manga[] = [
  { slug: "vagabond", title: "Vagabond", author: "Takehiko Inoue", genre: "Historical · Samurai", isbn: "9781421520544" },
  { slug: "dragon-ball", title: "Dragon Ball", author: "Akira Toriyama", genre: "Action · Adventure", isbn: "9781569319208" },
  { slug: "one-piece", title: "One Piece", author: "Eiichiro Oda", genre: "Adventure · Fantasy", isbn: "9781569319017" },
  { slug: "naruto", title: "Naruto", author: "Masashi Kishimoto", genre: "Action · Ninja", isbn: "9781569319000" },
  { slug: "bleach", title: "Bleach", author: "Tite Kubo", genre: "Action · Supernatural", isbn: "9781591164418" },
  { slug: "vinland-saga", title: "Vinland Saga", author: "Makoto Yukimura", genre: "Historical · Vikings", isbn: "9781612624207" },
];
