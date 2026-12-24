import { FaInstagram } from "react-icons/fa6";
import { EMAIL, PHONE_DISPLAY, WA_LINK } from "@/lib/constant/constant";
import Link from "next/link";
import AuroraLazy from "@/components/common/aurora-lazy";

// Add Facebook / X back here once you have real account URLs.
const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/kang.sayoer",
    Icon: FaInstagram,
  },
];

const categories = [
  { href: "/product/vegetables", label: "Sayuran" },
  { href: "/product/fruit", label: "Buah" },
  { href: "/product/spices", label: "Rempah" },
  { href: "/product/proteins", label: "Lauk" },
  { href: "/product/oil", label: "Minyak & Saus" },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden px-6 pb-6 pt-24 text-foreground">
      <div className="pointer-events-none absolute inset-0">
        <AuroraLazy
          colorStops={["#245b3a", "#245b3a", "#245b3a"]}
          blend={0.3}
          height={0.9}
          speed={1.2}
          scale={0.2}
          amplitude={1}
          brightness={1.8}
          glow={1.15}
          direction="bottom"
          intro={false}
          lightMode
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-3xl">Kang Sayoer</p>
            <p className="mt-1 text-sm">
              Kebutuhan FnB segar, langsung ke tempat usaha Anda di Medan.
            </p>

            <div className="mt-5 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#245b3a]/40 transition hover:-translate-y-1 hover:bg-[#245b3a] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Kategori produk" className="md:justify-self-center">
            <p className="text-sm font-semibold">Produk Kami</p>
            <ul className="mt-2 space-y-1 text-sm">
              {categories.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-5 not-italic md:text-right">
            <div>
              <p className="text-sm">Ada pertanyaan atau masukan?</p>
              <a
                href={`mailto:${EMAIL}`}
                className="wrap-break-word text-lg hover:underline md:text-xl"
              >
                {EMAIL}
              </a>
            </div>
            <div>
              <p className="text-sm">Chat via WhatsApp</p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg hover:underline md:text-xl"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </address>
        </div>

        <p className="mt-10 border-t border-[#245b3a]/30 pt-4 text-center text-xs">
          © 2026 Kang Sayoer. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
