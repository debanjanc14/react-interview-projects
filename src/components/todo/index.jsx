import React, { useEffect, useState } from "react";

const Todo = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );

  console.log(todos);
  const handleChange = (e) => {
    setTask(e.target.value);
  };
  const addTodo = () => {
    const newTodos = todos.map((item) => {
      return { ...item };
    });
    newTodos.push({
      value: task,
      isCompleted: false,
      id: new Date().getTime(),
    });
    setTodos(newTodos);
    setTask("");
  };
  const handleKeyDown = (e) => {
    // console.log(e);
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const handleDelete = (id) => {
    const filteredTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(filteredTodos);
  };

  const handleComplete = (id) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <>
      <div style={{ marginTop: "2rem" }}>
        <input
          type="text"
          value={task}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTodo}>Add task</button>
      </div>
      <div>
        {todos.map((todo) => {
          return (
            <div key={todo.id} style={{ margin: "1rem" }}>
              {todo.isCompleted ? (
                <span
                  style={{
                    marginRight: "2rem",
                    textDecoration: "line-through",
                  }}
                >
                  {todo.value}
                </span>
              ) : (
                <span style={{ marginRight: "2rem" }}>{todo.value}</span>
              )}

              <span
                style={{ marginRight: "1rem" }}
                onClick={() => handleComplete(todo.id)}
              >
                ✔️
              </span>
              <span
                style={{ marginRight: "1rem" }}
                onClick={() => handleDelete(todo.id)}
              >
                ✖️
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Todo;
