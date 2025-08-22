import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store"; 
import TodoItem from "./TodoItem";

const TodoItems = ({ onDeleteClick }) => {
  const todoItems = useContext(TodoItemsContext);

  return (
    <div className="itemContainer">
      {todoItems.map((item, index) => (
        <TodoItem
          key={index}
          todoName={item.todoName}
          todoDate={item.dueDate}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  );
};

export default TodoItems;
