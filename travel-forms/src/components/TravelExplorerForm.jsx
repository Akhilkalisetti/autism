import React, { useMemo, useState } from "react";

const TravelExplorerForm = () => {
  const [city, setCity] = useState("");
  const [section, setSection] = useState("advice");
  const [minTemp, setMinTemp] = useState("");
  const [maxTemp, setMaxTemp] = useState("");
  const [adviceOpen, setAdviceOpen] = useState(false);
  const [weatherOpen, setWeatherOpen] = useState(false);

  const CITIES = [
    { name: "New York", temp: 18, country: "USA" },
    { name: "Dubai", temp: 38, country: "UAE" },
    { name: "Paris", temp: 22, country: "France" },
    { name: "Tokyo", temp: 20, country: "Japan" },
    { name: "Sydney", temp: 26, country: "Australia" },
  ];

  const COOL_PLACES = ["San Francisco", "Reykjavik", "Vancouver"];
  const HOT_PLACES = ["Dubai", "Bangkok", "Cairo"];

  const bestTimeMap = {
    "New York": "Spring",
    Dubai: "Winter",
    Paris: "Summer",
    Tokyo: "Spring",
    Sydney: "Summer",
  };

  const adviceMap = {
    "New York": {
      sightseeing: {
        text:
          "Visit the Statue of Liberty, Central Park, Times Square, and museums like MoMA and the MET.",
        icon: "🗽",
      },
      culture: {
        text:
          "Walk through Brooklyn neighborhoods, attend Broadway shows, and explore local street art.",
        icon: "🎭",
      },
      food: {
        text:
          "Try classic New York pizza, bagels, street hot dogs, and diverse international cuisines.",
        icon: "🍕",
      },
      weather: {
        text:
          "Spring and fall are best. Pack light jackets; winters can be cold and snowy.",
        icon: "🌤️",
      },
    },
    Dubai: {
      sightseeing: {
        text: "Enjoy desert safaris and luxury shopping.",
        icon: "🏜️",
      },
      culture: {
        text:
          "Respect local customs, attend Dubai Shopping Festival, and explore souks.",
        icon: "🕌",
      },
      food: {
        text: "Try Emirati dishes, seafood, and luxury dining experiences.",
        icon: "🍤",
      },
      weather: {
        text:
          "Best visited in winter (Nov-Mar). Wear lightweight, modest clothing.",
        icon: "☀️",
      },
    },
    Paris: {
      sightseeing: {
        text:
          "Eiffel Tower, Louvre Museum, Notre-Dame, Montmartre, and Seine River cruises.",
        icon: "🗼",
      },
      culture: {
        text: "Explore local cafes, art galleries, and attend cultural festivals.",
        icon: "🎨",
      },
      food: {
        text: "Try croissants, macarons, escargot, cheese, and street-side cafes.",
        icon: "🥐",
      },
      weather: {
        text:
          "Spring and summer are ideal. Carry comfortable shoes for walking and light jackets.",
        icon: "🌤️",
      },
    },
    Tokyo: {
      sightseeing: {
        text:
          "Senso-ji Temple, Shibuya Crossing, Meiji Shrine, Tokyo Tower, and anime districts.",
        icon: "⛩️",
      },
      culture: {
        text: "Experience tea ceremonies, cherry blossom season, and local markets.",
        icon: "🎎",
      },
      food: { text: "Sushi, ramen, tempura, and street food at Tsukiji Market.", icon: "🍣" },
      weather: {
        text:
          "Spring (cherry blossom) and autumn are perfect. Comfortable shoes for city exploration.",
        icon: "🌸",
      },
    },
    Sydney: {
      sightseeing: {
        text: "Sydney Opera House, Harbour Bridge, Bondi Beach, Royal Botanic Garden.",
        icon: "🌉",
      },
      culture: {
        text: "Attend local festivals, explore beaches, and ferry rides across the harbor.",
        icon: "🎡",
      },
      food: { text: "Seafood, Aussie barbecues, cafes, and multicultural cuisine.", icon: "🦞" },
      weather: {
        text:
          "Visit in summer or spring. Bring sun protection, beachwear, and comfortable walking shoes.",
        icon: "☀️",
      },
    },
  };

  const filteredCities = useMemo(() => {
    const min = minTemp === "" ? -Infinity : Number(minTemp);
    const max = maxTemp === "" ? Infinity : Number(maxTemp);
    return CITIES.filter((c) => c.temp >= min && c.temp <= max);
  }, [minTemp, maxTemp]);

  const gradients = {
    cool: "linear-gradient(135deg, #89f7fe, #66a6ff)",
    hot: "linear-gradient(135deg, #ff9966, #ff5e62)",
    bestTime: "linear-gradient(135deg, #f6d365, #fda085)",
    advice: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    weather: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
  };

  const containerStyle = {
    background: gradients[section],
    backgroundSize: "200% 200%",
    animation: "moveGradient 6s ease infinite",
    padding: "24px 12px",
    borderRadius: 20,
  };

  const card = {
    background: "rgba(255,255,255,0.85)",
    borderRadius: 20,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: 900,
    margin: "0 auto",
    padding: 24,
    backdropFilter: "blur(8px)",
  };

  const tabButton = (color, active) => ({
    background: active ? color : "transparent",
    color: active ? "#fff" : "#333",
    border: `2px solid ${color}`,
    margin: 6,
    borderRadius: 25,
    padding: "8px 18px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontWeight: 600,
    boxShadow: active ? "0 3px 10px rgba(0,0,0,0.1)" : "none",
  });

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes moveGradient { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        .fade-in { animation: fadeIn .4s ease; }
        @keyframes fadeIn { from {opacity:0; transform: translateY(8px)} to {opacity:1; transform: translateY(0)} }
      `}</style>
      <div style={card}>
        <h2 style={{ textAlign: "center", marginBottom: 18 }}>🌍 World Explorer</h2>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>
          {[
            { id: "advice", color: "#17a2b8", label: "Travel Advice" },
            { id: "weather", color: "#ffc107", label: "Weather" },
            { id: "cool", color: "#007bff", label: "Cool Places" },
            { id: "hot", color: "#dc3545", label: "Hot Places" },
            { id: "bestTime", color: "#28a745", label: "Best Time" },
          ].map((tab) => (
            <button key={tab.id} style={tabButton(tab.color, section === tab.id)} onClick={() => setSection(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>

        {section === "advice" && (
          <div className="fade-in">
            <label style={{ display: "block", fontWeight: 600 }}>City / Country</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 12, border: "1px solid #ccc", marginTop: 8 }}
            >
              <option value="">Select a city</option>
              {CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <div style={{ marginTop: 12 }}>
              <button
                onClick={() => setAdviceOpen(true)}
                style={{ padding: "10px 16px", borderRadius: 10, background: "#17a2b8", color: "#fff", border: "none" }}
              >
                Get Advice
              </button>
            </div>
            {adviceOpen && city && adviceMap[city] && (
              <div style={{ marginTop: 16, background: "#e8f7fb", padding: 14, borderRadius: 12 }}>
                <p>
                  <strong>{adviceMap[city].sightseeing.icon} Sightseeing:</strong> {adviceMap[city].sightseeing.text}
                </p>
                <p>
                  <strong>{adviceMap[city].culture.icon} Culture:</strong> {adviceMap[city].culture.text}
                </p>
                <p>
                  <strong>{adviceMap[city].food.icon} Food:</strong> {adviceMap[city].food.text}
                </p>
                <p>
                  <strong>{adviceMap[city].weather.icon} Weather:</strong> {adviceMap[city].weather.text}
                </p>
              </div>
            )}
          </div>
        )}

        {section === "weather" && (
          <div className="fade-in">
            <label style={{ display: "block", fontWeight: 600 }}>City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 12, border: "1px solid #ccc", marginTop: 8 }}
            >
              <option value="">Select a city</option>
              {CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <div style={{ marginTop: 12 }}>
              <button
                onClick={() => setWeatherOpen(true)}
                style={{ padding: "10px 16px", borderRadius: 10, background: "#ffc107", color: "#222", border: "none" }}
              >
                Get Weather
              </button>
            </div>
            {weatherOpen && city && (
              <div style={{ marginTop: 16, background: "#f7f7f7", padding: 14, borderRadius: 12 }}>
                <p style={{ margin: 0 }}>
                  Temperature in {city}: {CITIES.find((c) => c.name === city)?.temp ?? "—"}°C, Country: {CITIES.find((c) => c.name === city)?.country}
                </p>
              </div>
            )}
          </div>
        )}

        {section === "cool" && (
          <div className="fade-in" style={{ textAlign: "center" }}>
            <h4>❄️ Cool Places</h4>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
              {COOL_PLACES.map((p) => (
                <li key={p} style={{ margin: "6px 0" }}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}

        {section === "hot" && (
          <div className="fade-in" style={{ textAlign: "center" }}>
            <h4>🔥 Hot Places</h4>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
              {HOT_PLACES.map((p) => (
                <li key={p} style={{ margin: "6px 0" }}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}

        {section === "bestTime" && (
          <div className="fade-in">
            <h4>🗓️ Best Time to Visit</h4>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", marginTop: 10 }}>
                <thead style={{ background: "#f1f3f5" }}>
                  <tr>
                    <th style={{ textAlign: "left", padding: 8 }}>City</th>
                    <th style={{ textAlign: "left", padding: 8 }}>Best Time</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(bestTimeMap).map((c) => (
                    <tr key={c}>
                      <td style={{ padding: 8 }}>{c}</td>
                      <td style={{ padding: 8 }}>{bestTimeMap[c]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="fade-in" style={{ marginTop: 20 }}>
          <h4>🔎 Search Cities by Temperature</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 10 }}>
            <div>
              <label style={{ fontWeight: 600 }}>Min (°C)</label>
              <input
                type="number"
                value={minTemp}
                onChange={(e) => setMinTemp(e.target.value)}
                placeholder="e.g., 15"
                style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ccc", marginTop: 6 }}
              />
            </div>
            <div>
              <label style={{ fontWeight: 600 }}>Max (°C)</label>
              <input
                type="number"
                value={maxTemp}
                onChange={(e) => setMaxTemp(e.target.value)}
                placeholder="e.g., 25"
                style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ccc", marginTop: 6 }}
              />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            {filteredCities.length ? (
              <ul style={{ listStyle: "none", padding: 0 }}>
                {filteredCities.map((c) => (
                  <li key={c.name} style={{ padding: "8px 0" }}>
                    {c.name} — {c.temp}°C
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#666" }}>No cities in this range yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelExplorerForm;
