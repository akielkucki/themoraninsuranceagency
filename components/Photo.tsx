import Image, { type StaticImageData } from "next/image";
import { FadeIn } from "./FadeIn";

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  /** Sets the shape and any rounded corners. */
  className: string;
  /** Which part stays in view when the photo is cropped. */
  position?: string;
  preload?: boolean;
};

export function Photo({ src, alt, sizes, className, position, preload }: Props) {
  return (
    <FadeIn variant="photo" className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </FadeIn>
  );
}
