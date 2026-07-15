const WEATHER_BASE_URL =
  "https://api.open-meteo.com/v1/forecast";

export async function getWeather(latitude, longitude) {

  const url =
    `${WEATHER_BASE_URL}?` +
    `latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=` +
    `temperature_2m,` +
    `relative_humidity_2m,` +
    `apparent_temperature,` +
    `wind_speed_10m,` +
    `surface_pressure,` +
    `cloud_cover,` +
    `weather_code` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch weather.");
  }

  const data = await response.json();

  return data.current;

}