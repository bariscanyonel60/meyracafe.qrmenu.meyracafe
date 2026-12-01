import { useRef, useEffect } from "react";
import { Category } from "@/types/menu";
import { Sparkles, LucideIcon } from "lucide-react";

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

interface TabItem {
  id: string;
  name: string;
  icon?: LucideIcon;
}

export default function CategoryNav({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const allTabs: TabItem[] = [
    { id: "all", name: "Tümü", icon: Sparkles },
    ...categories,
  ];

  useEffect(() => {
    if (!scrollRef.current) return;
    const activeBtn = scrollRef.current.querySelector(`[data-category="${activeCategory}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-[79px] z-30 bg-night-900/80 backdrop-blur-xl border-b border-gold/15 py-3">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:px-6 max-w-7xl mx-auto"
      >
        {allTabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              data-category={tab.id}
              onClick={() => onSelectCategory(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[40px] flex-shrink-0 ${
                isActive
                  ? "bg-gradient-to-b from-gold-light to-gold text-night-900 shadow-glow font-semibold border border-gold-light"
                  : "bg-night-800/70 text-cream border border-gold/25 hover:border-gold/50"
              }`}
            >
              {Icon && <Icon className={`w-3.5 h-3.5 ${isActive ? "text-night-900" : "text-gold"}`} />}
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
