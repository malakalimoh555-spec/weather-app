export const getCity = async (name) => {
  const res = await fetch(
    `${import.meta.env.VITE_GEO_URL}/search?name=${encodeURIComponent(name)}&count=1`,
  );
  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }
  const data = await res.json();

  if (!data.results) {
    throw new Error("City not found");
  }

  const { id, name: cityName, country, latitude, longitude } = data.results[0];
  return { id, name: cityName, country, latitude, longitude };
};
export const getCurrentWeather = async (latitude, longitude) => {
  const res = await fetch(
    `${import.meta.env.VITE_WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,
  );
  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }
  const data = await res.json();
  return data.current;
};
