import { useMealPlan } from '../context/MealPlanContext'

function Calendar() {
  const { plan, removeRecipe, daysOfWeek } = useMealPlan()

  return (
    <div className="calendar-page">
      <p className="eyebrow">Meal Planner</p>
      <h1>This Week's Plan</h1>

      <div className="calendar-grid">
        {daysOfWeek.map((day) => {
          const recipe = plan[day]

          return (
            <div className="day-column" key={day}>
              <h2>{day}</h2>
              {recipe ? (
                <div className="planned-meal">
                  <img src={recipe.image} alt={recipe.name} />
                  <div className="planned-meal-info">
                    <p className="recipe-category">{recipe.category}</p>
                    <h3>{recipe.name}</h3>
                    <button className="remove-meal-btn" onClick={() => removeRecipe(day)}>
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="empty-day">
                  <p>No meal planned</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar