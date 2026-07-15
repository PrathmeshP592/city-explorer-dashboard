const BASE_URL = "https://nominatim.openstreetmap.org/search";

export async function getCity(cityName) {

  const url =
    `${BASE_URL}?` +
    `q=${encodeURIComponent(cityName)}` +
    `&format=json` +
    `&addressdetails=1` +
    `&limit=1`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch city information.");
  }

  const data = await response.json();

  if (!data.length) {
    throw new Error("City not found.");
  }

  return data[0];

}