import React, { useEffect, useState } from "react";
import { getStats } from "../api";

export default function Stats() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getStats().then(setData);
  }, []);

  return (
    <div>
      <h2>Statistics</h2>
      {data.map((s, i) => (
        <div key={i}>
          <p>Short: {s.shortUrl}</p>
          <p>Clicks: {s.clicks}</p>
          <ul>
            {s.clickDetails.map((c, j) => (
              <li key={j}>{c.timestamp} - {c.source}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}