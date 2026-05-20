import { useState } from "react";

function AdvisorCard({ advisor }) {
  const [name, setName] = useState(advisor.name); // Bug 1: advisor.name only used for initial render. If parent changes prop
  // specialty updates, but name still uses local state. 
  // Fix: Delete const [name, setName] = useState(advisor.name);. Do not copy prop into state. 

  return (
    <article>
      <h3>{name}</h3>
      <p>{advisor.specialty}</p>
    </article>
  );
}

export default function AdvisorList() {
  const [advisor, setAdvisor] = useState({
    name: "Maya",
    specialty: "Italy",
  });

  function changeAdvisor() {
    setAdvisor({
      name: "Leo",
      specialty: "Japan",
    });
  }

  return (
    <section>
      <button onClick={changeAdvisor}>Change advisor</button>
      <AdvisorCard advisor={advisor} />
    </section>
  );
}