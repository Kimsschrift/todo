import React from 'react';
import type { Todo } from '../../types';

// TODO 1: interface TodoItemProps 정의
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
}) => {
  return (
    <li>
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onToggle(todo.id)}>Erledigt</button>
      <button onClick={() => onDelete(todo.id)}>Löschen</button>
    </li>
  );
};
