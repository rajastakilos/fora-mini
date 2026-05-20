import { useState, useEffect } from "react";

export default function ForaMini() {
  const [query, setQuery] = useState("");
  const [selectedAdvisor, setSelectedAdvisor] = useState(null); // Bug 6: No default for selectedAdvisor, so page crashes before we can click. 
  const [savedTrips, setSavedTrips] = useState([
    { id: 1, name: "Paris Weekend", saved: false },
    { id: 2, name: "Tokyo Food Tour", saved: false },
    { id: 3, name: "Lisbon Remote Work Month", saved: false },
  ]);

  const [filteredTrips, setFilteredTrips] = useState(savedTrips); // Bug 3: do not store filteredTrips separately. Derive it during render.

  useEffect(() => {
    console.log("Searching for:", query);
  }, []); // Bug 2: This is meant to log after every query, but we will only see it on mount. Fix: We need to add query to the dependency array. 

  function handleSearch(event) {
    setQuery(event.target.value); // Bug 3: This value will update, but...

    const nextFilteredTrips = savedTrips.filter((trip) => {
      return trip.name.toLowerCase().includes(query.toLowerCase()); // Bug 3: But it won't update for this value of query. There is a gap. // Fix: Put setQuery into its own function.
    });

    setFilteredTrips(nextFilteredTrips);
  }

  function selectAdvisor() {
    setSelectedAdvisor({
      name: "Maya",
      specialty: "Boutique hotels in Italy",
    });
  }

  function saveTrip(id) {
    const trip = savedTrips.find((trip) => trip.id === id);
    trip.saved = true;
    setSavedTrips(savedTrips); // Bug 5: This modifies the object in place in savedTrips. Fix: map over the savedTrips array, update the desired trip, and save to state.
  }

  function removeTrip(id) {
    savedTrips.filter((trip) => trip.id !== id); // Bug 4: When we click removeTrip we update savedTrips but throw this away. Fix: put the filtered result into state with a setter. 
  }

  return (
    <main>
      <h1>Fora Mini</h1>

      <section>
        <h2>Search trips</h2>

        <input
          value={query}
          onChange={handleSearch}
          placeholder="Search trips"
        />

        <p>Searching for: {query}</p>
      </section>

      <section>
        <h2>Advisor</h2>
        {/* Bug 1: We call this immediately instead of storing the reference. Fix: Pass just selectAdvisor */}
        <button onClick={selectAdvisor()}> 
          Select advisor
        </button>

        <h3>{selectedAdvisor.name}</h3>
        <p>{selectedAdvisor.specialty}</p>
      </section>

      <section>
        <h2>Trips</h2>

        {filteredTrips.map((trip) => { // Bug 7: No return. Either use => { return ...} or => (...)
          <article key={trip.id}>
            <h3>{trip.name}</h3>
            <p>{trip.saved ? "Saved" : "Not saved"}</p>

            <button onClick={() => saveTrip(trip.id)}>
              Save
            </button>

            <button onClick={() => removeTrip(trip.id)}>
              Remove
            </button>
          </article>;
        })}
      </section>
    </main>
  );
}