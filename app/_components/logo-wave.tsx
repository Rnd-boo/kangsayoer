import LogoLoop from "@/components/LogoLoop";

const imageLogos = [
  {
    src: "/Burger.jfif",
    alt: "Company 1",
  },
  {
    src: "/Louis_Vuitton-Logo.wine.svg",
    alt: "Company 2",
  },
  {
    src: "/McDonald's_Golden_Arches.svg.webp",
    alt: "Company 3",
  },
  {
    src: "/Pizza-Hut-Symbol.png",
    alt: "Company 4",
  },
  {
    src: "/pngtree-taco-logo-design-for-fast-food-branding-png-image_15869494.png",
    alt: "Company 5",
  },
];

export default function LogoWave() {
  return (
    <LogoLoop
      logos={imageLogos}
      layout="line"
      bend={0.5}
      magnify={0.6}
      labels="none"
      muted={0.5}
      speed={60}
      logoHeight="clamp(36px, 6vw, 60px)"
      gap="clamp(16px, 4vw, 40px)"
    />
  );
}
