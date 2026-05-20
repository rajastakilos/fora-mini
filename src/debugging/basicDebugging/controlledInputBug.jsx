import { useState } from "react";

export default function DestinationSearch() {
  const [query, setQuery] = useState("");

  function handleChange() { // Bug: Didn't pass event here. Handler must receive it. Fix: handleChange(event)
    setQuery(event.target.value);
  }

  return (
    <section>
      <h2>Find a destination</h2>

      <input
        value={query}
        onChange={handleChange}
        placeholder="Search destinations"
      />

      <p>Searching for: {query}</p>
    </section>
  );
}