import { useState } from "react";

export default function FiltersPanel() {
  const [showLuxuryOnly, setShowLuxuryOnly] = useState(false);

  function toggleLuxury() {
    setShowLuxuryOnly(!showLuxuryOnly); // Bug: Both lines read same render snapshot: So false => true for both lines 7 and 8.
    setShowLuxuryOnly(!showLuxuryOnly);

    // Fix: If the next state depends on the previous state, use the functional updater.
    setShowLuxuryOnly(prev => !prev);
    setShowLuxuryOnly(prev => !prev);
  }

  return (
    <section>
      <h2>Advisor Filters</h2>

      <button onClick={toggleLuxury}>
        {showLuxuryOnly ? "Showing luxury only" : "Showing all advisors"}
      </button>
    </section>
  );
}