// content/gallery.ts
export type GalleryItem = {
  src: string;
  alt: string;
  tag: string;
};

export const gallery: GalleryItem[] = [
  { src: "/gallery/fade-01.jpg", alt: "Clean fade and beard trim", tag: "Fade" },
  { src: "/gallery/fade-02.jpg", alt: "Textured top with fade", tag: "Fade" },
  { src: "/gallery/lineup-01.jpg", alt: "Crispy lineup and dyed hair", tag: "Line-up" },
  { src: "/gallery/beard-01.jpg", alt: "Clean fade with full beard", tag: "Beard" },
  { src: "/gallery/kids-01.jpg", alt: "Clean haircut and lineup", tag: "Kids" },
  { src: "/gallery/kids-02.jpg", alt: "Gentle fade with sharp lines", tag: "Kids" },
];