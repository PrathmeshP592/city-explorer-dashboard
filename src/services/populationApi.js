const API_KEY = import.meta.env.VITE_RAPID_API_KEY;

const BASE_URL =
  "https://wft-geo-db.p.rapidapi.com/v1/geo/cities";

export async function getPopulation(city) {

  if (!city) {

    return {
      population: null,
      elevationMeters: null,
      region: null,
      regionCode: null,
      countryCode: null
    };

  }

  const cityName =
    city.address.city ||
    city.address.town ||
    city.address.village ||
    city.address.municipality ||
    city.name;

  const countryCode =
    city.address.country_code?.toUpperCase();

  const url =
    `${BASE_URL}?` +
    `namePrefix=${encodeURIComponent(cityName)}` +
    `&countryIds=${countryCode}` +
    `&limit=10` +
    `&sort=-population`;

  const response = await fetch(url, {

    method: "GET",

    headers: {

      "X-RapidAPI-Key": API_KEY,

      "X-RapidAPI-Host":
        "wft-geo-db.p.rapidapi.com"

    }

  });

  if (!response.ok) {

    throw new Error("Unable to fetch population.");

  }

  const result = await response.json();

  if (!result.data || result.data.length === 0) {

    return {

      population: null,

      elevationMeters: null,

      region: null,

      regionCode: null,

      countryCode: countryCode

    };

  }

  const matchedCity =
    result.data.find((item) =>

      item.name.toLowerCase() === cityName.toLowerCase()

    ) || result.data[0];

  return {

    population: matchedCity.population,

    elevationMeters: matchedCity.elevationMeters,

    region: matchedCity.region,

    regionCode: matchedCity.regionCode,

    countryCode: matchedCity.countryCode

  };

}