function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search country..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;
