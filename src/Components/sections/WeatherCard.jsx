import { getWeatherEmoji } from "../../utils/weatherCodes";
import { useFavoritesStore } from "../../store/favoritesStore";

const WeatherCard = ({ weather }) => {
  const addFavorite = useFavoritesStore((state) => state.addFavorite);

  const handleAdd = () => {
    addFavorite({
      id: weather.id,
      name: weather.name,
      country: weather.country,
      latitude: weather.latitude,
      longitude: weather.longitude,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
      <h2 className="text-2xl font-bold">
        {weather.name}, {weather.country}
      </h2>

      <p className="text-7xl my-4">{getWeatherEmoji(weather.weather_code)}</p>
      <p className="text-5xl font-bold mb-4">{weather.temperature_2m}°C</p>

      <p className="text-gray-600 dark:text-gray-300">
        Humidity: {weather.relative_humidity_2m}%
      </p>
      <p className="text-gray-600 dark:text-gray-300">
        Wind: {weather.wind_speed_10m} km/h
      </p>

      <button
        onClick={handleAdd}
        className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded cursor-pointer"
      >
        ⭐
      </button>
    </div>
  );
};

export default WeatherCard;
