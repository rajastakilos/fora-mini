import { useState } from "react";

export default function AdvisorCounter() {
  const [savedCount, setSavedCount] = useState(0);

  function handleSave() {
    setSavedCount(savedCount + 1); // Fix: setSavedCount(prev => prev + 1);
    setSavedCount(savedCount + 1); // Fix: setSavedCount(prev => prev + 1);

  }

  return (
    <section>
      <h2>Saved advisors: {savedCount}</h2>
      <button onClick={handleSave}>Save two advisors</button>
    </section>
  );
}

// Q: What does UI show after one click?
// A: 1. Both calls (lines 7 and 8) read the current value (0). So both set 1, and our final answer is 1.


