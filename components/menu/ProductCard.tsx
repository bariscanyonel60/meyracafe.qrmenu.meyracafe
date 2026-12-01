import { Product } from "@/types/menu";
import ProductImage from "./ProductImage";
import { formatPrice } from "@/lib/format";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onOpenDetails,
}: ProductCardProps) {
  const variants = product.variants;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      onClick={() => onOpenDetails(product)}
      className="group lux-card rounded-2xl p-3 sm:p-4 shadow-lux hover:shadow-glow transition-all duration-300 flex flex-row sm:flex-col justify-between cursor-pointer relative overflow-hidden"
    >
      <div className="flex sm:flex-col w-full gap-3.5 sm:gap-4 items-center sm:items-stretch">
        <div className="relative w-[104px] h-[104px] sm:w-full sm:aspect-[4/3] flex-shrink-0 rounded-xl overflow-hidden bg-night-800 ring-1 ring-gold/25">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(max-width: 640px) 120px, 400px"
          />
        </div>

        <div className="flex flex-col justify-between flex-grow min-w-0">
          <div>
            <div className="mb-1">
              <span className="text-[10px] font-medium text-gold uppercase tracking-[0.18em]">
                {product.categoryName}
              </span>
            </div>

            <h3 className="font-serif font-semibold text-base sm:text-lg text-cream group-hover:text-gold-light transition-colors line-clamp-2">
              {product.name}
            </h3>
          </div>

          <div className="mt-3 flex flex-col gap-1 pt-2 border-t border-gold/20">
            {variants.length === 1 ? (
              <span className="font-serif font-bold text-base sm:text-lg text-gold-light">
                {formatPrice(variants[0].price)}
              </span>
            ) : (
              variants.map((variant) => (
                <div
                  key={variant.label}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="text-cream-muted">{variant.label}</span>
                  <span className="font-serif font-bold text-gold-light">
                    {formatPrice(variant.price)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
