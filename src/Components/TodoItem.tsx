// src/Components/TodoItem.tsx
import React from "react";
import { useTodoStore, type Todo } from "../store/todoStore";

interface Props {
  todo: Todo;
}

const TodoItem: React.FC<Props> = ({ todo }) => {
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return (
    <div className="flex justify-between items-center border-b py-2">
      <span>{todo.text}</span>
      <button
        onClick={() => removeTodo(todo.id)}
        style={{ marginLeft: 10, color: "red" }}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
