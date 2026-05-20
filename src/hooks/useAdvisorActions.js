import { useAdvisorStore } from "../store/advisorContext";

export function useAdvisorActions() {
  const { dispatch } = useAdvisorStore();

  function selectAdvisor(advisor) {
    dispatch({
      type: "SELECT_ADVISOR",
      payload: advisor,
    });
  }

  function clearSelectedAdvisor() {
    dispatch({
      type: "CLEAR_SELECTED_ADVISOR",
    });
  }

  function toggleFavorite(advisorId) {
    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: advisorId,
    });
  }

  function addAdvisor(advisor) {
    dispatch({
      type: "ADD_ADVISOR",
      payload: advisor,
    });
  }

  return {
    selectAdvisor,
    clearSelectedAdvisor,
    toggleFavorite,
    addAdvisor,
  };
}