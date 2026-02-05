import { Pencil, Trash2 } from 'lucide-react';

import { Card } from '../Card';
import type { CheckboxItem } from '../../../types/checkbox';

interface CheckboxCardProps {
  checkbox: CheckboxItem;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CheckboxCard = ({
  checkbox,
  onToggle,
  onEdit,
  onDelete,
}: CheckboxCardProps) => {
  return (
    <Card className="group">
      <div className="flex items-center px-4 py-3">
        {/* Checkbox (always visible) */}
        <input
          type="checkbox"
          checked={checkbox.completed}
          onChange={() => onToggle(checkbox._id)}
          className="mr-3 h-4 w-4"
        />

        {/* Checkbox text */}
        <span
          className={`flex-1 text-sm ${checkbox.completed ? 'line-through text-muted-foreground' : ''
            }`}
        >
          {checkbox.title}
        </span>

        {/* Actions (only on hover) */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(checkbox._id)}
            className="text-gray-500 hover:text-gray-800"
          >
            <Pencil className="h-4 w-4 cursor-pointer" />
          </button>

          <button
            onClick={() => onDelete(checkbox._id)}
            className="text-gray-500 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4 cursor-pointer" />
          </button>
        </div>
      </div>
    </Card>
  );
};
