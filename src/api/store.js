import { configureStore } from "@reduxjs/toolkit"
import uiReducer from "../UI/uiSlice"

export const store = configureStore({
  reducer: { ui: uiReducer },
})