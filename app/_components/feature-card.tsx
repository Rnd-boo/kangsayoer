import BorderGlow from "@/components/BorderGlow";
import { BadgeExclamationPoint, Sprout, TruckElectric } from "lucide-react";

const features = [
  {
    Icon: Sprout,
    title: "Kesegaran Terjaga",
    body: "Kami memilah sayuran segar dan berkualitas dengan cermat untuk menjaga standar bahan baku dan kualitas sajian bisnis Anda.",
  },
  {
    Icon: TruckElectric,
    title: "Siap Antar ke Lokasi",
    body: "Siap mengantarkan kebutuhan bahan baku Anda ke berbagai wilayah di Kota Medan, sehingga pasokan bisnis tetap terpenuhi dengan praktis.",
  },
  {
    Icon: BadgeExclamationPoint,
    title: "Melayani Pesanan Mendesak",
    body: "Ada kebutuhan bahan baku mendadak? Kami siap membantu memenuhi pesanan mendesak agar operasional bisnis Anda tetap berjalan.",
  },
];

export default function FeatureCard() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 lg:px-8 lg:flex-row overflow-x-clip xl:overflow-visible px-6">
      {features.map(({ Icon, title, body }) => (
        <BorderGlow
          key={title}
          className="w-full"
          edgeSensitivity={25}
          glowColor="144 43.3 24.9"
          backgroundColor="#f7f5eb"
          borderRadius={28}
          glowRadius={40}
          glowIntensity={1}
          coneSpread={25}
          animated={false}
          colors={["#F7F5EB", "#EAF0E6", "#245B3A"]}
        >
          <div className="p-6 sm:p-8">
            <Icon />
            <h2 className="py-2 text-lg font-bold">{title}</h2>
            <p className="text-sm font-extralight">{body}</p>
          </div>
        </BorderGlow>
      ))}
    </div>
  );
}
