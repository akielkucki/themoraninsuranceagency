import type { StaticImageData } from "next/image";

export type PhotoEntry = {
  /** Import the file and set it here, for example `import rob from "./photos/rob.jpg"`. */
  src: StaticImageData | null;
  alt: string;
  /** Shown in place of the photo until there is one. */
  todo: string;
};

// The images on the old site are too small to enlarge, so these wait for new
// photos from Rob.
export const photos = {
  rob: {
    src: null,
    alt: "Rob Moran, president and founder of The Moran Insurance Agency",
    todo: "Photo of Rob, portrait, at least 1000 by 1300 px",
  },
  robAndTrish: {
    src: null,
    alt: "Rob and Trish Moran",
    todo: "Photo of Rob and Trish, landscape, at least 1200 by 960 px",
  },
} satisfies Record<string, PhotoEntry>;
