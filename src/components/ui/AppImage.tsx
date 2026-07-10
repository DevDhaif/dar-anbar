"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

export function AppImage({
  className = "",
  onLoad,
  alt,
  unoptimized = true,
  ...props
}: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <Image
      {...props}
      ref={ref}
      alt={alt}
      unoptimized={unoptimized}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={`${className} transition-[opacity,transform] duration-[400ms] ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
