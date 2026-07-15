const AIR_BASE_URL =
  "https://air-quality-api.open-meteo.com/v1/air-quality";

export async function getAirQuality(latitude, longitude) {

  const url =
    `${AIR_BASE_URL}?` +
    `latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=` +
    `european_aqi,` +
    `pm10,` +
    `pm2_5,` +
    `carbon_monoxide,` +
    `nitrogen_dioxide,` +
    `ozone`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch air quality.");
  }

  const data = await response.json();

  return data.current;

}