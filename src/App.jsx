import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [cryptoData, setCryptoData] = useState([]);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=false"
        );
        const data = await res.json();
        setCryptoData(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCrypto();
  }, []);

  // 🔍 Filter based on search
  const filteredCoins = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  // 🔄 Reset visible count when search changes
  useEffect(() => {
    setVisibleCount(20);
  }, [search]);

  return (
    <div className="container">
      <h1>CRYPTO PRICE TRACKING</h1>

      <input
        type="text"
        placeholder="Search Here...."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Logo</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Market Cap</th>
            <th>Price INR</th>
            <th>Circulating Supply</th>
          </tr>
        </thead>

        <tbody>
          {filteredCoins.slice(0, visibleCount).map((coin) => (
            <tr key={coin.id}>
              <td data-label="Rank">{coin.market_cap_rank}</td>

              <td data-label="Logo">
                <img src={coin.image} alt={coin.name} />
              </td>

              <td data-label="Name">{coin.name}</td>

              <td data-label="Symbol">{coin.symbol.toUpperCase()}</td>

              <td data-label="Market Cap">
                {coin.market_cap.toLocaleString()}
              </td>

              <td data-label="Price INR">
                {coin.current_price.toLocaleString()}
              </td>

              <td data-label="Supply">
                {coin.circulating_supply.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔽 Show More Button */}
      {visibleCount < filteredCoins.length && (
        <button
          className="show-more"
          onClick={() => setVisibleCount((prev) => prev + 10)}
        >
          Show More
        </button>
      )}
    </div>
  );
};

export default App;
