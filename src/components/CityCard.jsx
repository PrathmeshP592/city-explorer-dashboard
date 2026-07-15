import { formatPopulation } from "../utils/formatPopulation";

function CityCard({ city, population }) {

  if (!city) {
    return null;
  }

  const location =
    city.address.city ||
    city.address.town ||
    city.address.village ||
    city.address.municipality ||
    city.name ||
    "Unknown";

  return (

    <div className="city-card">

      <h2>📍 Location Information</h2>

      <div className="city-details">

        <div className="city-item">

          <h3>🏙 City</h3>

          <p>{location}</p>

        </div>

        <div className="city-item">

          <h3>🗺 State</h3>

          <p>{city.address.state || "N/A"}</p>

        </div>

        <div className="city-item">

          <h3>🌍 Country</h3>

          <p>{city.address.country || "N/A"}</p>

        </div>

        <div className="city-item">

          <h3>👨 Population</h3>

          <p>{formatPopulation(population?.population)}</p>

        </div>

        <div className="city-item">

          <h3>📮 Post Code</h3>

          <p>{city.address.postcode || "N/A"}</p>

        </div>

        <div className="city-item">

          <h3>📍 Latitude</h3>

          <p>{Number(city.lat).toFixed(4)}</p>

        </div>

        <div className="city-item">

          <h3>📍 Longitude</h3>

          <p>{Number(city.lon).toFixed(4)}</p>

        </div>

        <div className="address-card">

          <h3>📌 Complete Address</h3>

          <p>{city.display_name}</p>

        </div>

      </div>

    </div>

  );

}

export default CityCard;