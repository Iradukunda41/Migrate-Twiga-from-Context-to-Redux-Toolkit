import Header from "./components/Header"
import TaskList from "./components/TaskList"
import Timer from "./components/Timer"
import Stats from "./components/Stats"

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Header />
      <main className="mx-auto grid max-w-5xl gap-6 p-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <TaskList />
        </div>
        <div className="space-y-6">
          <Timer />
          <Stats />
        </div>
      </main>
    </div>
  )
}