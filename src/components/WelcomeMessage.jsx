import { useContext } from "react";   // 👈 import useContext
import { TodoItemsContext } from "../store/todo-items-store";  // 👈 import context

const WelcomeMessage = () => {
  const todoItems = useContext(TodoItemsContext);

  return (
    todoItems.length === 0 && <h2>Enjoy Your Day..!!!</h2>
  );
};

export default WelcomeMessage;
