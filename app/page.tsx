import { getMenuData } from "@/lib/menu";
import MenuShell from "@/components/menu/MenuShell";
import WelcomeIntro from "@/components/welcome/WelcomeIntro";
import Snowfall from "@/components/festive/Snowfall";
import Image from "next/image";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

const GARLAND = Array.from({ length: 13 }, (_, i) => i);

export default function Home() {
  const data = getMenuData();

  return (
    <>
      <WelcomeIntro />
      <Snowfall />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Brand Header with Logo */}
        <header className="relative overflow-hidden pt-6 pb-7 px-4 sm:px-8 sm:pt-8 text-center">
          {/* Garland lights */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-6">
            <svg className="absolute inset-x-0 top-0 h-6 w-full" preserveAspectRatio="none" viewBox="0 0 100 10">
              <path d="M0 1 Q 8.33 9 16.66 1 T 33.33 1 T 50 1 T 66.66 1 T 83.33 1 T 100 1" fill="none" stroke="rgba(201,169,110,0.35)" strokeWidth="0.3" />
            </svg>
            <div className="absolute inset-x-0 top-0 flex justify-between px-[3%]">
              {GARLAND.map((i) => (
                <span
                  key={i}
                  className="twinkle mt-[6px] block h-1.5 w-1.5 rounded-full bg-gold-light shadow-[0_0_8px_2px_rgba(232,213,168,0.55)]"
                  style={{
                    animationDelay: `${(i % 4) * 0.6}s`,
                    marginTop: i % 2 === 0 ? 4 : 14,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto flex flex-col items-center justify-center">
            {/* Logo medallion — logo file itself is unchanged */}
            <div className="relative mt-3 mb-4 rounded-full p-[3px] bg-gradient-to-b from-gold-light via-gold to-gold-deep shadow-[0_18px_50px_-12px_rgba(201,169,110,0.45)]">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white overflow-hidden">
                <Image
                  src="/images/logo/Meyra_Cafe_Orijinal_Logo.png"
                  alt="Meyra Cafe Logo"
                  fill
                  sizes="(max-width: 640px) 144px, 176px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <h1 className="font-serif font-bold text-[1.7rem] sm:text-4xl text-cream tracking-[0.06em] mb-1">
              {data.brand}
            </h1>
            <p className="text-[10px] sm:text-xs text-cream-muted font-medium tracking-[0.32em] uppercase">
              Kahve · Tatlı · Keyifli Molalar
            </p>

            <div className="gold-divider mt-5 w-full max-w-xs">
              <span className="font-display italic text-lg sm:text-xl text-gold-light whitespace-nowrap">
                Mutlu Yıllar 2027
              </span>
            </div>
          </div>
        </header>

        {/* Menu Content Shell */}
        <div className="flex-grow">
          <MenuShell data={data} />
        </div>

        {/* Footer */}
        <footer className="border-t border-gold/20 bg-night-950/60 py-7 px-4 text-center text-xs text-cream-muted">
          <p className="font-display italic text-base text-gold-light mb-2">
            Yeni yılda da kendinize güzel anlar ayırın.
          </p>
          <p>© {new Date().getFullYear()} {data.brand}. Tüm hakları saklıdır. Görseller temsilidir.</p>
          <a
            href="https://bariscanyonel.com"
            className="mt-3 inline-block font-medium tracking-wide text-cream hover:text-gold-light"
          >
            Media : BCY DİJİTAL
          </a>
        </footer>
      </div>
    </>
  );
}
