import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const List = ({ items, onDelete, onToggle }: Props) => {
  // Ограничиваем количество невыполненных задач до 10
  const limitedItems = items.slice(0, 10);
  
  return (
    <ul className="task-list tasks">
      {limitedItems.map((item) => (
        <Item
          {...item}
          key={item.id}
          onDelete={onDelete}
          onToggle={onToggle} />
      ))}
    </ul>
  );
};
