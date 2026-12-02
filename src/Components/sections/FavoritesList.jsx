import { useFavoritesStore } from "../../store/favoritesStore";

const FavoritesList = ({ onSelect }) => {
  const favorites = useFavoritesStore((state) => state.favorites);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold mb-3">⭐ Favorites</h2>

      {favorites.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No favorite cities yet.</p>
      ) : (
        <ul className="space-y-2">
          {favorites.map((city) => (
            <li
              key={city.id}
              className="flex items-center justify-between bg-white dark:bg-gray-800 rounded shadow p-3"
            >
              <button
                onClick={() => onSelect(city)}
                className="flex-1 text-left cursor-pointer hover:underline"
              >
                {city.name}, {city.country}
              </button>
              <button
                onClick={() => removeFavorite(city.id)}
                className="text-red-500 cursor-pointer"
                aria-label={`Remove ${city.name}`}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FavoritesList;
