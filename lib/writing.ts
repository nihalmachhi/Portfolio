export type WritingArticle = {
  slug: string;
  title: string;
  date?: string;
  quote?: string;
  tag: string;
  file: string;
};

export const writingArticles: WritingArticle[] = [
  {
    slug: "building-with-ai-without-losing-craft",
    title: "Building products with AI without losing craft",
    date: "February 2026",
    quote: "On the difference between generating code and actually engineering software.",
    tag: "Engineering",
    file: "building-with-ai-without-losing-craft.md",
  },
  {
    slug: "why-clear-interfaces-feel-faster",
    title: "Why clear interfaces feel faster",
    date: "August 2026",
    quote: "On perceived performance, cognitive load, and the engineering behind interfaces that feel effortless.",
    tag: "Design · User Experience",
    file: "why-clear-interfaces-feel-faster.md",
  },
];
