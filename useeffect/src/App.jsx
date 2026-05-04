import { useEffect, useState } from "react";

function PickDate() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (query === "") return;
    fetch(
      `https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard?dates=${query}`,
    )
      .then((res) => res.json())
      .then((results) => {
        setResults(results);
      })
      .catch((err) => console.error(err));
  }, [query]);

  return (
    <div>
      <h2>Search for a sports date</h2>
      <input
        type="date"
        placeholder="Type a date"
        onChange={(e) => setQuery(e.target.value.split(`-`).join(""))}
      />
      <div>{JSON.stringify(results, 2)}</div>
    </div>
  );
}

export default PickDate;
