const filteredAdvisors = advisors.filter((advisor) => {
    const matchesQuery = advisor.name.toLowerCase().includes(query.toLowerCase());
  
    const matchesSpecialty =
      selectedSpecialty === "all" ||
      advisor.specialty === selectedSpecialty;
  
    return matchesQuery && matchesSpecialty;
  });


//   Can become:
const filteredAdvisorsMemo = useMemo(() => {
    return advisors.filter((advisor) => {
      const matchesQuery = advisor.name
        .toLowerCase()
        .includes(query.toLowerCase());
  
      const matchesSpecialty =
        selectedSpecialty === "all" ||
        advisor.specialty === selectedSpecialty;
  
      return matchesQuery && matchesSpecialty;
    });
  }, [advisors, query, selectedSpecialty]);

// I would not automatically useMemo this. 
// If the advisor list is small, plain filtering during render is simpler and totally fine.

// I would consider useMemo if the list is large, the filtering is expensive, 
// or the component re-renders often for reasons unrelated to advisors/query/specialty.


// Good useMemo candidate:
// filtering, sorting, grouping, expensive derived calculations

// Not what useMemo is for:
// preventing fetchAdvisors() from calling the API