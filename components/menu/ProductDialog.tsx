import { useEffect, useRef } from "react";
import { Product } from "@/types/menu";
import ProductImage from "./ProductImage";
import { formatPrice } from "@/lib/format";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductDialogProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductDialog({
  product,
  isOpen,
  onClose,
}: ProductDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const variants = product.variants;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-night-950/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="relative w-full sm:max-w-lg bg-night-800 border-t sm:border border-gold/30 rounded-t-3xl sm:rounded-3xl shadow-lux overflow-hidden max-h-[90vh] sm:max-h-[85vh] flex flex-col z-10"
        >
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Kapat"
              className="p-2.5 rounded-full bg-night-900/80 backdrop-blur-md text-gold-light border border-gold/40 shadow-md hover:bg-night-900 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full aspect-[4/3] bg-night-900">
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              sizes="(max-width: 640px) 100vw, 500px"
              priority
            />
          </div>

          <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto space-y-4">
            <div>
              <span className="text-[11px] font-medium text-gold uppercase tracking-[0.2em] block mb-1">
                {product.categoryName}
              </span>
              <h2 id="modal-product-title" className="font-serif font-bold text-2xl text-cream">
                {product.name}
              </h2>
            </div>

            <div className="space-y-2 pt-3 border-t border-gold/25">
              {variants.length === 1 ? (
                <div>
                  <span className="text-xs text-cream-muted block">Fiyat</span>
                  <span className="font-serif font-bold text-2xl text-gold-light">
                    {formatPrice(variants[0].price)}
                  </span>
                </div>
              ) : (
                variants.map((variant) => (
                  <div
                    key={variant.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-sm text-cream-muted">{variant.label}</span>
                    <span className="font-serif font-bold text-xl text-gold-light">
                      {formatPrice(variant.price)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
