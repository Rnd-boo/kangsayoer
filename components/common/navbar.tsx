"use client";

import { useEffect, useState } from "react";
import PillNav from "../PillNav";
import { WA_LINK } from "@/lib/constant/constant";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 border-b py-3 transition-all duration-500 ease-out starting:opacity-0 sm:py-4 ${
        scrolled
          ? "border-white/30 bg-white/40 shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div
        className={`
        mx-auto flex max-w-7xl items-center justify-between gap-4 transition-all duration-500 ease-out starting:-translate-y-full ${
          scrolled ? "2xl:px-6 md:px-8 px-6" : "2xl:px-0 md:px-6 px-4"
        }`}
      >
        <Link
          href="/"
          className="text-lg font-semibold sm:text-xl 2xl:text-2xl"
        >
          Kang Sayoer
        </Link>
        <PillNav
          items={[
            {
              label: "Contact",
              href: `${WA_LINK}`,
            },
          ]}
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          surface="none"
          size="lg"
          bounce={0.3}
          stretch={0.5}
          collapse="never"
          highlightColor="#245b3a"
          theme="light"
          intro={false}
        />
      </div>
    </div>
  );
}
