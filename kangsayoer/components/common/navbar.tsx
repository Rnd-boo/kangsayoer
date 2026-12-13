"use client";

import { useEffect, useState } from "react";
import PillNav from "../PillNav";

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
      className={`sticky top-0 z-50 flex items-center justify-between border-b py-4 transition-all duration-500 ease-out starting:-translate-y-full starting:opacity-0 ${
        scrolled
          ? "border-white/30 bg-white/40 px-6 shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent px-4"
      }`}
    >
      <div>KangSayoer</div>
      <PillNav
        items={[{ label: "Contact", href: "/contact" }]}
        activeHref="/"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        surface="none"
        size="md"
        bounce={0.3}
        stretch={0.5}
        collapse="never"
        highlightColor="#245b3a"
        theme="light"
        intro={false}
      />
    </div>
  );
}
