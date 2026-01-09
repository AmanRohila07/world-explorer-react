import { useEffect, useState } from "react";
import CountryCard from "./components/CountryCard";
import CountryModal from "./components/CountryModal";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,currencies,languages"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await res.json();
        setCountries(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Unable to load country data");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) =>
    country?.name?.common
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading countries...</h2>;
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        {error}
      </h2>
    );
  }

  return (
    <div className="app">
      <h1>🌍 World Explorer</h1>

      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <p style={{ textAlign: "center" }}>
        {filteredCountries.length} countries found
      </p>

      <div className="cards-container">
        {filteredCountries.map((country, index) => (
          <CountryCard
            key={index}
            country={country}
            onSelect={setSelectedCountry}
          />
        ))}
      </div>

      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
        />
      )}
    </div>
  );
}

export default App;
