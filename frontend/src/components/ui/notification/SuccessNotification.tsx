import { CheckCircle, X } from 'lucide-react';

import { Button } from '../Button';

interface SuccessNotificationProps {
  message: string | null;
  onDismiss: () => void;
  autoHide?: boolean;
  duration?: number;
}

export const SuccessNotification: React.FC<SuccessNotificationProps> = ({
  message,
  onDismiss,
  autoHide = true,
  duration = 3000,
}) => {
  if (!message) return null;

  // Auto-hide after specified duration
  if (autoHide) {
    setTimeout(() => {
      onDismiss();
    }, duration);
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md w-full mx-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg">
        <div className="flex items-start">
          <div className="shrink-0">
            <CheckCircle className="h-5 w-5 text-green-400" />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-green-800">Success</p>
            <p className="text-sm text-green-700 mt-1">{message}</p>
          </div>
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <Button
                size="sm"
                variant="ghost"
                onClick={onDismiss}
                className="h-6 w-6 p-0 text-green-400 hover:text-green-600 hover:bg-green-100"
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
