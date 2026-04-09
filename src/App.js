import { useEffect, useState } from "react";
import SuggestionBar from "./components/SuggestionBar";
import "./styles.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [focusedInput, setFocusedInput] = useState(false);
  const [cache, setCache] = useState({});

  const fetchData = async () => {
    if (cache[query]) {
      // NOTE: Caching
      console.log("CACHE used:", query, cache);
      setSearchData(cache[query]);
      return;
    }
    const response = await fetch(
      `https://dummyjson.com/recipes/search?q=${query}`
    );
    const data = await response.json();
    setSearchData(data?.recipes);
    setCache((prev) => ({ ...prev, [query]: data?.recipes }));

    console.log("API called:", query);
  };
  useEffect(() => {
    // NOTE:  throttling
    const timmer = setTimeout(() => fetchData(), 400);
    return () => clearTimeout(timmer);
  }, [query]);

  return (
    <div className="App">
      <h1>Google</h1>
      <h2>Start searching</h2>

      <div>
        <input
          className="inputbox"
          type={"text"}
          value={query}
          placeholder="enter...."
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => setFocusedInput(false)}
          onFocus={() => setFocusedInput(true)}
        />
        {focusedInput ? <SuggestionBar data={searchData} /> : null}
      </div>
    </div>
  );
}
