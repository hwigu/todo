import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { useTodoContext } from '../context/TodoContext'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types/todo'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export function TodoList() {
  const { todos, dispatch, filter } = useTodoContext()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const filtered: Todo[] = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    dispatch({ type: 'REORDER', activeId: String(active.id), overId: String(over.id) })
  }

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400 dark:text-gray-600">
        <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-sm">
          {filter === 'all' ? '할 일이 없습니다. 새로 추가해보세요!' :
           filter === 'active' ? '진행 중인 할 일이 없습니다.' : '완료된 할 일이 없습니다.'}
        </p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis]}
    >
      <SortableContext items={filtered.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {filtered
            .slice()
            .sort((a, b) => {
              if (a.completed !== b.completed) return a.completed ? 1 : -1
              return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
            })
            .map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
