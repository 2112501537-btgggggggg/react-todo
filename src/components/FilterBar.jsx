const FILTERS = ['All', 'Active', 'Completed']

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-1.5 justify-center flex-wrap">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`
            px-5 py-2 border rounded-lg text-xs font-semibold cursor-pointer
            tracking-wide transition-all duration-200
            max-[640px]:flex-1 max-[640px]:text-center
            ${
              filter === f
                ? 'bg-navy-900 dark:bg-blue-600 text-white border-navy-900 dark:border-blue-600 shadow-[0_2px_8px_rgba(30,58,95,0.2)] dark:shadow-[0_2px_8px_rgba(59,130,246,0.3)]'
                : 'bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:text-navy-900 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }
          `}
        >
          {f}
        </button>
      ))}
    </div>
  )
}
