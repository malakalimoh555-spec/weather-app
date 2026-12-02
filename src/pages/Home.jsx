import { useEffect, useState } from "react";
import Loading from "../Components/shared/Loading";
import SearchBar from "../Components/sections/SearchBar";
import WeatherCard from "../Components/sections/WeatherCard";
import FavoritesList from "../Components/sections/FavoritesList";
import { getCity, getCurrentWeather } from "../services/weatherApi";

const Home = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (getPlace) => {
    setLoading(true);
    setError(null);
    try {
      const place = await getPlace();
      const current = await getCurrentWeather(place.latitude, place.longitude);
      setWeather({ ...place, ...current });
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(() => getCity("Cairo"));
  }, []);

  const handleSearch = (name) => fetchWeather(() => getCity(name));
  const handleSelectFavorite = (place) => fetchWeather(async () => place);

  return (
    <main className="container mx-auto max-w-md px-4 py-8">
      <SearchBar city={city} setCity={setCity} onSearch={handleSearch} />

      {loading && <Loading />}
      {error && <p className="text-center text-red-500">Error: {error}</p>}
      {!loading && weather && <WeatherCard weather={weather} />}

      <FavoritesList onSelect={handleSelectFavorite} />
    </main>
  );
};

export default Home;
