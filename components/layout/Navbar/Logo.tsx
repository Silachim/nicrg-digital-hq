"use client";

import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex flex-shrink-0 items-center overflow-hidden"
    >
      <Image
        src="/branding/nicrg-logo-primary.png"
        alt="Nigerian Interdisciplinary Critical Research Group"
        width={185}
        height={50}
        priority
        className="
          h-12
          w-auto
          object-contain
          transition-all
          duration-300
        "
      />
    </Link>
  );
}