"use client";

import BounceCards from "@/components/BounceCards";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const images = [
  {
    src: "/Pluginicon-5.png",
    alt: "Plugin 5",
    label: "Buah",
    href: "#",
    // href: "/product/fruit",
  },
  {
    src: "/Pluginicon-2.png",
    alt: "Plugin 2",
    label: "Minyak & Saus",
    href: "#",
    // href: "/product/oil",
  },
  {
    src: "/Pluginicon-4.png",
    alt: "Plugin 4",
    label: "Rempah",
    href: "#",
    // href: "/product/spices",
  },
  {
    src: "/Pluginicon-3.png",
    alt: "Plugin 3",
    label: "Lauk",
    href: "#",
    // href: "/product/proteins",
  },

  {
    src: "/Pluginicon-1.png",
    alt: "Plugin 1",
    label: "Sayuran",
    href: "#",
    // href: "/product/vegetables",
  },
];

const BASE_CARD_SIZE = 200;
const BASE_SPREAD = 150;
const BASE_CONTAINER_HEIGHT = 320;
const BASE_CONTAINER_WIDTH = (images.length - 1) * BASE_SPREAD + BASE_CARD_SIZE;

export default function ProductSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => setContainerWidth(container.clientWidth);
    update();
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0)
        setContainerWidth(entry.contentRect.width);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // shortcut: 320px default avoids first-paint overflow on mobile; ResizeObserver corrects on mount.
  const width = containerWidth ?? 320;
  const scale = Math.min(width / BASE_CONTAINER_WIDTH, 1);

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full max-w-200  px-4 sm:px-6 md:px-8 lg:px-0"
    >
      <BounceCards
        images={images}
        containerWidth={width}
        containerHeight={BASE_CONTAINER_HEIGHT * scale}
        cardSize={BASE_CARD_SIZE * scale}
        spread={BASE_SPREAD * scale}
        rotation={10}
        arc={0}
        pushDistance={80 * scale}
        hoverScale={1.06}
        bounciness={0.6}
        animationDelay={0.5}
        animationStagger={0.06}
        borderWidth={5}
        borderColor="#7db28f"
        radius={25}
        shadow
        enableHover
        onCardClick={(index) => router.push(images[index].href)}
      />
    </div>
  );
}
