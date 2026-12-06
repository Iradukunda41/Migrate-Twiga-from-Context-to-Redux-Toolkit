import { useApp } from "../context/AppContext"

export default function Header() {
  const { state, dispatch } = useApp()
  return (
    <header className="flex items-center justify-between bg-indigo-900 px-6 py-4 text-white">
      <h1 className="text-xl font-bold">Twiga 🦒</h1>
      <div className="flex items-center gap-3 text-sm">
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })} className="rounded bg-white/20 px-3 py-1">
          {state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
        {state.user ? (
          <>
            <span>Hi, {state.user.name}</span>
            <button onClick={() => dispatch({ type: "LOGOUT" })} className="rounded bg-white/20 px-3 py-1">
              Log out
            </button>
          </>
        ) : (
          <button
            onClick={() => dispatch({ type: "LOGIN", user: { name: "Aline" } })}
            className="rounded bg-white/20 px-3 py-1"
          >
            Log in
          </button>
        )}
      </div>
    </header>
  )
}