import type { Todo } from '../types/todo'

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem('todos')
    return raw ? (JSON.parse(raw) as Todo[]) : []
  } catch {
    return []
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem('todos', JSON.stringify(todos))
  } catch {
    // storage quota exceeded — silently ignore
  }
}

export function loadDarkMode(): boolean {
  return localStorage.getItem('darkMode') === 'true'
}

export function saveDarkMode(value: boolean): void {
  localStorage.setItem('darkMode', String(value))
}
