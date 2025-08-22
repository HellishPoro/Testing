import { render, screen, fireEvent } from "@testing-library/react";
import { Item } from "src/components/Item";

describe('Элемент списка задач', () => {
  const mockOnDelete = jest.fn();
  const mockOnToggle = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('название не должно быть больше 32 символов', () => {
    const longTaskName = 'Очень длинное название задачи которое превышает лимит в 32 символа';
    
    render(
      <Item
        id="1"
        header={longTaskName}
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    // Проверяем, что отображается только первые 32 символа
    const displayedText = screen.getByText(longTaskName.substring(0, 32));
    expect(displayedText).toBeInTheDocument();
    
    // Проверяем, что полный текст не отображается
    expect(screen.queryByText(longTaskName)).not.toBeInTheDocument();
  });

  it('название не должно быть пустым', () => {
    render(
      <Item
        id="1"
        header=""
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    // Проверяем, что отображается плейсхолдер
    expect(screen.getByText('Без названия')).toBeInTheDocument();
  });

  it('нельзя удалять невыполненные задачи', () => {
    render(
      <Item
        id="1"
        header="Тестовая задача"
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /удалить/i });
    
    // Проверяем, что кнопка удаления отключена
    expect(deleteButton).toBeDisabled();
    
    // Пытаемся нажать на кнопку
    fireEvent.click(deleteButton);
    
    // Проверяем, что функция удаления не была вызвана
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  it('можно удалять выполненные задачи', () => {
    render(
      <Item
        id="1"
        header="Выполненная задача"
        done={true}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /удалить/i });
    
    // Проверяем, что кнопка удаления активна
    expect(deleteButton).not.toBeDisabled();
    
    // Нажимаем на кнопку
    fireEvent.click(deleteButton);
    
    // Проверяем, что функция удаления была вызвана
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('отображает зачеркнутый текст для выполненных задач', () => {
    render(
      <Item
        id="1"
        header="Выполненная задача"
        done={true}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    // Проверяем, что текст зачеркнут
    const strikeElement = screen.getByText('Выполненная задача').closest('s');
    expect(strikeElement).toBeInTheDocument();
    expect(strikeElement).toHaveTextContent('Выполненная задача');
  });

  it('отображает обычный текст для невыполненных задач', () => {
    render(
      <Item
        id="1"
        header="Невыполненная задача"
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    const label = screen.getByText('Невыполненная задача');
    
    // Проверяем, что текст не зачеркнут
    expect(label.querySelector('s')).not.toBeInTheDocument();
  });
});