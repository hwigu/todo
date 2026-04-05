import { arrayMove } from '@dnd-kit/sortable'
import type { Todo, Priority } from '../types/todo'

export type TodoAction =
  | { type: 'ADD'; text: string; priority: Priority; dueDate: string | null }
  | { type: 'EDIT'; id: string; text: string; priority: Priority; dueDate: string | null }
  | { type: 'DELETE'; id: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'REORDER'; activeId: string; overId: string }
  | { type: 'CLEAR_COMPLETED' }

export function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          text: action.text,
          completed: false,
          priority: action.priority,
          dueDate: action.dueDate,
          createdAt: Date.now(),
        },
      ]

    case 'EDIT':
      return state.map((t) =>
        t.id === action.id
          ? { ...t, text: action.text, priority: action.priority, dueDate: action.dueDate }
          : t
      )

    case 'DELETE':
      return state.filter((t) => t.id !== action.id)

    case 'TOGGLE':
      return state.map((t) => (t.id === action.id ? { ...t, completed: !t.completed } : t))

    case 'REORDER': {
      const oldIndex = state.findIndex((t) => t.id === action.activeId)
      const newIndex = state.findIndex((t) => t.id === action.overId)
      if (oldIndex === -1 || newIndex === -1) return state
      return arrayMove(state, oldIndex, newIndex)
    }

    case 'CLEAR_COMPLETED':
      return state.filter((t) => !t.completed)

    default:
      return state
  }
}
