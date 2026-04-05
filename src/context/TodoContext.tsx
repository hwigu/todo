import { createContext, useContext } from 'react'
import type { Todo, Filter } from '../types/todo'
import type { TodoAction } from '../reducers/todoReducer'

interface TodoContextValue {
  todos: Todo[]
  dispatch: React.Dispatch<TodoAction>
  filter: Filter
  setFilter: (f: Filter) => void
}

export const TodoContext = createContext<TodoContextValue | null>(null)

export function useTodoContext(): TodoContextValue {
  const ctx = useContext(TodoContext)
  if (!ctx) throw new Error('useTodoContext must be used within TodoContext.Provider')
  return ctx
}
