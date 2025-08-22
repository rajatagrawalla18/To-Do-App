import React, { useState, useRef } from "react";
import { MdAddComment } from "react-icons/md";

function AddTodo({onNewItem}) {
      const [todoName, setTodoName] = useState("");
      const [dueDate, setDueDate] = useState("");
      const todoNameElement= useRef();
      const dueDateElement = useRef();

    const handleNameChange = (event) => {
       setTodoName(event.target.value);
    };
    

    const handleDateChange = (event) => {
       setDueDate(event.target.value);
    };

    const handleAddButtonClicked = (event) => {
        event.preventDefault();
        const todoName = todoNameElement.current.value;
        const dueDate = dueDateElement.current.value;
        todoNameElement.current.value = "";
        dueDateElement.current.value = "";
        onNewItem(todoName, dueDate);
        // onNewItem(todoName, dueDate);
        // setTodoName("");
        // setDueDate("");
    };

  return (
    <form className="row kg-row" onSubmit={handleAddButtonClicked}>
      <div className="col-6">
      <input type="text" ref={todoNameElement} className="form-control" placeholder="Enter Todo Here..." 
              onChange={handleNameChange}/>
      </div>
      <div className="col-4">
      <input type="date" ref={dueDateElement} className="form-control" 
              onChange={handleDateChange} />
      </div>
      <div className="col-1">
      <button 
       className="btn btn-primary kg-button">
              <MdAddComment />
</button>
      </div>
    </form>
  );
}

export default AddTodo;
