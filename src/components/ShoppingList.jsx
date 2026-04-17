function ShoppingList({ plan }) {
  if (plan.length === 0) return null;

  const allIngredients = plan.flatMap(meal => meal.ingredients);
  const unique = [...new Set(allIngredients)];

  return (
    <div className="shopping-list">
      <h2>Список покупок</h2>
      <p>Нужно купить ({unique.length} продуктов):</p>
      <ul>
        {unique.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
