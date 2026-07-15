const TIME_BASE_URL =
  "https://api.open-meteo.com/v1/forecast";

export async function getCurrentTime(latitude, longitude) {

  const url =
    `${TIME_BASE_URL}?` +
    `latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=is_day` +
    `&daily=sunrise,sunset` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch time information.");
  }

  const data = await response.json();

  return {

    timezone: data.timezone,

    currentTime: data.current.time,

    isDay: data.current.is_day,

    sunrise: data.daily.sunrise[0],

    sunset: data.daily.sunset[0]

  };

}