import { AlertTriangle, Plus } from 'lucide-react';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from './Dialog';
import { cn } from '../../../utils/cn';
import { Button } from '../Button';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  variant?: 'default' | 'create' | 'destructive';
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  variant = 'default',
}) => {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const isDestructive = variant === 'destructive';
  const isCreate = variant === 'create';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("sm:max-w-md", variant === 'create' && 'overflow-hidden max-h-none')}>
        <DialogHeader>
          <div className="flex items-center gap-3">
            {isCreate && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <Plus className="h-5 w-5 text-green-600" />
              </div>
            )}

            {isDestructive && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
            )}
            <DialogTitle className="text-left">{title}</DialogTitle>
          </div>
        </DialogHeader>

        <div className="mt-4">
          <p className="text-sm text-gray-600">{description}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mt-6">
          <Button
            variant={
              isDestructive
                ? 'destructive'
                : isCreate
                  ? 'green'
                  : 'default'
            }
            onClick={handleConfirm}
            className="flex-1 cursor-pointer"
          >
            {confirmText}
          </Button>
          <Button
            variant="outline"
            onClick={handleCancel}
            className="flex-1 cursor-pointer"
          >
            {cancelText}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
