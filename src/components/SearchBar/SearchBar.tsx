import { Search, X } from "lucide-react";
import { useRef } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-md group" id="search-bar">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search
          size={18}
          className="text-text-tertiary transition-colors duration-200 group-focus-within:text-accent-primary"
        />
      </div>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        id="search-input"
        className="w-full py-3 pl-11 pr-10 rounded-xl
          bg-surface-secondary border border-border-default
          text-text-primary placeholder:text-text-tertiary
          outline-none
          transition-all duration-300 ease-out
          focus:border-accent-primary focus:ring-2 focus:ring-accent-glow
          hover:border-border-default/80 hover:bg-surface-tertiary/50
          text-sm font-medium"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 flex items-center pr-4
            text-text-tertiary hover:text-text-primary
            transition-colors duration-200 cursor-pointer"
          aria-label="Clear search"
          id="search-clear-btn"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
