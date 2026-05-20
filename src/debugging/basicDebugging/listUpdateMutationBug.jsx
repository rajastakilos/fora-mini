import { useState } from "react";

export default function DestinationList() {
  const [destinations, setDestinations] = useState([
    { id: 1, name: "Paris", saved: false },
    { id: 2, name: "Tokyo", saved: false },
    { id: 3, name: "Lisbon", saved: false },
  ]);

  function saveDestination(id) {
    const destination = destinations.find((item) => item.id === id);
    destination.saved = true;      // Bug 1: mutates object inside state
    setDestinations(destinations); // Bug 2: reuses same array reference

    // Fix: 
    // setDestinations((prevDestinations) => {
    //     return prevDestinations.map((destination) => { // Note: map returns a new array in JS. 
    // 
    //       if (destination.id !== id) {
    //         return destination;
    //       }
    
    //       return {
    //         ...destination,
    //         saved: true,
    //       };
    //     });
    //   });
  }

  return (
    <section>
      <h2>Destinations</h2>

      {destinations.map((destination) => (
        <article key={destination.id}>
          <h3>{destination.name}</h3>
          <p>{destination.saved ? "Saved" : "Not saved"}</p>
          <button onClick={() => saveDestination(destination.id)}>
            Save
          </button>
        </article>
      ))}
    </section>
  );
}