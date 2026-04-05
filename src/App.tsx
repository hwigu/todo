import { useState } from 'react'
import { TodoContext } from './context/TodoContext'
import { useTodos } from './hooks/useTodos'
import { useDarkMode } from './hooks/useDarkMode'
import { Header } from './components/Header'
import { TodoInput } from './components/TodoInput'
import { TodoFilters } from './components/TodoFilters'
import { TodoList } from './components/TodoList'
import { Footer } from './components/Footer'
import type { Filter } from './types/todo'

export default function App() {
  const { todos, dispatch } = useTodos()
  const [isDark, toggleDark] = useDarkMode()
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="max-w-lg mx-auto px-4 py-10">
        <Header isDark={isDark} onToggleDark={toggleDark} />
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-gray-950/50 p-6">
          <TodoContext.Provider value={{ todos, dispatch, filter, setFilter }}>
            <TodoInput />
            <TodoFilters />
            <TodoList />
            <Footer />
          </TodoContext.Provider>
        </div>
      </div>
    </div>
  )
}
