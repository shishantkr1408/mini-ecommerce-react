const Filters = ({ setSearch, setCategory, setSort }) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search products"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Stationery">Stationery</option>
        <option value="Lifestyle">Lifestyle</option>
      </select>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>
    </div>
  );
};

export default Filters;
