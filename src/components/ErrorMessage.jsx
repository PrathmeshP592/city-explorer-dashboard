function ErrorMessage({ message }) {

  return (

    <div className="error-container">

      <div className="error-icon">
        ❌
      </div>

      <h2>

        Something Went Wrong

      </h2>

      <p>

        {message}

      </p>

      <p className="error-note">

        Please check the city name or your internet connection and try again.

      </p>

    </div>

  );

}

export default ErrorMessage;