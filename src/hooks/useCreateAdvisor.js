import { useCallback } from "react";
import { createAdvisor } from "../api/advisorsApi";
import { useAdvisorStore } from "../store/advisorContext";

export function useCreateAdvisor() {
  const { dispatch } = useAdvisorStore();

  const submitAdvisor = useCallback(
    async (advisor, { shouldFail = false } = {}) => {
      dispatch({ type: "ADD_ADVISOR_START" });

      try {
        const createdAdvisor = await createAdvisor(advisor, { shouldFail });

        dispatch({
          type: "ADD_ADVISOR_SUCCESS",
          payload: createdAdvisor,
        });

        return { ok: true };
      } catch (error) {
        dispatch({
          type: "ADD_ADVISOR_ERROR",
          payload: "Could not add advisor.",
        });

        return { ok: false };
      }
    },
    [dispatch]
  );

  return { submitAdvisor };
}