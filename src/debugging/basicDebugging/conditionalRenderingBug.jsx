import { useState } from "react";

export default function AdvisorProfile() {
  const [selectedAdvisor, setSelectedAdvisor] = useState(null);

  function handleSelectAdvisor() {
    setSelectedAdvisor({
      name: "Maya",
      specialty: "Boutique hotels in Italy",
    });
  }

  return (
    <section>
      <h2>Advisor Profile</h2>

      <button onClick={handleSelectAdvisor}>
        Select advisor
      </button>
     {/* Bug: There in no value for selectedAdvisor. We get a crash because its null.name and null.specialty  */}
     <h3>{selectedAdvisor.name}</h3>
     <p>{selectedAdvisor.specialty}</p>

    {/* Fix:  */}
    {/* {
        selectedAdvisor ? (
            <>
                <h3>{selectedAdvisor.name}</h3>
                <p>{selectedAdvisor.specialty}</p>
            </>
        ) : (
            <p>No Advisor Yet.</p>
        )
    } */}

    </section>
  );
}