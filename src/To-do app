import AppName from "./components/addName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import './App.css';
import { useState } from "react";
import {TodoItemsContext} from "./store/todo-items-store";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem = (itemName , itemDueDate) =>{
    console.log(`New Item Added: ${itemName}, Due Date: ${itemDueDate}`);
    const newTodoItems = [...todoItems, {todoName: itemName, dueDate: itemDueDate }];
    setTodoItems(newTodoItems);
  }

  const handleDeleteItem = (TodoItemName) => {
    const newTodoItems = todoItems.filter(item => item.todoName !== TodoItemName);
    setTodoItems(newTodoItems);
  };

  return (
    <TodoItemsContext.Provider value={todoItems}>
      <center className="todo-container">
        <AppName />
        <AddTodo onNewItem={handleNewItem} />
        <WelcomeMessage />
        <TodoItems onDeleteClick={handleDeleteItem} />
      </center>
    </TodoItemsContext.Provider>
  );
}

export default App;
