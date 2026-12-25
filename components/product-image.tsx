"use client";

import Image from "next/image";
import { useState } from "react";
import { useCases } from "../lib/catalog";

export function ProductImage({ src, category, alt = "", sizes = "(max-width: 640px) 46vw, 25vw" }: {
  src: string; category?: string; alt?: string; sizes?: string;
}) {
  const [failed, setFailed] = useState<string>();
  const fallback = useCases.find(({ name }) => name === category)?.image ?? useCases[1].image;
  const safeSrc = src.startsWith("/images/") || src.startsWith("https://") ? src : fallback;
  return <Image src={failed === safeSrc ? fallback : safeSrc} alt={alt} fill sizes={sizes} onError={() => setFailed(safeSrc)} />;
}
