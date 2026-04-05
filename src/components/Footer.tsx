import { useTodoContext } from '../context/TodoContext'

export function Footer() {
  const { todos, dispatch } = useTodoContext()
  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  if (todos.length === 0) return null

  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
      <span className="text-xs text-gray-500 dark:text-gray-400">
        {activeCount}개 남음
      </span>
      {completedCount > 0 && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          className="text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          완료 항목 삭제 ({completedCount})
        </button>
      )}
    </div>
  )
}
