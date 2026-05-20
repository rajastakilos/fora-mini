import { useAdvisorStore } from "../store/advisorContext";

export function useFilteredAdvisors() {
  const { state } = useAdvisorStore();

  const { advisors, searchText } = state;

  const filteredAdvisors = advisors.filter((advisor) => {
    const search = searchText.toLowerCase();

    return (
      advisor.name.toLowerCase().includes(search) ||
      advisor.specialty.toLowerCase().includes(search) ||
      advisor.location.toLowerCase().includes(search)
    );
  });

  return filteredAdvisors;
}