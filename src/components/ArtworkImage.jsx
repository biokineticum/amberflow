import { imageSize } from "../data/imageSize.js";

export default function ArtworkImage({ work, alt, priority = false, className = "", sizes }) {
  const [width, height] = imageSize[work.id] || [];
  const base = work.image.replace(/\.jpg$/, "");

  return (
    <picture className="block w-full">
      <source type="image/avif" srcSet={`${base}.avif`} />
      <source type="image/webp" srcSet={`${base}.webp`} />
      <img
        src={work.image}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
