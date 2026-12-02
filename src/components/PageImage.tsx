import React from "react";
import "../styles/pageimage.css";

export type PageImageSource = {
  src: string;
  alt: string;
  // Which part of the photo to keep when it is cropped, as CSS object-position.
  // "50% 80%" keeps the lower middle. Default: the centre.
  focus?: string;
};

// The wide photo under a page's heading, in the same style on every page.
export const PageImage: React.FC<{ image: PageImageSource }> = ({ image }) => (
  <div className="page-image">
    <img
      src={image.src}
      alt={image.alt}
      className="page-image__img"
      style={image.focus ? { objectPosition: image.focus } : undefined}
    />
  </div>
);
