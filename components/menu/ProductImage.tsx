import { useState } from "react";
import Image from "next/image";
import { Coffee } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}

export default function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 768px) 120px, 300px",
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-night-800 text-gold">
        <Coffee className="w-8 h-8 opacity-60 mb-1" />
        <span className="text-[10px] font-medium tracking-wide opacity-70">Meyra</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-night-800">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-300 hover:scale-105"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
