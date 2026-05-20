import { useEffect, useState } from "react";

export default function AdvisorSearchLogger() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    console.log("Searching for:", query);
  }, []); // Bug: Will not log after first render
// Fix: make useEffect subject to query. 
//   useEffect(() => {
//     console.log("Searching for:", query);
//   }, [query]);

  return (
    <section>
      <h2>Search Advisors</h2>

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search advisors"
      />
    </section>
  );
}