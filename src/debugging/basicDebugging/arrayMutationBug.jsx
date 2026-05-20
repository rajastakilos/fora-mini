import { useState } from "react";

export default function SavedAdvisors() {
  const [advisors, setAdvisors] = useState(["Maya", "Leo"]);

  function handleAddAdvisor() {
    advisors.push("Nora");
    setAdvisors(advisors); // Bug: React receives same array reference and won't re-render. 
    // Fix: setAdvisors([...advisors, "Nora"]); 
  }

  return (
    <section>
      <h2>Saved Advisors</h2>
      <button onClick={handleAddAdvisor}>Add Nora</button>

      <ul>
        {advisors.map((advisor) => (
          <li key={advisor}>{advisor}</li>
        ))}
      </ul>
    </section>
  );
}