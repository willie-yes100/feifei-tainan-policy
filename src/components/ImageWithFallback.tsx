import { useState } from "react";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  loading?: "eager" | "lazy";
};

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackLabel,
  loading = "lazy",
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className={`imageFallback ${className ?? ""}`} role="img" aria-label={alt}>
        {fallbackLabel}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
