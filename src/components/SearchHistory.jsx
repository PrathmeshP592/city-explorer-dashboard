function SearchHistory({ history, onSelect }) {

  if (history.length === 0) {
    return null;
  }

  return (

    <div className="history-container">

      <h2>🕘 Recent Searches</h2>

      <div className="history-list">

        {history.map((city, index) => (

          <button
            key={index}
            className="history-btn"
            onClick={() => onSelect(city)}
          >
            📍 {city}
          </button>

        ))}

      </div>

    </div>

  );

}

export default SearchHistory;