"use client";

import { useState } from "react";
import Image from "next/image";

export type ProjectImage = {
  src: string;
  label: string;
};

export default function ProjectGallery({
  images,
}: {
  images?: ProjectImage[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex(
        selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex(
        selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
      );
    }
  };

  return (
    <div className="mt-8 border-t border-white/10 pt-8">
      <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
        Production UI Previews (Click to Expand)
      </h3>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img, idx) => (
          <button
            type="button"
            key={img.src}
            className="group/item relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950 text-left transition hover:border-blue-400/50 hover:shadow-lg md:h-48"
            onClick={() => setSelectedIndex(idx)}
          >
            <Image
              src={img.src}
              alt={img.label}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-300 group-hover/item:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-slate-950/85 px-3 py-2 text-center text-xs font-medium text-slate-200 backdrop-blur-sm transition-transform duration-300 md:translate-y-full md:group-hover/item:translate-y-0">
              {img.label}
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 z-[110] rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20 hover:text-white md:top-6 md:right-6"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close preview"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute top-1/2 left-4 z-[110] -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/80 transition hover:bg-white/20 hover:text-white md:left-8"
                onClick={handlePrev}
                aria-label="Previous image"
              >
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="absolute top-1/2 right-4 z-[110] -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/80 transition hover:bg-white/20 hover:text-white md:right-8"
                onClick={handleNext}
                aria-label="Next image"
              >
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          <div className="pointer-events-none relative flex h-full max-h-[85vh] w-full max-w-6xl flex-col items-center justify-center">
            <div className="relative flex h-full w-full items-center justify-center">
              <Image
                src={images[selectedIndex].src}
                alt={images[selectedIndex].label}
                fill
                sizes="100vw"
                className="pointer-events-auto object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div className="pointer-events-auto mt-4 text-center">
              <p className="text-base font-medium tracking-wide text-white">
                {images[selectedIndex].label}
              </p>
              {images.length > 1 && (
                <p className="mt-1 text-xs text-slate-400">
                  {selectedIndex + 1} of {images.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
