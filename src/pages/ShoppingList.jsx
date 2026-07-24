import { useState } from 'react'
import { useMealPlan } from '../context/MealPlanContext'
import { generateShoppingList } from '../shoppingListUtils'

function ShoppingList() {
  const { plan } = useMealPlan()
  const [checked, setChecked] = useState({})

  const items = generateShoppingList(plan)
  const plannedMealsCount = Object.values(plan).filter(Boolean).length

  const toggleChecked = (name) => {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  if (plannedMealsCount === 0) {
    return (
      <div className="shopping-list-page">
        <p className="eyebrow">Meal Planner</p>
        <h1>Shopping List</h1>
        <p className="no-results">Plan some meals on the Calendar page first, and your shopping list will build automatically.</p>
      </div>
    )
  }

  return (
    <div className="shopping-list-page">
      <p className="eyebrow">Meal Planner</p>
      <h1>Shopping List</h1>
      <p className="list-subtitle">
        Combined ingredients from {plannedMealsCount} planned meal{plannedMealsCount > 1 ? 's' : ''} this week
      </p>

      <div className="shopping-list">
        {items.map((item) => {
          const key = `${item.name}|${item.unit}`
          return (
            <label
              key={key}
              className={`shopping-item ${checked[key] ? 'checked' : ''}`}
            >
              <input
                type="checkbox"
                checked={!!checked[key]}
                onChange={() => toggleChecked(key)}
              />
              <span className="checkbox-box"></span>
              <span className="item-name">{item.name}</span>
              <span className="item-qty">{item.qty} {item.unit}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

export default ShoppingList