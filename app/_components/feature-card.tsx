import BorderGlow from "@/components/BorderGlow";
import { BadgeExclamationPoint, Sprout, TruckElectric } from "lucide-react";

export default function FeatureCard() {
  return (
    <div className="px-4 flex md:flex-row flex-col gap-2">
      <BorderGlow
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
        <div style={{ padding: "2em" }}>
          <Sprout />
          <h2 className="text-lg py-2 font-bold">Kesegaran Terjaga</h2>
          <p className="text-sm font-extralight">
            Kami menyediakan sayuran segar dan berkualitas yang dipilih dengan
            cermat untuk menjaga standar bahan baku dan kualitas sajian bisnis
            Anda.
          </p>
        </div>
      </BorderGlow>
      <BorderGlow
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
        <div style={{ padding: "2em" }}>
          <TruckElectric />
          <h2 className="text-lg py-2 font-bold">Siap Antar ke Lokasi</h2>
          <p className="text-sm font-extralight">
            Siap mengantarkan kebutuhan bahan baku Anda ke berbagai wilayah di
            Kota Medan, sehingga pasokan bisnis tetap terpenuhi dengan praktis.
          </p>
        </div>
      </BorderGlow>
      <BorderGlow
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
        <div style={{ padding: "2em" }}>
          <BadgeExclamationPoint />
          <h2 className="text-lg py-2 font-bold">Melayani Pesanan Mendesak</h2>
          <p className="text-sm font-extralight">
            Ada kebutuhan bahan baku mendadak? Kami siap membantu memenuhi
            pesanan mendesak agar operasional bisnis Anda tetap berjalan.
          </p>
        </div>
      </BorderGlow>
    </div>
  );
}
