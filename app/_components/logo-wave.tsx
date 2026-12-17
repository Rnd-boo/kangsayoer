import LogoLoop from "@/components/LogoLoop";

const imageLogos = [
  {
    src: "/yimayila.png",
    alt: "Company 1",
  },
  {
    src: "/riccijpg.jpg",
    alt: "Company 2",
  },
  {
    src: "/magal.png",
    alt: "Company 3",
  },
  {
    src: "/kinta.jpg",
    alt: "Company 4",
  },
  {
    src: "/bakmi.jpg",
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
      logoHeight="clamp(36px, 6vw, 70px)"
      gap="clamp(16px, 4vw, 70px)"
    />
  );
}
