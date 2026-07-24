import { useState } from 'react'
import { recipes, categories } from '../data/recipes'
import RecipeCard from '../components/RecipeCard'

function RecipeBrowser() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'All' || recipe.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="recipe-browser">
      <div className="browser-header">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={cat === activeCategory ? 'active' : ''}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <p className="no-results">No recipes match your search.</p>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}

export default RecipeBrowser