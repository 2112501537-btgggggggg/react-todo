import TodoItem from './TodoItem'

export default function TodoList({ todos, toggleTodo, editTodo, deleteTodo }) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-slate-400 dark:text-slate-500">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
        <p className="m-0 text-[15px]">No tasks found</p>
      </div>
    )
  }

  return (
    <ul className="list-none p-0 m-0 flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  )
}
