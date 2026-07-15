function AQICard({ air }) {

  if (!air) {
    return null;
  }

  function getAQIInfo(aqi) {

    if (aqi <= 20) {
      return {
        status: "Excellent",
        color: "#2ecc71",
        // emoji: "🟢"
      };
    }

    if (aqi <= 40) {
      return {
        status: "Good",
        color: "#27ae60",
        // emoji: "🟢"
      };
    }

    if (aqi <= 60) {
      return {
        status: "Moderate",
        color: "#f1c40f",
        // emoji: "🟡"
      };
    }

    if (aqi <= 80) {
      return {
        status: "Poor",
        color: "#e67e22",
        // emoji: "🟠"
      };
    }

    if (aqi <= 100) {
      return {
        status: "Very Poor",
        color: "#e74c3c",
        // emoji: "🔴"
      };
    }

    return {
      status: "Hazardous",
      color: "#8e44ad",
      // emoji: "🟣"
    };

  }

  const aqi = getAQIInfo(air.european_aqi);

  return (

    <div className="aqi-card">

      <h2>

        🌫 Air Quality

      </h2>

      <div className="aqi-header">

        <div
          className="aqi-circle"
          style={{
            backgroundColor: aqi.color
          }}
        >
          {air.european_aqi}
        </div>

        <div>

          <h1>

            {aqi.emoji} {aqi.status}

          </h1>

          <p>

            European AQI

          </p>

        </div>

      </div>

      <div className="aqi-details">

        <div className="aqi-item">

          <h3>🌫 PM2.5</h3>

          <p>

            {air.pm2_5} µg/m³

          </p>

        </div>

        <div className="aqi-item">

          <h3>🌪 PM10</h3>

          <p>

            {air.pm10} µg/m³

          </p>

        </div>

        <div className="aqi-item">

          <h3>🛻 CO</h3>

          <p>

            {air.carbon_monoxide} µg/m³

          </p>

        </div>

        <div className="aqi-item">

          <h3>🏭 NO₂</h3>

          <p>

            {air.nitrogen_dioxide} µg/m³

          </p>

        </div>

        <div className="aqi-item">

          <h3>☀ O₃</h3>

          <p>

            {air.ozone} µg/m³

          </p>

        </div>

      </div>

    </div>

  );

}

export default AQICard;