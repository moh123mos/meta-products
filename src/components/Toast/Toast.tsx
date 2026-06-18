import { useState, useEffect, useCallback } from "react";
import { Check, X } from "lucide-react";
import type { Product } from "../../types/product";

interface Toast {
  id: number;
  product: Product;
  exiting: boolean;
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((product: Product) => {
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-2), { id, product, exiting: false }]);

    // Auto-dismiss after 2.5s
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 250);
    }, 2500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 250);
  }, []);

  // Expose addToast globally for simplicity
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__addToast = addToast;
    return () => {
      delete (window as unknown as Record<string, unknown>).__addToast;
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-xs w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            flex items-center gap-3 p-4 rounded-xl
            bg-surface-elevated border border-border-default
            shadow-2xl backdrop-blur-sm
            ${toast.exiting ? "toast-exit" : "toast-enter"}
          `}
        >
          <div className="w-8 h-8 rounded-lg bg-success/15 flex items-center justify-center shrink-0">
            <Check size={16} className="text-success" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-text-primary truncate">
              Added to cart
            </p>
            <p className="text-[11px] text-text-secondary truncate">
              {toast.product.title}
            </p>
          </div>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-text-tertiary hover:text-text-primary transition-colors shrink-0 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

// Helper to trigger toast from anywhere
export function triggerToast(product: Product) {
  const addToast = (window as unknown as Record<string, unknown>).__addToast as
    | ((product: Product) => void)
    | undefined;
  if (addToast) {
    addToast(product);
  }
}
