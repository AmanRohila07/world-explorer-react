function CountryModal({ country, onClose }) {
  if (!country) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>✕</button>

        <img
          src={country.flags?.png || country.flags?.svg}
          alt={country.name?.common}
          className="modal-flag"
        />

        <h2>{country.name?.common}</h2>

        <p><b>Capital:</b> {country.capital?.[0] || "N/A"}</p>
        <p><b>Region:</b> {country.region}</p>
        <p><b>Population:</b> {country.population?.toLocaleString()}</p>

        <p>
          <b>Languages:</b>{" "}
          {country.languages
            ? Object.values(country.languages).join(", ")
            : "N/A"}
        </p>

        <p>
          <b>Currency:</b>{" "}
          {country.currencies
            ? Object.values(country.currencies)[0]?.name
            : "N/A"}
        </p>
      </div>
    </div>
  );
}

export default CountryModal;
