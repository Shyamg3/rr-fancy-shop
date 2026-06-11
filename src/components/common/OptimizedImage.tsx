import { cn } from "@/lib/utils";
import type { SiteImage } from "@/data/images";

type OptimizedImageProps = {
  image: SiteImage;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  aspectRatio?: string;
};

export function OptimizedImage({
  image,
  className,
  imgClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  aspectRatio,
}: OptimizedImageProps) {
  return (
    <picture className={cn("block overflow-hidden", className)}>
      <source srcSet={image.src} type="image/webp" sizes={sizes} />
      <img
        src={image.fallback}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        className={cn(
          "size-full object-cover object-center",
          imgClassName,
        )}
        style={aspectRatio ? { aspectRatio } : undefined}
      />
    </picture>
  );
}
