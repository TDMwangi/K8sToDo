import { AlertTriangle, X, RefreshCw } from 'lucide-react';

import { Button } from '../Button';

interface ErrorNotificationProps {
  error: string | null;
  onDismiss: () => void;
  onRetry?: () => void;
  autoHide?: boolean;
  duration?: number;
}

export const ErrorNotification: React.FC<ErrorNotificationProps> = ({
  error,
  onDismiss,
  onRetry,
  autoHide = false, // Errors should not auto-hide by default
  duration = 5000, // Longer duration for errors
}) => {
  if (!error) return null;

  // Auto-hide after specified duration (only if autoHide is true)
  if (autoHide) {
    setTimeout(() => {
      onDismiss();
    }, duration);
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md w-full mx-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg">
        <div className="flex items-start">
          <div className="shrink-0">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-red-800">Error</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
            {onRetry && (
              <div className="mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onRetry}
                  className="text-red-800 border-red-300 hover:bg-red-100"
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Retry
                </Button>
              </div>
            )}
          </div>
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <Button
                size="sm"
                variant="ghost"
                onClick={onDismiss}
                className="h-6 w-6 p-0 text-red-400 hover:text-red-600 hover:bg-red-100"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
