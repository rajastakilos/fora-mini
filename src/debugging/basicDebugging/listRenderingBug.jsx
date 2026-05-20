export default function AdvisorList() {
    const advisors = [
      { id: 1, name: "Maya", specialty: "Italy" },
      { id: 2, name: "Leo", specialty: "Japan" },
      { id: 3, name: "Nora", specialty: "Mexico" },
    ];
  
    return (
      <section>
        <h2>Available Advisors</h2>
        {/* Bug: brackets{} require an explicit return */}
        <ul>
          {advisors.map((advisor) => { //
            <li key={advisor.id}>
              {advisor.name} — {advisor.specialty}
            </li>;
          })}
        </ul>

        {/* Fix 1: Explicit return */}
        {/* <ul>
            {advisors.map((advisor) => {
                return (
                <li key={advisor.id}>
                    {advisor.name} — {advisor.specialty}
                </li>
                );
            })}
        </ul> */}

        {/* Fix 2: Implicit return */}
        {/* <ul>
            {advisors.map((advisor) => (
                <li key={advisor.id}>
                {advisor.name} — {advisor.specialty}
                </li>
            ))}
        </ul> */}
      </section>
    );
  }