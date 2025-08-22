import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import taskListReducer from "src/store/taskSlice";
import { TaskList } from "src/modules/TaskList";

const createTestStore = () => {
  return configureStore({
    reducer: {
      taskList: taskListReducer,
    },
  });
};

describe('Список задач', () => {
  // Как пользователь, я хочу нажать на кнопку фильтрации
  // чтобы скрыть выполненные задачи из списка
  it('с включенным фильтром', () => {
    const store = createTestStore();
    
    // Добавляем задачи в store
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить хлеб' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить молоко' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выгулять собаку' });
    
    // Отмечаем одну задачу как выполненную
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[0].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    // Находим кнопку фильтрации и нажимаем на неё
    const filterButton = screen.getByRole('button', { name: /скрыть выполненные/i });
    fireEvent.click(filterButton);
    
    // Проверяем, что выполненные задачи скрыты
    expect(screen.queryByText('Купить хлеб')).not.toBeInTheDocument();
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Выгулять собаку')).toBeInTheDocument();
  });
  
  // Как пользователь, я хочу повторно нажать на кнопку фильтрации
  // чтобы показать все задачи (выполненные и невыполненные)
  it('с выключенным фильтром', () => {
    const store = createTestStore();
    
    // Добавляем задачи в store
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить хлеб' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить молоко' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выгулять собаку' });
    
    // Отмечаем одну задачу как выполненную
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[0].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    // Нажимаем на кнопку фильтрации дважды
    const filterButton = screen.getByRole('button', { name: /скрыть выполненные/i });
    fireEvent.click(filterButton); // включаем фильтр
    fireEvent.click(filterButton); // выключаем фильтр
    
    // Проверяем, что все задачи отображаются
    expect(screen.getByText('Купить хлеб')).toBeInTheDocument();
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Выгулять собаку')).toBeInTheDocument();
  });
  
  // Как пользователь, я хочу видеть количество отфильтрованных задач
  // чтобы понимать, сколько задач осталось после фильтрации
  it('показывает количество отфильтрованных задач', () => {
    const store = createTestStore();
    
    // Добавляем задачи в store
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить хлеб' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Купить молоко' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выгулять собаку' });
    
    // Отмечаем две задачи как выполненные
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[0].id });
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[1].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    // Нажимаем на кнопку фильтрации
    const filterButton = screen.getByRole('button', { name: /скрыть выполненные/i });
    fireEvent.click(filterButton);
    
    // Проверяем, что отображается правильное количество невыполненных задач
    expect(screen.getByText(/задач: 1/i)).toBeInTheDocument();
  });
});
