import { SearchX } from "lucide-react";

interface EmptyStateProps {
  searchQuery: string;
  activeCategory: string;
}

export function EmptyState({ searchQuery, activeCategory }: EmptyStateProps) {
  const hasSearch = searchQuery.trim().length > 0;
  const hasCategory = activeCategory !== "all";

  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-6"
      id="empty-state"
    >
      <div
        className="w-20 h-20 rounded-2xl bg-surface-tertiary border border-border-default
          flex items-center justify-center"
      >
        <SearchX size={36} className="text-text-tertiary" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold text-text-primary">
          No products found
        </h2>
        <p className="text-sm text-text-secondary max-w-md">
          {hasSearch && hasCategory
            ? `No results for "${searchQuery}" in this category.`
            : hasSearch
              ? `No results for "${searchQuery}". Try a different search term.`
              : hasCategory
                ? "No products in this category yet."
                : "No products available at the moment."}
        </p>
      </div>
    </div>
  );
}
