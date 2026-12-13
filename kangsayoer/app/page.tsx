import Image from "next/image";
import LogoWave from "./_components/logo-wave";
import ScrollReveal from "@/components/ScrollReveal";
import FeatureCard from "./_components/feature-card";
import { AccordionDemo } from "./_components/faq";
import Footer from "./_components/footer";

export default function Home() {
  return (
    <div>
      <div className="grid md:grid-cols-2 mt-8">
        <div className="px-4 ">
          <h1 className="text-5xl text-primary font-bold transition-all duration-600 ease-out starting:-translate-x-24 starting:opacity-0">
            Semua Kebutuhan FnB <br /> Satu Mitra
          </h1>
          <p className="text-sm mt-3 font-semibold transition-all duration-900 ease-out starting:-translate-x-24 starting:opacity-0">
            Menyediakan sayur berkualitas hingga kebutuhan operasional untuk
            berbagai bisnis kuliner anda.
          </p>
        </div>
        <div className="relative">
          <Image
            src="/backg.webp"
            alt="food-resources"
            width="1280"
            height="768"
            className="right-0 bottom-40"
          />
        </div>
      </div>
      <LogoWave />
      <div className="my-16 px-6">
        <ScrollReveal
          highlightColor="#245b3a"
          mode="scrub"
          splitBy="words"
          effect="fade"
          stagger={0.2}
          duration={1}
          smoothing={0}
          baseOpacity={0.15}
          baseRotation={0}
          baseOffset={0}
          enableBlur={false}
          blurStrength={4}
        >
          Kami menawarkan produk segar berkualitas untuk memastikan setiap
          kebutuhan bisnis Anda terpenuhi dengan baik.
        </ScrollReveal>
      </div>
      <FeatureCard />
      <AccordionDemo />
      <Footer />
    </div>
  );
}
