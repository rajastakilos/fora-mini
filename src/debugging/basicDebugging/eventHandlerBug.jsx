import { useState } from "react";

export default function TripCard() {
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true); // Bug: Only saves it to true: Fix: setSaved(prev => !prev);
  }

  return (
    <article>
      <h2>Paris Weekend</h2>
      <p>Curated by Maya</p>

      <button onClick={handleSave()}>  {/* Bug: calling the function immediately during render.. Fix: Pass reference: handleSave */}
        {saved ? "Saved" : "Save trip"}
      </button>
    </article>
    
  );
}