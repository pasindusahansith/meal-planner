import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { MealPlanProvider } from './context/MealPlanContext'
import RecipeBrowser from './pages/RecipeBrowser'
import Calendar from './pages/Calendar'
import './App.css'
import ShoppingList from './pages/ShoppingList'

function App() {
  return (
    <MealPlanProvider>
      <BrowserRouter>
        <div className="app-shell">
          <aside className="sidebar">
            <p className="eyebrow">Meal Planner</p>
            <h1>Plan</h1>

            <nav className="main-nav">
              <NavLink to="/" end>Recipes</NavLink>
              <NavLink to="/calendar">Calendar</NavLink>
              <NavLink to="/shopping-list">Shopping List</NavLink>
            </nav>
          </aside>

          <main className="content">
            <Routes>
              <Route path="/" element={<RecipeBrowser />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/shopping-list" element={<ShoppingList />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </MealPlanProvider>
  )
}

export default App