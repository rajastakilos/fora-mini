import { useEffect } from "react";
import { useAdvisorStore } from "../store/advisorContext";
import { useLoadAdvisors } from "./useLoadAdvisors";

export function useEnsureAdvisorsLoaded() {
  const { state } = useAdvisorStore();
  const { loadAdvisors } = useLoadAdvisors();

  useEffect(() => {
    if (state.status !== "idle") {
      return;
    }

    loadAdvisors();
  }, [state.status, loadAdvisors]); // TODORAJAS: “I used useCallback to stabilize the async load function so it can safely be used as a dependency of an effect.”
}