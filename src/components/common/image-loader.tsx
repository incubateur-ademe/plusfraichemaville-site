"use client";

import Image, { ImageProps } from "next/image";
import { clsx } from "clsx";

interface ImageLoaderProps extends ImageProps {
  containerClassName?: string;
  // Image plus légère servie aux petits écrans (moins de 40rem)
  mobileSrc?: string;
}

export const ImageLoader = ({ containerClassName, className, mobileSrc, ...props }: ImageLoaderProps) => {
  return (
    <div className={clsx("bg-dsfr-background-alt-grey", containerClassName)}>
      <picture>
        {mobileSrc && <source media="(max-width: 40rem)" srcSet={mobileSrc} />}
        <Image
          {...props}
          className={clsx("w-full object-cover opacity-0 transition-opacity duration-200", className)}
          onLoad={(event) => {
            const img = event.target as HTMLImageElement;
            img.classList.remove("opacity-0");
            img.classList.add("opacity-100");
            props.onLoad?.(event);
          }}
          alt={props.alt || ""}
        />
      </picture>
    </div>
  );
};
