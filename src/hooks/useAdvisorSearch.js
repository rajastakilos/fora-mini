import { useAdvisorStore } from "../store/advisorContext";

export function useAdvisorSearch() {
  const { state, dispatch } = useAdvisorStore();

  function setSearchText(value) {
    dispatch({
      type: "SET_SEARCH_TEXT",
      payload: value,
    });
  }

  return {
    searchText: state.searchText,
    setSearchText,
  };
}