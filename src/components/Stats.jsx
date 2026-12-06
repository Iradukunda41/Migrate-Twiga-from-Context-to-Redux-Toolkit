import { useApp } from "../context/AppContext"

function startOfWeek() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)) // Monday
  return d.getTime()
}

export default function Stats() {
  const { state } = useApp()
  const weekStart = startOfWeek()
  const completed = state.tasks.filter((t) => t.done).length

  const minutes = {}
  for (const s of state.sessions) {
    if (s.startedAt >= weekStart) minutes[s.subjectId] = (minutes[s.subjectId] ?? 0) + (s.stoppedAt - s.startedAt) / 60000
  }

  return (
    <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-lg font-semibold">This week</h2>
      <p>Completed tasks: <strong>{completed}</strong></p>
      {state.subjects.map((s) => (
        <p key={s.id}>{s.name}: <strong>{(minutes[s.id] ?? 0).toFixed(1)} min</strong></p>
      ))}
    </section>
  )
}