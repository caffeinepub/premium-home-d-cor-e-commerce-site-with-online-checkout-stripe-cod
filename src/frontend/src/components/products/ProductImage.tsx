interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ProductImage({ src, alt, className = '' }: ProductImageProps) {
  const fallbackImages = [
    '/assets/generated/product-placeholder-1.dim_800x800.png',
    '/assets/generated/product-placeholder-2.dim_800x800.png',
    '/assets/generated/product-placeholder-3.dim_800x800.png',
  ];

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const randomFallback = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
    e.currentTarget.src = randomFallback;
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
}
