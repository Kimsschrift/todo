import React, { useEffect, useState } from 'react';
import type { Todo } from './types';
import { TodoInput } from './components/Todo/TodoInput';
import { TodoItem } from './components/Todo/TodoItem';
import { RagSearch } from './components/Rag/RagSearch';
import './index.css';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todo');
    if (saved?.trim()) {
      return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('todo', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo = { id: crypto.randomUUID(), text: text, done: false };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <h1>Todo App</h1>

      <section className="rag-section">
        <RagSearch />
      </section>

      <section className="todo-section">
        <TodoInput onAdd={addTodo} />
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      </section>
    </div>
  );
};
