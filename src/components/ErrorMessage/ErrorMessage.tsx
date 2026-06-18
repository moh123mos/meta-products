import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-6"
      id="error-message"
    >
      <div
        className="w-20 h-20 rounded-2xl bg-error/10 border border-error/20
          flex items-center justify-center"
      >
        <AlertTriangle size={36} className="text-error" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold text-text-primary">
          Something went wrong
        </h2>
        <p className="text-sm text-text-secondary max-w-md">{message}</p>
      </div>
      <button
        onClick={onRetry}
        id="retry-btn"
        className="flex items-center gap-2 px-6 py-3 rounded-xl
          bg-accent-primary text-white text-sm font-semibold
          transition-all duration-300 ease-out cursor-pointer
          hover:bg-accent-secondary hover:shadow-lg hover:shadow-accent-glow
          active:scale-95"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}
