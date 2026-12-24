import LogoLoop from "@/components/LogoLoop";

const imageLogos = [
  {
    src: "/yimayila.png",
    alt: "YimaYila",
  },
  {
    src: "/riccijpg.jpg",
    alt: "Ricci Cafe",
  },
  {
    src: "/magal.png",
    alt: "Magal Korean BBQ",
  },
  {
    src: "/kinta.jpg",
    alt: "Warung Kinta",
  },
  {
    src: "/bakmi.jpg",
    alt: "Bakmi Kho",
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
      logoHeight="clamp(36px, 6vw, 70px)"
      gap="clamp(16px, 4vw, 70px)"
    />
  );
}
