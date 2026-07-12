import { useState, useRef, useEffect } from 'react'

export default function TodoItem({ todo, toggleTodo, editTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [deleting, setDeleting] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleEdit = () => {
    setEditText(todo.text)
    setIsEditing(true)
  }

  const handleSave = () => {
    const trimmed = editText.trim()
    if (!trimmed) return
    if (trimmed !== todo.text) {
      editTodo(todo.id, trimmed)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditText(todo.text)
  }

  const handleDelete = () => {
    setDeleting(true)
  }

  const handleAnimationEnd = () => {
    if (deleting) {
      deleteTodo(todo.id)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') handleCancel()
  }

  return (
    <li
      onAnimationEnd={handleAnimationEnd}
      className={`
        group flex items-center gap-3 px-4 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl
        transition-all duration-200
        hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.3)] hover:translate-x-0.5
        ${!deleting ? 'animate-slideIn' : 'animate-fadeOut'}
        ${todo.completed ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700' : ''}
        ${isEditing ? 'border-navy-900 dark:border-blue-400 shadow-[0_0_0_3px_rgba(30,58,95,0.12)] dark:shadow-[0_0_0_3px_rgba(96,165,250,0.15)]' : ''}
      `}
    >
      <label className="relative flex items-center justify-center cursor-pointer shrink-0">
        <input
          type="checkbox"
          className="peer absolute opacity-0 w-0 h-0"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          disabled={isEditing}
        />
        <span className="flex items-center justify-center w-[22px] h-[22px] border-2 border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 transition-all duration-200 peer-checked:bg-navy-900 dark:peer-checked:bg-blue-500 peer-checked:border-navy-900 dark:peer-checked:border-blue-500 peer-checked:shadow-[0_2px_6px_rgba(30,58,95,0.3)] dark:peer-checked:shadow-[0_2px_6px_rgba(59,130,246,0.3)] group-hover:border-navy-900 dark:group-hover:border-blue-400">
          {todo.completed && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      </label>

      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            className="flex-1 px-3 py-2 text-[15px] border border-slate-300 dark:border-slate-600 rounded-lg outline-none text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-700 transition-all duration-200 focus:border-navy-900 dark:focus:border-blue-400 focus:shadow-[0_0_0_2px_rgba(30,58,95,0.12)] dark:focus:shadow-[0_0_0_2px_rgba(96,165,250,0.15)]"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleSave}
            title="Save"
            className="flex items-center justify-center w-8 h-8 border-none rounded-md bg-navy-900 dark:bg-blue-600 text-white cursor-pointer transition-all duration-200 shrink-0 hover:bg-blue-600 dark:hover:bg-blue-500 hover:scale-110 active:scale-95"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </button>
          <button
            onClick={handleCancel}
            title="Cancel"
            className="flex items-center justify-center w-8 h-8 border-none rounded-md bg-transparent text-slate-400 dark:text-slate-500 cursor-pointer transition-all duration-200 shrink-0 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 hover:scale-110 active:scale-95"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      ) : (
        <>
          <span
            className={`
              flex-1 text-[15px] text-slate-800 dark:text-slate-200 leading-tight break-words transition-colors duration-200
              ${todo.completed ? 'text-slate-400 dark:text-slate-500 line-through' : ''}
            `}
          >
            {todo.text}
          </span>
          <button
            onClick={handleEdit}
            title="Edit task"
            className="flex items-center justify-center w-8 h-8 border-none rounded-md bg-transparent text-slate-400 dark:text-slate-500 cursor-pointer transition-all duration-200 shrink-0 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-navy-900 dark:hover:text-blue-400 hover:scale-110 active:scale-95"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            title="Delete task"
            className="flex items-center justify-center w-8 h-8 border-none rounded-md bg-transparent text-slate-400 dark:text-slate-500 cursor-pointer transition-all duration-200 shrink-0 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-500 dark:hover:text-red-400 hover:scale-110 active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </>
      )}
    </li>
  )
}
