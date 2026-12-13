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
    <div
      className="w-full bg-[#7db28f]/50 rounded-l-full ml-2 py-2 min-h-20
    "
    >
      <LogoLoop
        logos={imageLogos}
        layout="wave"
        bend={0.5}
        magnify={0}
        labels="none"
        muted={0.7}
        speed={40}
        gap={36}
      />
    </div>
  );
}
