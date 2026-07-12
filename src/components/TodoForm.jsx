import { useState } from 'react'

export default function TodoForm({ addTodo }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    addTodo(text)
    setInput('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-[640px]:flex-col gap-2.5 max-[640px]:gap-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-1 max-[640px]:p-3 transition-all duration-200 focus-within:border-navy-900 dark:focus-within:border-blue-400 focus-within:shadow-[0_0_0_3px_rgba(30,58,95,0.12)] dark:focus-within:shadow-[0_0_0_3px_rgba(96,165,250,0.15)]"
    >
      <input
        type="text"
        className="flex-1 border-none outline-none px-4 py-3.5 text-[15px] font-[inherit] text-slate-800 dark:text-slate-200 bg-transparent rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        autoFocus
      />
      <button
        type="submit"
        className="flex items-center gap-1.5 px-5 py-2.5 max-[640px]:py-3 max-[640px]:w-full max-[640px]:justify-center bg-navy-900 dark:bg-blue-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all duration-200 hover:bg-blue-600 dark:hover:bg-blue-500 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(30,58,95,0.3)] dark:hover:shadow-[0_4px_12px_rgba(59,130,246,0.4)] active:translate-y-0 active:shadow-none"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add
      </button>
    </form>
  )
}
