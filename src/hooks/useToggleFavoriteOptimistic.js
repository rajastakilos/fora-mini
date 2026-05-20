import { useCallback } from "react";
import { saveFavoriteAdvisor } from "../api/advisorsApi";
import { useAdvisorStore } from "../store/advisorContext";

export function useToggleFavoriteOptimistic() {
  const { dispatch } = useAdvisorStore();

  const toggleFavoriteOptimistic = useCallback(
    async (advisorId, { shouldFail = false } = {}) => {
      dispatch({ type: "CLEAR_FAVORITE_ERROR" });

      // Optimistic update: update UI immediately.
      dispatch({
        type: "TOGGLE_FAVORITE",
        payload: advisorId,
      });

      try {
        await saveFavoriteAdvisor(advisorId, { shouldFail });
      } catch (error) {
        // Rollback: undo the optimistic toggle.
        dispatch({
          type: "TOGGLE_FAVORITE",
          payload: advisorId,
        });

        dispatch({
          type: "SET_FAVORITE_ERROR",
          payload: "Could not update favorite. Please try again.",
        });
      }
    },
    [dispatch]
  );

  return { toggleFavoriteOptimistic };
}