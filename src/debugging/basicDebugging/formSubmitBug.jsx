import { useState } from "react";

export default function AdvisorForm() {
  const [name, setName] = useState("");
  const [advisors, setAdvisors] = useState([]);

  function handleSubmit(event) { // Bug 1: We get a default form submission. Reloads / navigates the page. May wipe out React state. 
    // Fix 1: event.preventDefault();
    setAdvisors(prev => [...prev, name]);
    setName("");
  }

  return (
    <section>
      <h2>Add Advisor</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Advisor name"
        />

        <button>Add</button>
      </form>

      <ul>
        {advisors.map((advisor) => (
          <li key={advisor}>{advisor}</li>
        ))}
      </ul>
    </section>
  );
}