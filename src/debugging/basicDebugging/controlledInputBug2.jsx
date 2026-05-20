import { useState } from "react";

export default function AdvisorForm() {
  const [name, setName] = useState("");

  return (
    <section>
      <h2>Add Advisor</h2>
      {/* Bug: Type in input but nothing appears */}
      {/* Fix: onChange */}
      <input
        value={name}
        //   onChange={(event) => setName(event.target.value)} 
        placeholder="Advisor name"
      />

      <p>New advisor: {name}</p>
    </section>
  );
}