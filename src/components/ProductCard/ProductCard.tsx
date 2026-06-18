import { memo } from "react";
import { Star, ShoppingCart } from "lucide-react";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = memo(function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const renderStars = (rate: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={12}
        className={
          i < Math.round(rate)
            ? "fill-warning text-warning"
            : "fill-none text-text-tertiary"
        }
      />
    ));
  };

  return (
    <article
      className="group relative flex flex-col rounded-2xl
        bg-surface-secondary border border-border-default
        overflow-hidden
        transition-all duration-300 ease-out
        hover:border-accent-primary/50 hover:shadow-xl hover:shadow-accent-glow/10
        hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-white p-6 flex items-center justify-center h-56">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="max-h-full max-w-full object-contain
            transition-transform duration-500 ease-out
            group-hover:scale-110"
        />
        {/* Category Badge */}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full
            bg-surface-primary/80 backdrop-blur-sm
            text-[10px] font-semibold uppercase tracking-wider
            text-text-secondary border border-border-subtle"
        >
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h2
          className="text-sm font-semibold text-text-primary leading-snug
            line-clamp-2 min-h-10"
        >
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {renderStars(product.rating.rate)}
          </div>
          <span className="text-xs text-text-tertiary">
            ({product.rating.count})
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-text-primary">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            id={`add-to-cart-${product.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl
              bg-accent-primary text-white text-xs font-semibold
              transition-all duration-300 ease-out cursor-pointer
              hover:bg-accent-secondary hover:shadow-lg hover:shadow-accent-glow
              active:scale-95"
          >
            <ShoppingCart size={14} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
});
