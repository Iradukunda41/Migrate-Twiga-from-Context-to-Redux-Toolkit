import { createContext, useContext, useEffect, useReducer } from "react"

const AppContext = createContext(null)

const initialState = {
  tasks: [],
  subjects: [
    { id: "math", name: "Mathematics" },
    { id: "bio", name: "Biology" },
  ],
  filter: "all", // "all" | "done" | "todo"
  search: "",
  timer: { running: false, elapsed: 0 },
  sessions: [],
  theme: "light",
  user: null,
}

function loadFromStorage(initial) {
  try {
    const saved = JSON.parse(localStorage.getItem("twiga"))
    return saved ? { ...initial, ...saved } : initial
  } catch {
    return initial
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.task] }
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      }
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) }
    case "ADD_SUBJECT":
      return { ...state, subjects: [...state.subjects, action.subject] }
    case "SET_FILTER":
      return { ...state, filter: action.filter }
    case "SET_SEARCH":
      return { ...state, search: action.search }
    case "START_TIMER":
      return {
        ...state,
        timer: { running: true, elapsed: 0, startedAt: Date.now(), subjectId: action.subjectId }, // impure
      }
    case "TICK": // added by me: ticks every second
      return { ...state, timer: { ...state.timer, elapsed: state.timer.elapsed + 1 } }
    case "STOP_TIMER":
      return {
        ...state,
        timer: { running: false, elapsed: 0 },
        sessions: [...state.sessions, action.session],
      }
    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "dark" ? "light" : "dark" }
    case "LOGIN":
      return { ...state, user: action.user }
    case "LOGOUT":
      return { ...state, user: null, tasks: [], sessions: [] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, loadFromStorage)

  useEffect(() => {
    localStorage.setItem("twiga", JSON.stringify(state)) // runs on EVERY change, even each tick
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.theme === "dark")
  }, [state.theme])

  // New object on every render: every consumer re-renders
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)