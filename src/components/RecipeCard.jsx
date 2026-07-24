import { useState } from 'react'
import { useMealPlan } from '../context/MealPlanContext'

function RecipeCard({ recipe }) {
  const { assignRecipe, daysOfWeek } = useMealPlan()
  const [showPicker, setShowPicker] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAssign = (day) => {
    assignRecipe(day, recipe)
    setShowPicker(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="recipe-card">
      <div className="recipe-image-wrap">
        <img src={recipe.image} alt={recipe.name} />
        <span className="time-pill">⏱ {recipe.cookTime} min</span>
      </div>
      <div className="recipe-card-info">
        <p className="recipe-category">{recipe.category}</p>
        <h3>{recipe.name}</h3>

        {!showPicker ? (
          <button className="assign-btn" onClick={() => setShowPicker(true)}>
            {added ? 'Added ✓' : 'Add to Plan'}
          </button>
        ) : (
          <select
            className="day-select"
            defaultValue=""
            onChange={(e) => handleAssign(e.target.value)}
            onBlur={() => setShowPicker(false)}
            autoFocus
          >
            <option value="" disabled>Choose a day...</option>
            {daysOfWeek.map((day) => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        )}
      </div>
    </div>
  )
}

export default RecipeCard