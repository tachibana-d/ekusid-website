"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Props {
  src: string;
  objectPosition?: string;
  /** TOPヒーロー等、常に object-cover にしたい場合 */
  coverOnMobile?: boolean;
  /** 常に object-contain（全体表示）にしたい場合 */
  alwaysContain?: boolean;
}

export default function AnimatedHeroImage({
  src,
  objectPosition = "center",
  coverOnMobile = false,
  alwaysContain = false,
}: Props) {
  const fitClass = alwaysContain
    ? "object-contain"
    : coverOnMobile
    ? "object-cover"
    : "object-contain sm:object-cover";

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1 }}
      animate={{ scale: 1.06 }}
      transition={{ duration: 12, ease: "easeOut" }}
    >
      <Image
        src={src}
        alt=""
        fill
        priority
        className={fitClass}
        style={{ objectPosition }}
        sizes="100vw"
      />
    </motion.div>
  );
}
