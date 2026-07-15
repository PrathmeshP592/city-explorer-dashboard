# 🌍 City Explorer Dashboard

A modern and responsive React-based dashboard that allows users to search for any city in the world and instantly view detailed information including location details, weather, local time, air quality, and population.

This project is built using **React + Vite** and integrates multiple public APIs to provide real-time city information through a clean and user-friendly interface.

---

# ✨ Features

- 🔍 Search any city in the world
- 📍 Detailed location information
- 🌡 Current weather information
- 🕒 Local time and timezone
- 🌅 Sunrise & Sunset timings
- 🌫 Air Quality Index (AQI)
- 👨 Population information
- 💾 Recent search history using Local Storage
- ⚡ Fast API requests using Promise.all()
- 📱 Fully responsive design

---

# 🛠 Tech Stack

### Frontend

- React 19
- Vite
- JavaScript (ES6+)
- CSS3
- HTML5

### APIs

- OpenStreetMap Nominatim API
- Open-Meteo Weather API
- Open-Meteo Air Quality API
- GeoDB Cities API (RapidAPI)

---

# 📂 Project Structure

```text
city-explorer-dashboard
│
├── public
│
├── src
│   ├── assets
│   │   └── earth.svg
│   │
│   ├── components
│   │   ├── AQICard.jsx
│   │   ├── CityCard.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Loader.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SearchHistory.jsx
│   │   ├── TimeCard.jsx
│   │   └── WeatherCard.jsx
│   │
│   ├── services
│   │   ├── airApi.js
│   │   ├── cityApi.js
│   │   ├── populationApi.js
│   │   ├── timeApi.js
│   │   └── weatherApi.js
│   │
│   ├── utils
│   │   ├── formatPopulation.js
│   │   └── formatTime.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone https://github.com/PrathmeshP592/city-explorer-dashboard.git
```

## 2. Navigate to the project directory

```bash
cd city-explorer-dashboard
```

## 3. Install dependencies

```bash
npm install
```

## 4. Create a `.env` file

Create a `.env` file in the root directory.

Add your RapidAPI key.

```env
VITE_RAPID_API_KEY=YOUR_RAPID_API_KEY
```

## 5. Start the development server

```bash
npm run dev
```

Open the application in your browser using the local URL shown in the terminal.

---

# 🌐 APIs Used

## 📍 OpenStreetMap Nominatim API

Provides:

- City
- State
- Country
- Latitude
- Longitude
- Complete Address

---

## 🌤 Open-Meteo Weather API

Provides:

- Current Temperature
- Feels Like Temperature
- Humidity
- Wind Speed

---

## 🕒 Open-Meteo Time API

Provides:

- Local Time
- Time Zone
- Sunrise
- Sunset
- Day / Night Status

---

## 🌫 Open-Meteo Air Quality API

Provides:

- European AQI
- PM2.5
- PM10
- Carbon Monoxide (CO)
- Nitrogen Dioxide (NO₂)
- Ozone (O₃)

---

## 👨 GeoDB Cities API

Provides:

- Population Data

---

# 🔮 Future Improvements

- ⭐ Favorite Cities
- 🗺 Interactive Map
- 📈 7-Day Weather Forecast
- 🌙 Dark Mode
- 🌡 Temperature Unit Toggle (°C / °F)
- 🌐 Multi-language Support

---

# 👨‍💻 Author

**Prathmesh Pawar**

**GitHub**

https://github.com/PrathmeshP592

**LinkedIn**

https://www.linkedin.com/in/prathamesh-pawar-221777224/

---

# 📄 License

This project is created for learning and portfolio purposes.

---