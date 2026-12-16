"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Parallax } from "@/components/ui/Motion";

interface HeroPhotoProps {
  src: string;
  /** Optional portrait-cropped variant shown below the lg breakpoint */
  mobileSrc?: string;
  /** Tailwind object-position class */
  position?: string;
}

/** Subpage hero photo: scroll parallax plus a slow entrance settle (1.12 → 1). */
export default function HeroPhoto({ src, mobileSrc, position = "object-center" }: HeroPhotoProps) {
  const reduced = useReducedMotion();
  return (
    <Parallax amount={40} className="absolute inset-0">
      <motion.div
        className="relative -mt-[3%] h-[112%] w-full"
        initial={reduced ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {mobileSrc ? (
          <>
            <Image
              src={mobileSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className={`object-cover lg:hidden ${position}`}
            />
            <Image
              src={src}
              alt=""
              fill
              priority
              sizes="100vw"
              className={`hidden object-cover lg:block ${position}`}
            />
          </>
        ) : (
          <Image
            src={src}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`object-cover ${position}`}
          />
        )}
      </motion.div>
    </Parallax>
  );
}
