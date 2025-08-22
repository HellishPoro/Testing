import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import taskListReducer from "src/store/taskSlice";
import { TaskList } from "src/modules/TaskList";
import { NotifierContainer } from "src/modules/NotifierContainer";

const createTestStore = () => {
  return configureStore({
    reducer: {
      taskList: taskListReducer,
    },
  });
};

describe('Оповещение при выполнении задачи', () => {
  it('появляется и содержит заголовок задачи', () => {
    const store = createTestStore();
    
    // Добавляем задачу в store
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить хлеб' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    // Находим чекбокс задачи и отмечаем её как выполненную
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    // Проверяем, что появилось оповещение с заголовком задачи
    expect(screen.getByText(/Задача "Купить хлеб" завершена/)).toBeInTheDocument();
  });
  
  it('одновременно может отображаться только одно', () => {
    const store = createTestStore();
    
    // Добавляем две задачи в store
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить хлеб' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить молоко' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    // Находим все чекбоксы
    const checkboxes = screen.getAllByRole('checkbox');
    
    // Отмечаем первую задачу как выполненную
    fireEvent.click(checkboxes[0]);
    
    // Проверяем, что появилось оповещение для первой задачи
    expect(screen.getByText(/Задача "Купить хлеб" завершена/)).toBeInTheDocument();
    
    // Отмечаем вторую задачу как выполненную
    fireEvent.click(checkboxes[1]);
    
    // Проверяем, что оповещение изменилось на вторую задачу
    expect(screen.queryByText(/Задача "Купить хлеб" завершена/)).not.toBeInTheDocument();
    expect(screen.getByText(/Задача "Купить молоко" завершена/)).toBeInTheDocument();
    
    // Проверяем, что отображается только одно оповещение
    const notifications = screen.getAllByText(/Задача.*завершена/);
    expect(notifications).toHaveLength(1);
  });
});