import { useState } from "react";

export default function AdvisorSearch() {
  const [query, setQuery] = useState("");
//   const [advisors, setAdvisors] = useState([ // Fix: Bug 2
//     "Maya",
//     "Leo",
//     "Nora",
//     "Priya",
//   ]);
//   const filteredAdvisors = advisors.filter((advisor) =>
//     advisor.toLowerCase().includes(query.toLowerCase())
//   );

  // Bug/Issue 2: filteredAdvisors derived from query + advisors. Sync bugs.
  const [filteredAdvisors, setFilteredAdvisors] = useState(advisors);
  
  function handleSearch(event) {
    setQuery(event.target.value); // Bug 1: Stale data. 

    const nextFiltered = advisors.filter((advisor) =>
      advisor.toLowerCase().includes(query.toLowerCase()) // Bug 1: So, this is using previous render's query. 
    );

    setFilteredAdvisors(nextFiltered);
  }

//   function handleSearch(event) { // Fix: Bug 1. When we set here, we trigger a re-render. On line 19, no re-render before using query on line 22. 
//     setQuery(event.target.value);
//   }

  return (
    <section>
      <h2>Find an advisor</h2>

      <input
        value={query}
        onChange={handleSearch}
        placeholder="Search advisors"
      />

      <ul>
        {filteredAdvisors.map((advisor) => (
          <li key={advisor}>{advisor}</li>
        ))}
      </ul>
    </section>
  );
}