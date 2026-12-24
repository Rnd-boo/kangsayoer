"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { AuroraProps } from "@/components/Aurora";

// ssr: false is only allowed inside a Client Component, which is why this wrapper exists.
const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false });

export default function AuroraLazy(props: AuroraProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip the animated background for people who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only download and start Aurora once the footer is close to the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {show && <Aurora {...props} />}
    </div>
  );
}
