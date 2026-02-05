import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './Dialog';
import { Button } from '../Button';
import { cn } from '../../../utils/cn';

interface FormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  title: string;
  description?: string;

  submitText?: string;
  cancelText?: string;

  onSubmit: () => void;
  onCancel?: () => void;

  isSubmitting?: boolean;
  children: ReactNode;

  icon?: LucideIcon;
  iconClassName?: string;
  iconBgClassName?: string;
}

export const FormDialog: React.FC<FormDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  submitText = 'Save',
  cancelText = 'Cancel',
  onSubmit,
  onCancel,
  isSubmitting = false,
  children,
  icon: Icon,
  iconClassName = 'text-blue-600',
  iconBgClassName = 'bg-blue-100',
}) => {
  const handleCancel = () => {
    onCancel?.();
    onOpenChange(false);
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn('sm:max-w-md overflow-hidden max-h-none')}>
        <DialogHeader>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", iconBgClassName)}>
                <Icon className={cn("h-5 w-5", iconClassName)} />
              </div>
            )}
            <DialogTitle className="text-left">{title}</DialogTitle>
          </div>
        </DialogHeader>

        {description && (
          <div className="mt-4">
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        )}

        <div className="mt-4 space-y-4">
          {children}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mt-6">
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 cursor-pointer"
          >
            {submitText}
          </Button>

          <Button
            variant="outline"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="flex-1 cursor-pointer"
          >
            {cancelText}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
