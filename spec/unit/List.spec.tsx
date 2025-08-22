import { render, screen } from "@testing-library/react";
import { List } from "src/components/List";

it("отображение списка задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  const items: Task[] = [
    {
      id: "1",
      header: "купить хлеб",
      done: false,
    },
    {
      id: "2",
      header: "купить молоко",
      done: false,
    },
    {
      id: "3",
      header: "выгулять собаку",
      done: true,
    },
  ];

  const { rerender, asFragment } = render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />
  );
  const firstRender = asFragment();
  
  items.pop();

  rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />);
  const secondRender = asFragment();

  expect(firstRender).toMatchDiffSnapshot(secondRender);
});

it("Список содержит не больше 10 невыполненных задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  // Создаем 12 невыполненных задач
  const items: Task[] = Array.from({ length: 12 }, (_, index) => ({
    id: `task-${index + 1}`,
    header: `Задача ${index + 1}`,
    done: false,
  }));

  render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />
  );

  // Проверяем, что отображается только 10 задач
  const taskItems = screen.getAllByRole('listitem');
  expect(taskItems).toHaveLength(10);

  // Проверяем, что первые 10 задач отображаются
  expect(screen.getByText('Задача 1')).toBeInTheDocument();
  expect(screen.getByText('Задача 10')).toBeInTheDocument();
  
  // Проверяем, что 11-я и 12-я задачи не отображаются
  expect(screen.queryByText('Задача 11')).not.toBeInTheDocument();
  expect(screen.queryByText('Задача 12')).not.toBeInTheDocument();
});
