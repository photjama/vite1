// src/Components/TodoList.tsx
import React from "react";
import { useTodoStore } from "../store/todoStore";
import TodoItem from "./TodoItem";

const TodoList: React.FC = () => {
  const todos = useTodoStore((state) => state.todos);

  return (
    <div>
      {todos.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีงาน</p>
      ) : (
        todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
      )}
    </div>
  );
};

export default TodoList;
