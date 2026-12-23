"use client";

import Image from "next/image";
import clsx from "clsx";
import { useEffect, useState } from "react";

type StaticZoomedImageProps = {
  src: string;
  alt: string;
  caption?: string;
  imageSize: { thumbWidth: number; thumbHeight: number; largeWidth: number; largeHeight: number };
  ariaDescribedBy?: string;
  imageClassName?: string;
};

export const StaticZoomedImage = ({
  src,
  alt,
  caption,
  imageSize,
  ariaDescribedBy,
  imageClassName,
}: StaticZoomedImageProps) => {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        className="cursor-zoom-in text-left"
        onClick={() => setIsOpen(true)}
        aria-label={`Agrandir l'image : ${alt}`}
        aria-describedby={ariaDescribedBy}
      >
        <Image
          src={src}
          alt={alt}
          width={imageSize.thumbWidth}
          height={imageSize.thumbHeight}
          className={clsx("rounded-lg object-contain", imageClassName)}
          unoptimized
        />
        {caption && <p className="mt-1 text-center text-sm">{caption}</p>}
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 z-[2000] flex flex-col bg-black/70 p-4"
          onClick={(e) => {
            setIsOpen(false);
            e.stopPropagation();
          }}
        >
          <button className="hover-transparent mb-2 self-end text-white" onClick={() => setIsOpen(false)}>
            Fermer
          </button>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Image
              width={imageSize.largeWidth}
              height={imageSize.largeHeight}
              className="max-h-full max-w-full !object-contain"
              src={src}
              alt={alt}
              unoptimized
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          {caption && <p className="mt-2 text-center text-white">{caption}</p>}
        </div>
      )}
    </>
  );
};
