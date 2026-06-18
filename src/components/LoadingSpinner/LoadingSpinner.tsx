export function LoadingSpinner() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      aria-label="Loading products"
      id="loading-skeleton"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="flex flex-col rounded-2xl overflow-hidden
            bg-surface-secondary border border-border-default"
        >
          {/* Image skeleton */}
          <div className="skeleton h-56 rounded-none" />

          {/* Content skeleton */}
          <div className="p-5 flex flex-col gap-3">
            {/* Title */}
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-3/4" />

            {/* Rating */}
            <div className="skeleton h-3 w-24 mt-1" />

            {/* Spacer */}
            <div className="flex-1 min-h-6" />

            {/* Price + Button */}
            <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
              <div className="skeleton h-6 w-16" />
              <div className="skeleton h-10 w-20 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
