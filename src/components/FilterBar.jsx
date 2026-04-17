function FilterBar({ active, onChange }) {
  const categories = ["все", "завтрак", "обед", "ужин"];

  return (
    <div className="filter-bar">
      {categories.map(cat => (
        <button
          key={cat}
          className={active === cat ? "active" : ""}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;