import { useState, useEffect } from "react";
import { meals } from "./data/meals";
import MealCard from "./components/MealCard";
import FilterBar from "./components/FilterBar";
import WeeklyPlan from "./components/WeeklyPlan";
import ShoppingList from "./components/ShoppingList";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("все");
  const [plan, setPlan] = useState(() => {
    const saved = localStorage.getItem("meal-plan");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("meal-plan", JSON.stringify(plan));
  }, [plan]);

  const filtered = filter === "все"
    ? meals
    : meals.filter(m => m.category === filter);

  function handleAdd(meal) {
    setPlan([...plan, meal]);
  }

  function handleRemove(index) {
    setPlan(plan.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Smart Meal Planner</h1>
      <FilterBar active={filter} onChange={setFilter} />
      <div className="app-layout">
        <div className="meals-grid">
          {filtered.map(meal => (
            <MealCard key={meal.id} meal={meal} onAdd={handleAdd} />
          ))}
        </div>
        <div>
          <WeeklyPlan plan={plan} onRemove={handleRemove} />
          <ShoppingList plan={plan} />
        </div>
      </div>
    </div>
  );
}

export default App;
