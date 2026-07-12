export default function TodoCounter({ count }) {
  if (count === 0) return null

  return (
    <p className="text-center mt-2 text-sm text-slate-500 dark:text-slate-400 py-3 border-t border-slate-200 dark:border-slate-700">
      <strong className="text-navy-900 dark:text-blue-400 font-bold">{count}</strong>{' '}
      {count === 1 ? 'task' : 'tasks'} left
    </p>
  )
}
