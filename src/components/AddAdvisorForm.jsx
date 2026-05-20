import { useState } from "react";
import { useAdvisorStore } from "../store/advisorContext";
import { useCreateAdvisor } from "../hooks/useCreateAdvisor";

function AddAdvisorForm() {
  const { state } = useAdvisorStore();
  const { submitAdvisor } = useCreateAdvisor();

  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  const isSubmitting = state.addAdvisorStatus === "loading";

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !specialty.trim() || !location.trim()) {
      return;
    }

    const result = await submitAdvisor({
      name: name.trim(),
      specialty: specialty.trim(),
      location: location.trim(),
    }, 
    // { shouldFail: true } // TODORAJAS: “Force failure.”
    );

    if (result.ok) {
      setName("");
      setSpecialty("");
      setLocation("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {state.addAdvisorStatus === "error" && (
        <p className="empty-state">{state.addAdvisorError}</p>
      )}

      <input
        type="text"
        placeholder="Advisor name"
        value={name}
        disabled={isSubmitting}
        onChange={(event) => setName(event.target.value)}
      />

      <input
        type="text"
        placeholder="Specialty"
        value={specialty}
        disabled={isSubmitting}
        onChange={(event) => setSpecialty(event.target.value)}
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        disabled={isSubmitting}
        onChange={(event) => setLocation(event.target.value)}
      />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add advisor"}
      </button>
    </form>
  );
}

export default AddAdvisorForm;