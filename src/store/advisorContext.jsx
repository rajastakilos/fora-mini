import { createContext, useContext, useEffect, useReducer } from "react";
import { advisorReducer, initialState } from "./advisorReducer";
import {
  loadFavoriteAdvisorIds,
  saveFavoriteAdvisorIds,
} from "../utils/storage";

const AdvisorContext = createContext(null);

export function AdvisorProvider({ children }) {
  const [state, dispatch] = useReducer(advisorReducer, {
    ...initialState,
    advisors: [],
    favoriteAdvisorIds: loadFavoriteAdvisorIds(),
  });

  useEffect(() => {
    saveFavoriteAdvisorIds(state.favoriteAdvisorIds);
  }, [state.favoriteAdvisorIds]);

  return (
    <AdvisorContext.Provider value={{ state, dispatch }}>
      {children}
    </AdvisorContext.Provider>
  );
}

export function useAdvisorStore() {
  const context = useContext(AdvisorContext);

  if (!context) {
    throw new Error("useAdvisorStore must be used inside AdvisorProvider");
  }

  return context;
}