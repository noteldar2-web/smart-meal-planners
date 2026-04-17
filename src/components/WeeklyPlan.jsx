function WeeklyPlan({ plan, onRemove }) {
  if (plan.length === 0) {
    return (
      <div className="weekly-plan">
        <h2>План на неделю</h2>
        <p>Добавьте блюда из каталога</p>
      </div>
    );
  }

  return (
    <div className="weekly-plan">
      <h2>План на неделю</h2>
      <ul>
        {plan.map((meal, index) => (
          <li key={index}>
            {meal.name} — {meal.calories} ккал
            <button onClick={() => onRemove(index)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WeeklyPlan;