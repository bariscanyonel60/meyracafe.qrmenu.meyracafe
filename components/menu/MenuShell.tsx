"use client";

import { useState, useMemo } from "react";
import { MenuData, Product } from "@/types/menu";
import CategoryHome from "./CategoryHome";
import CategoryNav from "./CategoryNav";
import SearchBar from "./SearchBar";
import ProductCard from "./ProductCard";
import ProductDialog from "./ProductDialog";
import EmptyState from "./EmptyState";
import { matchProduct } from "@/lib/search";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuShellProps {
  data: MenuData;
}

export default function MenuShell({ data }: MenuShellProps) {
  const [currentView, setCurrentView] = useState<"categories" | "products">("categories");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Handle selecting a category from home grid
  const handleSelectCategoryFromHome = (catId: string) => {
    setActiveCategory(catId);
    setSearchQuery("");
    setCurrentView("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle selecting tab from category nav
  const handleSelectTab = (tabId: string) => {
    setActiveCategory(tabId);
    setSearchQuery("");
  };

  // Back to categories home
  const handleBackToCategories = () => {
    setCurrentView("categories");
    setActiveCategory("all");
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    return data.products.filter((product) => {
      if (searchQuery.trim()) {
        const matchesName = matchProduct(product.name, searchQuery);
        const matchesCategory = matchProduct(product.categoryName, searchQuery);
        return matchesName || matchesCategory;
      }

      if (activeCategory !== "all" && currentView === "products") {
        const listedInSection =
          product.category === activeCategory || product.alsoIn?.includes(activeCategory);
        if (!listedInSection) return false;
      }

      return true;
    });
  }, [data.products, activeCategory, searchQuery, currentView]);

  // Current category name for header
  const currentCategoryName = useMemo(() => {
    if (searchQuery.trim()) return `"${searchQuery}" için arama sonuçları`;
    if (activeCategory === "all") return "Tüm Ürünler";
    const cat = data.categories.find((c) => c.id === activeCategory);
    return cat ? cat.name : "Menü";
  }, [activeCategory, data.categories, searchQuery]);

  const productForSection = (product: Product): Product => {
    if (searchQuery.trim() || activeCategory === "all" || product.category === activeCategory) {
      return product;
    }
    const section = data.categories.find((category) => category.id === activeCategory);
    if (!section) return product;
    return { ...product, category: section.id, categoryName: section.name };
  };

  return (
    <div className="min-h-screen pb-16 flex flex-col">
      {/* Search Header section */}
      <div className="bg-night-900/85 backdrop-blur-xl border-y border-gold/20 py-3.5 px-4 sm:px-6 shadow-lux sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          {currentView !== "categories" && !searchQuery && (
            <button
              onClick={handleBackToCategories}
              aria-label="Kategorilere Dön"
              className="p-2.5 rounded-full bg-night-700 border border-gold/30 hover:bg-night-600 transition-colors flex items-center justify-center flex-shrink-0 min-w-[44px] min-h-[44px]"
            >
              <ArrowLeft className="w-5 h-5 text-gold-light" />
            </button>
          )}
          <div className="flex-grow">
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                if (val.trim() && currentView === "categories") {
                  setCurrentView("products");
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Content Area with AnimatePresence */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {currentView === "categories" && !searchQuery.trim() ? (
            <motion.div
              key="categories-home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              <CategoryHome
                categories={data.categories}
                onSelectCategory={handleSelectCategoryFromHome}
                onViewAll={() => {
                  setActiveCategory("all");
                  setCurrentView("products");
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="product-catalog"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <CategoryNav
                categories={data.categories}
                activeCategory={activeCategory}
                onSelectCategory={handleSelectTab}
              />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      onClick={handleBackToCategories}
                      className="text-xs font-semibold flex items-center gap-1 bg-night-700/70 px-3 py-1.5 rounded-full border border-gold/30 hover:border-gold/60 transition-colors flex-shrink-0"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-gold" />
                      <span className="text-cream">Kategoriler</span>
                    </button>
                    <h2 className="font-serif font-bold text-xl sm:text-2xl text-cream truncate">
                      {currentCategoryName}
                    </h2>
                  </div>
                  <span className="text-[11px] text-gold font-medium tracking-wider uppercase flex-shrink-0 ml-2">
                    {filteredProducts.length} ürün
                  </span>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {filteredProducts.map((product) => {
                      const listedProduct = productForSection(product);
                      return (
                        <ProductCard
                          key={product.id}
                          product={listedProduct}
                          onOpenDetails={(p) => setActiveProduct(p)}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <EmptyState
                    title="Ürün bulunamadı"
                    description="Arama kriterlerinize veya seçtiğiniz kategoriye uygun ürün bulunamadı."
                    onReset={handleBackToCategories}
                    resetLabel="Kategorilere Dön"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Detail Modal / Bottom Sheet */}
      <ProductDialog
        product={activeProduct}
        isOpen={!!activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
