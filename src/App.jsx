import { useEffect, useState } from "react";
import "./App.css";

import earth from "./assets/earth.svg";

import SearchBar from "./components/SearchBar";
import SearchHistory from "./components/SearchHistory";
import CityCard from "./components/CityCard";
import WeatherCard from "./components/WeatherCard";
import TimeCard from "./components/TimeCard";
import AQICard from "./components/AQICard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

import { getCity } from "./services/cityApi";
import { getWeather } from "./services/weatherApi";
import { getCurrentTime } from "./services/timeApi";
import { getAirQuality } from "./services/airApi";
import { getPopulation } from "./services/populationApi";

function App() {

  const [cityData, setCityData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [timeData, setTimeData] = useState(null);
  const [airData, setAirData] = useState(null);
  const [populationData, setPopulationData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchHistory, setSearchHistory] = useState(() => {

    const savedHistory = localStorage.getItem("cityHistory");

    return savedHistory ? JSON.parse(savedHistory) : [];

  });

  useEffect(() => {

    localStorage.setItem(
      "cityHistory",
      JSON.stringify(searchHistory)
    );

  }, [searchHistory]);

  async function handleSearch(cityName) {

    if (!cityName.trim()) return;

    try {

      setLoading(true);
      setError("");

      const city = await getCity(cityName);

      const latitude = Number(city.lat);
      const longitude = Number(city.lon);

      const [

        weather,
        time,
        air,
        population

      ] = await Promise.all([

        getWeather(latitude, longitude),

        getCurrentTime(latitude, longitude),

        getAirQuality(latitude, longitude),

        getPopulation(city)

      ]);

      setCityData(city);
      setWeatherData(weather);
      setTimeData(time);
      setAirData(air);
      setPopulationData(population);

      const cityDisplayName =

        city.address.city ||
        city.address.town ||
        city.address.village ||
        city.address.municipality ||
        city.display_name;

      setSearchHistory((previousHistory) => {

        const updatedHistory = [

          cityDisplayName,

          ...previousHistory.filter(

            (item) => item !== cityDisplayName

          )

        ];

        return updatedHistory.slice(0, 10);

      });

    }

    catch (err) {

      setError(err.message);

      setCityData(null);
      setWeatherData(null);
      setTimeData(null);
      setAirData(null);
      setPopulationData(null);

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <div className="app">

      <header>

        <div className="title-container">

          <img
            src={earth}
            alt="Earth"
            className="earth-icon"
          />

          <h1>

            City Explorer Dashboard

          </h1>

        </div>

        <p>

          Search any city around the world

        </p>

      </header>

      <SearchBar onSearch={handleSearch} />

      <SearchHistory
        history={searchHistory}
        onSelect={handleSearch}
      />

      {loading && <Loader />}

      {error &&

        <ErrorMessage
          message={error}
        />

      }

      {

        !loading && cityData &&

        <>

          <CityCard
            city={cityData}
            population={populationData}
          />

          <div className="dashboard-grid">

            <WeatherCard weather={weatherData} />

            <TimeCard time={timeData} />

            <AQICard air={airData} />

          </div>

        </>

      }

    </div>

  );

}

export default App;