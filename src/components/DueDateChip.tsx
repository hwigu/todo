import { formatDueDate, isOverdue } from '../utils/dateHelpers'

interface Props {
  dueDate: string
  completed: boolean
}

export function DueDateChip({ dueDate, completed }: Props) {
  const overdue = !completed && isOverdue(dueDate)
  return (
    <span
      className={`flex items-center gap-1 text-xs font-medium ${
        overdue
          ? 'text-red-500 dark:text-red-400'
          : 'text-gray-500 dark:text-gray-400'
      }`}
    >
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {formatDueDate(dueDate)}
    </span>
  )
}
