import { formatTime, formatShortTime } from "../utils/formatTime";

function TimeCard({ time }) {

  if (!time) {
    return null;
  }

const currentTime = formatTime(time.currentTime);

const sunrise = formatShortTime(time.sunrise);

const sunset = formatShortTime(time.sunset);


  return (

    <div className="time-card">

      <h2>

        🕒 Time Information

      </h2>

      <div className="time-header">

        <div className="time-icon">

          {time.isDay ? "🌞" : "🌙"}

        </div>

        <div>

          <h1>

            {currentTime}

          </h1>

          <p>

            {time.isDay ? "Day Time" : "Night Time"}

          </p>

        </div>

      </div>

      <div className="time-details">

        <div className="time-item">

          <h3>🌍 Time Zone</h3>

          <p>

            {time.timezone}

          </p>

        </div>

        <div className="time-item">

          <h3>🌅 Sunrise</h3>

          <p>

            {sunrise}

          </p>

        </div>

        <div className="time-item">

          <h3>🌇 Sunset</h3>

          <p>

            {sunset}

          </p>

        </div>

        <div className="time-item">

          <h3>🌓 Current</h3>

          <p>

            {time.isDay ? "🌞 Day" : "🌙 Night"}

          </p>

        </div>

      </div>

    </div>

  );

}

export default TimeCard;