import { Cormorant_Garamond } from "next/font/google";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import Aurora from "@/components/Aurora";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600"] });

const EMAIL = "cs@kangsayoer.com";
const WHATSAPP = "6281234567890";
const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  "Hello KangSayoer, I want to order vegetables.",
)}`;

const socials = [
  { label: "Instagram", href: "https://instagram.com/", Icon: FaInstagram },
  { label: "Facebook", href: "https://facebook.com/", Icon: FaFacebookF },
  { label: "X", href: "https://x.com/", Icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pb-6 pt-24 text-foreground">
      <div className="pointer-events-none absolute inset-0">
        <Aurora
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
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div>
            <p className={`${serif.className} text-3xl`}>KangSayoer</p>
            <p className="mt-1 text-sm">
              Fresh vegetables, straight to your door.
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

          <address className="space-y-5 not-italic sm:text-right">
            <div>
              <p className="text-sm">Have a question or feedback?</p>
              <a
                href={`mailto:${EMAIL}`}
                className={`${serif.className} break-words text-xl hover:underline sm:text-2xl`}
              >
                {EMAIL}
              </a>
            </div>
            <div>
              <p className="text-sm">Chat with us on WhatsApp</p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`${serif.className} text-xl hover:underline sm:text-2xl`}
              >
                +62 812 3456 7890
              </a>
            </div>
          </address>
        </div>

        <p className="mt-10 border-t border-[#245b3a]/30 pt-4 text-center text-xs">
          © 2026 KangSayoer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
