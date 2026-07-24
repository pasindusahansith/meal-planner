import { createContext, useContext, useState } from 'react'

const MealPlanContext = createContext()

export function useMealPlan() {
  return useContext(MealPlanContext)
}

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const emptyPlan = daysOfWeek.reduce((acc, day) => {
  acc[day] = null
  return acc
}, {})

export function MealPlanProvider({ children }) {
  const [plan, setPlan] = useState(emptyPlan)

  const assignRecipe = (day, recipe) => {
    setPlan((prev) => ({ ...prev, [day]: recipe }))
  }

  const removeRecipe = (day) => {
    setPlan((prev) => ({ ...prev, [day]: null }))
  }

  const clearPlan = () => setPlan(emptyPlan)

  const value = { plan, assignRecipe, removeRecipe, clearPlan, daysOfWeek }

  return <MealPlanContext.Provider value={value}>{children}</MealPlanContext.Provider>
}