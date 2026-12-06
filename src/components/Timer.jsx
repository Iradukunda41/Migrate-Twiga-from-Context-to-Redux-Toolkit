import { useEffect, useState } from "react"
import { useApp } from "../context/AppContext"

export default function Timer() {
  const { state, dispatch } = useApp()
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? "")
  const { running, elapsed, startedAt } = state.timer

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => dispatch({ type: "TICK" }), 1000)
    return () => clearInterval(id)
  }, [running, dispatch])

  function stop() {
    dispatch({ type: "STOP_TIMER", session: { id: crypto.randomUUID(), subjectId: state.timer.subjectId, startedAt, stoppedAt: Date.now() } })
  }

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0")
  const ss = String(elapsed % 60).padStart(2, "0")

  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-center dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-lg font-semibold">Study timer</h2>
      <p className="text-5xl font-bold tabular-nums">{mm}:{ss}</p>
      {!running ? (
        <div className="flex justify-center gap-2">
          <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} aria-label="Subject" className="rounded border px-2 py-1 text-sm dark:bg-slate-800">
            {state.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <button onClick={() => dispatch({ type: "START_TIMER", subjectId })} className="rounded bg-emerald-600 px-4 py-1 text-sm text-white">Start</button>
        </div>
      ) : (
        <button onClick={stop} className="rounded bg-red-600 px-4 py-1 text-sm text-white">Stop</button>
      )}
    </section>
  )
}