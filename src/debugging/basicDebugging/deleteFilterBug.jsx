import { useState } from "react";

export default function SavedTrips() {
  const [trips, setTrips] = useState([
    { id: 1, name: "Paris Weekend" },
    { id: 2, name: "Tokyo Food Tour" },
    { id: 3, name: "Lisbon Remote Work Month" },
  ]);

  function removeTrip(id) {
    trips.filter((trip) => trip.id !== id); // Bug 1: Creates a new filtered array but then throws it away. 
  }
  // Fix:
//   function removeTrip(id) {
//     setTrips((prevTrips) => {
//       return prevTrips.filter((trip) => trip.id !== id);
//     });
//   }

  return (
    <section>
      <h2>Saved Trips</h2>

      {trips.map((trip) => (
        <article key={trip.id}>
          <h3>{trip.name}</h3>
          <button onClick={() => removeTrip(trip.id)}>
            Remove
          </button>
        </article>
      ))}
    </section>
  );
}