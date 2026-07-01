"use client";

import { imageCandidates } from "@/lib/images";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  label?: string;
}

function PremiumPlaceholder({
  alt,
  className,
  fill,
  label,
}: {
  alt: string;
  className?: string;
  fill?: boolean;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "image-placeholder relative overflow-hidden border border-gold/15",
        fill && "absolute inset-0",
        className
      )}
      role="img"
      aria-label={alt}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(199,167,108,0.14),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(30,28,24,0.9)_0%,rgba(14,14,12,0.95)_100%)]" />
      {label && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <span className="text-gold/35 font-serif text-xs md:text-sm tracking-[0.35em] uppercase text-center">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}

export default function ImageWithFallback({
  src,
  alt,
  fill,
  width,
  height,
  className,
  priority,
  sizes,
  label,
}: ImageWithFallbackProps) {
  const candidates = imageCandidates(src);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const currentSrc = candidates[candidateIndex] ?? src;
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setIsLoading(false);
    }
  }, [currentSrc]);

  const handleError = useCallback(() => {
    setIsLoading(false);
    if (candidateIndex < candidates.length - 1) {
      setCandidateIndex((i) => i + 1);
      setIsLoading(true);
    } else {
      setHasError(true);
    }
  }, [candidateIndex, candidates.length]);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
  }, []);

  if (!src || hasError) {
    return (
      <PremiumPlaceholder
        alt={alt}
        className={className}
        fill={fill}
        label={label}
      />
    );
  }

  const imageClass = cn(
    className,
    "transition-opacity duration-500",
    isLoading ? "opacity-0" : "opacity-100"
  );

  const placeholder = isLoading ? (
    <PremiumPlaceholder alt={alt} fill={fill} className={className} label={label} />
  ) : null;

  if (fill) {
    return (
      <>
        {placeholder}
        <Image
          key={currentSrc}
          ref={imgRef}
          src={currentSrc}
          alt={alt}
          fill
          className={imageClass}
          onError={handleError}
          onLoad={handleLoad}
          priority={priority}
          sizes={sizes}
        />
      </>
    );
  }

  return (
    <>
      {placeholder}
      <Image
        key={currentSrc}
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        width={width ?? 800}
        height={height ?? 600}
        className={imageClass}
        onError={handleError}
        onLoad={handleLoad}
        priority={priority}
        sizes={sizes}
      />
    </>
  );
}
