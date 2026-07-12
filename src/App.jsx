import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import TodoCounter from './components/TodoCounter'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('All')
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true'
  })

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
    } catch {
      // localStorage might be full
    }
  }, [todos])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos((prev) => [newTodo, ...prev])
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const getFilteredTodos = () => {
    switch (filter) {
      case 'Active':
        return todos.filter((todo) => !todo.completed)
      case 'Completed':
        return todos.filter((todo) => todo.completed)
      default:
        return todos
    }
  }

  const activeCount = todos.filter((todo) => !todo.completed).length
  const filteredTodos = getFilteredTodos()

  return (
    <div className="min-h-screen flex flex-col max-w-[640px] mx-auto px-5 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <header className="text-center pt-12 pb-8 md:pt-16 md:pb-10 relative">
        <h1 className="text-5xl md:text-6xl font-bold m-0 bg-gradient-to-r from-navy-900 to-blue-600 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent tracking-tight">
          Todo
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 tracking-wide">
          Stay organized, get things done
        </p>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="absolute top-4 right-0 flex items-center justify-center w-10 h-10 rounded-xl bg-transparent text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 cursor-pointer transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-500 dark:hover:text-amber-400 hover:scale-110 active:scale-95"
        >
          {darkMode ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-5">
        <TodoForm addTodo={addTodo} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TodoList
          todos={filteredTodos}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
          deleteTodo={deleteTodo}
        />
        <TodoCounter count={activeCount} />
      </main>

      <footer className="text-center py-8 text-xs text-slate-400 dark:text-slate-600">
        <p>Drag to reorder &mdash; coming soon</p>
      </footer>
    </div>
  )
}

export default App
