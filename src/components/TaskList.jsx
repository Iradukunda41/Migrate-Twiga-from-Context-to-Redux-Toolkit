import { useState } from "react"
import { useApp } from "../context/AppContext"

export default function TaskList() {
  const { state, dispatch } = useApp()
  const [title, setTitle] = useState("")
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? "")

  const q = state.search.trim().toLowerCase()
  const visible = state.tasks
    .filter((t) => t.title.toLowerCase().includes(q))
    .filter((t) => state.filter === "all" || (state.filter === "done" ? t.done : !t.done))

  function add(e) {
    e.preventDefault()
    if (!title.trim()) return
    dispatch({
      type: "ADD_TASK",
      task: { id: crypto.randomUUID(), title: title.trim(), subjectId, done: false, createdAt: Date.now(), dueDate: null },
    })
    setTitle("")
  }

  const box = "rounded border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-lg font-semibold">Tasks</h2>

      <div className="flex gap-2">
        <input
          value={state.search}
          onChange={(e) => dispatch({ type: "SET_SEARCH", search: e.target.value })}
          placeholder="Search tasks…"
          aria-label="Search tasks"
          className={`${box} flex-1`}
        />
        <select
          value={state.filter}
          onChange={(e) => dispatch({ type: "SET_FILTER", filter: e.target.value })}
          aria-label="Filter"
          className={box}
        >
          <option value="all">All</option>
          <option value="todo">To do</option>
          <option value="done">Done</option>
        </select>
      </div>

      <form onSubmit={add} className="flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task…" aria-label="New task" className={`${box} flex-1`} />
        <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} aria-label="Subject" className={box}>
          {state.subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <button className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white">Add</button>
      </form>

      <ul className="space-y-2">
        {visible.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded border border-slate-200 px-3 py-2 dark:border-slate-700">
            <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: "TOGGLE_TASK", id: t.id })} aria-label={`Complete ${t.title}`} />
            <span className={`flex-1 text-sm ${t.done ? "line-through opacity-50" : ""}`}>{t.title}</span>
            <button onClick={() => dispatch({ type: "DELETE_TASK", id: t.id })} aria-label={`Delete ${t.title}`}>✕</button>
          </li>
        ))}
        {visible.length === 0 && <li className="text-sm opacity-60">No tasks to show.</li>}
      </ul>
    </section>
  )
}