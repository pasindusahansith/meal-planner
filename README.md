\# Recipe \& Meal Planner



A weekly meal planning app built with React — browse recipes, assign them to days of the week, and automatically generate a combined shopping list based on your plan.



\## Features

\- Browse recipes with search and category filtering (Breakfast/Lunch/Dinner)

\- Assign recipes to specific days of the week

\- Weekly calendar view showing planned meals

\- Remove a planned meal from any day

\- Auto-generated shopping list that combines shared ingredients across the week's recipes

\- Checkable shopping list items



\## Tech Stack

\- React

\- Vite

\- React Router (routing)

\- React Context API (meal plan state management)



\## How to Run

```bash

git clone https://github.com/pasindusahansith/meal-planner.git

cd meal-planner

npm install

npm run dev

```



Then open the local URL shown in the terminal (usually `http://localhost:5173`).



\## Notes

\- Recipe data is mocked locally (no backend/database).

\- The shopping list is derived data — it combines matching ingredients (by name and unit) from all planned meals into single line items with summed quantities.

