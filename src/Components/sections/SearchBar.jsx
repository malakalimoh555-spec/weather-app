const SearchBar = ({ city, setCity, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city name..."
        className="flex-1 border border-gray-300 rounded px-3 py-2 bg-white dark:bg-gray-800 dark:border-gray-600"
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
