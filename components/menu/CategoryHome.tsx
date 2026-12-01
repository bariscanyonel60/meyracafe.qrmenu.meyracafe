import { useState } from "react";
import Image from "next/image";
import { Category } from "@/types/menu";
import ProductImage from "./ProductImage";
import { Sparkles, ChevronRight, Coffee } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryHomeProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
  onViewAll: () => void;
}

export default function CategoryHome({
  categories,
  onSelectCategory,
  onViewAll,
}: CategoryHomeProps) {
  const [bannerImageAvailable, setBannerImageAvailable] = useState(true);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Quick Action Banner */}
      <div className="max-w-md mx-auto">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onViewAll}
          aria-label="Tüm Ürünler"
          className="relative isolate flex aspect-[3/1] min-h-[120px] w-full items-center justify-between overflow-hidden rounded-2xl border border-gold/40 bg-night-800 p-5 text-left shadow-lux transition-all hover:shadow-glow group"
        >
          {bannerImageAvailable && (
            <Image
              src="/images/tum-menu-banner-yilbasi.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 480px) 100vw, 448px"
              className="absolute inset-0 -z-20 object-cover"
              onError={() => setBannerImageAvailable(false)}
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-night-950/95 via-night-900/65 to-transparent"
          />
          <span className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 flex-shrink-0 text-gold-light" />
            <span className="flex flex-col">
              <span className="font-serif text-lg font-bold text-cream drop-shadow-sm transition-colors group-hover:text-gold-light sm:text-xl">
                Tüm Ürünler
              </span>
              <span className="font-display italic text-sm text-gold-light/90">Yılbaşı Menüsü</span>
            </span>
          </span>
          <ChevronRight className="h-5 w-5 flex-shrink-0 text-gold-light transition-all group-hover:translate-x-1" />
        </motion.button>
      </div>

      {/* Categories Grid */}
      <div>
        <div className="flex items-center justify-between mb-4 max-w-5xl mx-auto">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-cream flex items-center gap-2">
            <Coffee className="w-5 h-5 text-gold" />
            <span>Kategoriler</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => {
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => onSelectCategory(category.id)}
                className="group lux-card rounded-2xl overflow-hidden shadow-lux hover:shadow-glow transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Category Image */}
                <div className="relative w-full aspect-[4/3] bg-night-800 overflow-hidden">
                  <ProductImage
                    src={category.image}
                    alt={category.imageAlt ?? category.name}
                    sizes="(max-width: 640px) 50vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-900/70 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity" />
                </div>

                {/* Category Title & Action */}
                <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2 flex-grow border-t border-gold/15">
                  <h3 className="font-serif font-semibold text-sm sm:text-base text-cream group-hover:text-gold-light transition-colors">
                    {category.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full border border-gold/40 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-night-900 transition-colors flex-shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
