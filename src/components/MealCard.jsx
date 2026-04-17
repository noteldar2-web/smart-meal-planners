function MealCard({ meal, onAdd }) {
  return (
    <div className="meal-card">
      <img src={meal.image} alt={meal.name} />
      <div className="meal-card__body">
        <h3>{meal.name}</h3>
        <p>{meal.calories} ккал</p>
        <p className="meal-card__category">{meal.category}</p>
        <button onClick={() => onAdd(meal)}>+ В план</button>
      </div>
    </div>
  );
}

export default MealCard;