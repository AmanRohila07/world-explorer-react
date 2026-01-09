function CountryCard({ country, onSelect }) {
  const population = country.population
    ? country.population.toLocaleString()
    : "N/A";

  const male = country.population
    ? Math.round(country.population * 0.51).toLocaleString()
    : "N/A";

  const female = country.population
    ? Math.round(country.population * 0.49).toLocaleString()
    : "N/A";

  const currency = country.currencies
    ? Object.values(country.currencies)?.[0]?.name || "N/A"
    : "N/A";

  return (
    <div
      className="country-card"
      onClick={() => onSelect(country)}
    >
      <div className="flag-wrapper">
        <img
          src={country.flags?.png || country.flags?.svg}
          alt={country.name?.common}
        />
      </div>

      <div className="card-content">
        <h2>{country.name?.common}</h2>

        <p><span>Capital:</span> {country.capital?.[0] || "N/A"}</p>
        <p><span>Region:</span> {country.region || "N/A"}</p>
        <p><span>Population:</span> {population}</p>
        <p><span>Male:</span> {male}</p>
        <p><span>Female:</span> {female}</p>
        <p><span>Currency:</span> {currency}</p>
      </div>
    </div>
  );
}

export default CountryCard;