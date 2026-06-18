import { LayoutGrid } from "lucide-react";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelect,
}: CategoryFilterProps) {
  const allCategories = ["all", ...categories];

  const formatLabel = (cat: string) => {
    if (cat === "all") return "All";
    return cat
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div
      className="flex flex-wrap gap-2 items-center"
      role="tablist"
      aria-label="Filter by category"
      id="category-filter"
    >
      <LayoutGrid size={16} className="text-text-tertiary mr-1 hidden sm:block" />
      {allCategories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            id={`category-tab-${category.replace(/['\s]/g, "-")}`}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium
              transition-all duration-300 ease-out cursor-pointer
              border
              ${
                isActive
                  ? "bg-accent-primary text-white border-accent-primary shadow-lg shadow-accent-glow"
                  : "bg-surface-secondary text-text-secondary border-border-default hover:bg-surface-tertiary hover:text-text-primary hover:border-border-default/80"
              }
            `}
          >
            {formatLabel(category)}
          </button>
        );
      })}
    </div>
  );
}
