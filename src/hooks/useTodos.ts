import { useReducer, useEffect } from 'react'
import { todoReducer, type TodoAction } from '../reducers/todoReducer'
import { loadTodos, saveTodos } from '../utils/localStorage'
import type { Todo } from '../types/todo'

export function useTodos(): { todos: Todo[]; dispatch: React.Dispatch<TodoAction> } {
  const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  return { todos, dispatch }
}
