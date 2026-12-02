import type { PageImageSource } from "../components/PageImage";
import hoofCarePhoto from "../assets/nelly-hoof-care-gravel-road.jpg";
import farmRoadPhoto from "../assets/nelly-horse-farm-road.jpg";

// Foton högst upp på Nyheter och uppdateringar, visade bredvid varandra.
// Lägg bilden i src/assets/, importera den här och lägg till den i listan.
// En tom lista betyder inga foton.
export const NEWS_PAGE_IMAGES: PageImageSource[] = [
  {
    src: hoofCarePhoto,
    alt: "Nelly verkar hoven på en svart häst som står på en grusväg, med hoven på ett hovstöd",
  },
  {
    src: farmRoadPhoto,
    alt: "Nelly med en svart häst på en grusväg mellan hagar och röda gårdshus",
  },
];
