import type { PageImageSource } from "../components/PageImage";

// Photo at the top of Nyheter och uppdateringar. Until it is in place the page
// shows no photo. To add it: put the file in src/assets/, then
//
//   import newsPhoto from "../assets/<filnamn>.jpg";
//   export const NEWS_PAGE_IMAGE: PageImageSource | null = {
//     src: newsPhoto,
//     alt: "<vad bilden visar>",
//   };
export const NEWS_PAGE_IMAGE: PageImageSource | null = null;
