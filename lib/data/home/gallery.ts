export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: "portrait" | "landscape" | "square";
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/about/heroAbout.jpg",
    alt: "Laborator de chimie modern",
    width: 800,
    height: 1000,
    aspectRatio: "portrait",
  },
  {
    id: "2",
    src: "/about/heroAbout.jpg",
    alt: "Biblioteca liceului",
    width: 1200,
    height: 800,
    aspectRatio: "landscape",
  },
  {
    id: "3",
    src: "/about/heroAbout.jpg",
    alt: "Sala de sport",
    width: 800,
    height: 800,
    aspectRatio: "square",
  },
  {
    id: "4",
    src: "/about/heroAbout.jpg",
    alt: "Curtea interioară a liceului",
    width: 1000,
    height: 1200,
    aspectRatio: "portrait",
  },
  {
    id: "5",
    src: "/about/heroAbout.jpg",
    alt: "Laborator de informatică",
    width: 1200,
    height: 700,
    aspectRatio: "landscape",
  },
  {
    id: "6",
    src: "/about/heroAbout.jpg",
    alt: "Festivitate de absolvire",
    width: 800,
    height: 1000,
    aspectRatio: "portrait",
  },
];