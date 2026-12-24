import Image from "next/image";
import LogoWave from "./_components/logo-wave";
import ScrollReveal from "@/components/ScrollReveal";
import FeatureCard from "./_components/feature-card";
import { AccordionDemo } from "./_components/faq";
import ProductSection from "./_components/product";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kang Sayoer",
  url: "https://kangsayoer.com",
  email: "cs@kangsayoer.com",
  telephone: "+6287868470260",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Berjaya Komplek Cemara Asri",
    addressLocality: "Medan",
    addressRegion: "Sumatera Utara",
    postalCode: "20221", // your real postal code
    addressCountry: "ID",
  },
  areaServed: { "@type": "City", name: "Medan" },
  sameAs: ["https://instagram.com/kang.sayoer"],
};
export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="grid items-center gap-6 mt-6 md:mt-8 md:grid-cols-2">
        <div className="xl:pl-40 2xl:pl-48 px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-4xl lg:text-6xl 2xl:text-7xl text-primary font-extrabold transition-all duration-600 ease-out starting:-translate-x-24 starting:opacity-0 font-heading">
            Semua Kebutuhan FnB <br /> Satu Mitra
          </h1>
          <p className="mt-3 text-sm sm:text-base md:text-sm lg:text-lg 2xl:text-2xl font-semibold transition-all duration-900 ease-out starting:-translate-x-24 starting:opacity-0 font-body">
            Menyediakan sayur berkualitas hingga kebutuhan operasional untuk
            berbagai bisnis kuliner anda.
          </p>
        </div>
        <Image
          src="/heroImage.webp"
          alt="food-resources"
          width={1210}
          height={833}
          className="h-auto w-full"
          draggable={false}
          preload
        />
      </div>
      <div className="2xl:pl-32 pl-4 sm:pl-6">
        <div className="w-full bg-[#7db28f]/50 rounded-l-full min-h-fit overflow-hidden">
          <LogoWave />
        </div>
      </div>
      <div className="mt-16 px-4 sm:px-6 xl:mt-20 2xl:mt-36 xl:max-w-6xl mx-auto">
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
      <div className="mb-16 mt-2 flex justify-center sm:mb-20">
        <ProductSection />
      </div>
      <h3 className="mb-4 px-4 text-center text-2xl font-semibold sm:text-3xl font-heading">
        Kenapa <span className="text-primary">Kang Sayoer?</span>
      </h3>
      <FeatureCard />
      <AccordionDemo />
    </div>
  );
}
