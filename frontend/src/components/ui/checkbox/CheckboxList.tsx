import { CheckboxCard } from './CheckboxCard';
import type { CheckboxItem } from '../../../types/checkbox';

interface CheckboxListProps {
  items: CheckboxItem[];
  onToggle: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const CheckboxList = ({
  items,
  onToggle,
  onEdit,
  onDelete
}: CheckboxListProps) => {
  if (items.length === 0) {
    return (
      <p className="text-center text-2xl text-muted-foreground py-8 font-semibold">
        No tasks yet
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {items.map(item => (
        <CheckboxCard
          key={item._id}
          checkbox={item}
          onToggle={onToggle}
          onEdit={onEdit || (() => { })}
          onDelete={onDelete || (() => { })}
        />
      ))}
    </div>
  );
};
