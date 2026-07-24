export function generateShoppingList(plan) {
  const combined = {}

  Object.values(plan).forEach((recipe) => {
    if (!recipe) return

    recipe.ingredients.forEach((ing) => {
      const key = `${ing.name}|${ing.unit}`

      if (combined[key]) {
        combined[key].qty += ing.qty
      } else {
        combined[key] = { name: ing.name, unit: ing.unit, qty: ing.qty }
      }
    })
  })

  return Object.values(combined).sort((a, b) => a.name.localeCompare(b.name))
}