"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { CarImage } from "@/types";
import { cn } from "@/lib/utils";

interface Props {
  images: CarImage[];
  title: string;
}

export function CarImageGallery({ images, title }: Props) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  if (!images.length) return null;

  return (
    <>
      <div className="space-y-2">
        {/* Main Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
          <Image
            src={images[current].url}
            alt={images[current].alt || title}
            fill
            priority
            className="object-cover cursor-zoom-in"
            onClick={() => setLightbox(true)}
            sizes="(max-width: 768px) 100vw, 60vw"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
                aria-label="Əvvəlki şəkil"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
                aria-label="Növbəti şəkil"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === current ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                    )}
                    aria-label={`Şəkil ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
          <button
            onClick={() => setLightbox(true)}
            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
            aria-label="Böyüt"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setCurrent(i)}
                className={cn(
                  "relative shrink-0 h-16 w-24 overflow-hidden rounded-xl border-2 transition-all",
                  i === current
                    ? "border-blue-600 opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <Image
                  src={img.url}
                  alt={img.alt || `Şəkil ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-label="Şəkil böyüdülmüş görünüşü"
          aria-modal="true"
        >
          <div className="relative w-full max-w-5xl px-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[current].url}
              alt={images[current].alt || title}
              width={1200}
              height={800}
              className="w-full h-auto object-contain rounded-xl max-h-[85vh]"
            />
            <button
              onClick={() => setLightbox(false)}
              className="absolute -top-10 right-4 p-2 text-white hover:text-gray-300 transition-colors"
              aria-label="Bağla"
            >
              <X className="h-6 w-6" />
            </button>
            {images.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-2 text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Əvvəlki">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Növbəti">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
