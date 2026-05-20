import { useCallback } from "react";
import { fetchAdvisors } from "../api/advisorsApi";
import { useAdvisorStore } from "../store/advisorContext";

export function useLoadAdvisors() {
  const { dispatch } = useAdvisorStore();

  const loadAdvisors = useCallback(
    async ({ shouldFail = false } = {}) => {
      dispatch({ type: "LOAD_ADVISORS_START" });

      try {
        const advisors = await fetchAdvisors({ shouldFail });

        dispatch({
          type: "LOAD_ADVISORS_SUCCESS",
          payload: advisors,
        });
      } catch (error) {
        dispatch({
          type: "LOAD_ADVISORS_ERROR",
          payload: "Could not load advisors.",
        });
      }
    },
    [dispatch]
  );

  return { loadAdvisors };
}