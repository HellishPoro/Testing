import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { List } from "src/components/List";
import { deleteTask, filteredTasksSelector, toggleTask, toggleFilter, getFilterState, uncompleteCount } from "src/store/taskSlice";

export const TaskList = () => {
  const items = useSelector(filteredTasksSelector);
  const filterActive = useSelector(getFilterState);
  const uncompletedCount = useSelector(uncompleteCount);
  const dispatch = useDispatch();

  const handleDelete = (id: Task["id"]) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task["id"]) => {
    dispatch(toggleTask(id));
  };

  const handleFilterToggle = () => {
    dispatch(toggleFilter());
  };

  return (
    <div>
      <div className="filter-controls">
        <button 
          onClick={handleFilterToggle}
          className={`filter-button ${filterActive ? 'active' : ''}`}
        >
          {filterActive ? 'Показать все' : 'Скрыть выполненные'}
        </button>
        {filterActive && (
          <span className="filter-count">
            Задач: {uncompletedCount}
          </span>
        )}
      </div>
      {items.length > 0 ? (
        <List items={items} onDelete={handleDelete} onToggle={handleToggle} />
      ) : (
        <Empty />
      )}
    </div>
  );
};
