import { imageSize } from "../data/imageSize.js";
import { buildSrcSet } from "../data/imageSources.js";

export default function ArtworkImage({ work, alt, priority = false, className = "", sizes }) {
  const [width, height] = imageSize[work.id] || [];
  const avif = buildSrcSet(work.image, work.id, "avif");
  const webp = buildSrcSet(work.image, work.id, "webp");

  return (
    <picture className="block w-full">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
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
