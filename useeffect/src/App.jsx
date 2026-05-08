import { useEffect, useState } from "react";
import Competition from "./Competition";
import "./App.css";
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
        console.log(results);
      })
      .catch((err) => console.error(err));
  }, [query]);

  return (
    <div>
      <h2>ESPN</h2>
      <input
        type="date"
        placeholder="Type a date"
        onChange={(e) => setQuery(e.target.value.split(`-`).join(""))}
      />
      {
        results &&
          results.events.map((e, i) => (
            <Competition competition={e} key={i}></Competition>
          ))

        /* <Competition competition={results}></Competition> */
      }

      {
        //<div>{JSON.stringify(results, 2)}</div>
      }
    </div>
  );
}

export default PickDate;
