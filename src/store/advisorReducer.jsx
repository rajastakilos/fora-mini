export const initialState = {
    advisors: [],
    searchText: "",
    selectedAdvisor: null,
    favoriteAdvisorIds: [],
    status: "idle",
    error: null,
    addAdvisorStatus: "idle",
    addAdvisorError: null,
    favoriteError: null,
  };
  
  export function advisorReducer(state, action) {
    switch (action.type) {
      case "SET_SEARCH_TEXT":
        return {
          ...state,
          searchText: action.payload,
        };
  
      case "SELECT_ADVISOR":
        return {
          ...state,
          selectedAdvisor: action.payload,
        };
  
      case "CLEAR_SELECTED_ADVISOR":
        return {
          ...state,
          selectedAdvisor: null,
        };
  
      case "TOGGLE_FAVORITE": {
        const advisorId = action.payload;
        const isFavorite = state.favoriteAdvisorIds.includes(advisorId);
  
        return {
          ...state,
          favoriteAdvisorIds: isFavorite
            ? state.favoriteAdvisorIds.filter((id) => id !== advisorId)
            : [...state.favoriteAdvisorIds, advisorId],
        };
      }
  
      case "ADD_ADVISOR":
        return {
          ...state,
          advisors: [...state.advisors, action.payload],
        };
      
      case "LOAD_ADVISORS_START":
        return {
          ...state,
          status: "loading",
          error: null,
        };

      case "LOAD_ADVISORS_SUCCESS":
        return {
          ...state,
          status: "success",
          advisors: action.payload,
          error: null,
        };

      case "LOAD_ADVISORS_ERROR":
        return {
          ...state,
          status: "error",
          error: action.payload,
        };

        case "ADD_ADVISOR_START":
          return {
            ...state,
            addAdvisorStatus: "loading",
            addAdvisorError: null,
          };
        
        case "ADD_ADVISOR_SUCCESS":
          return {
            ...state,
            addAdvisorStatus: "success",
            addAdvisorError: null,
            advisors: [...state.advisors, action.payload],
          };
        
        case "ADD_ADVISOR_ERROR":
          return {
            ...state,
            addAdvisorStatus: "error",
            addAdvisorError: action.payload,
          };
          
        case "SET_FAVORITE_ERROR":
          return {
            ...state,
            favoriteError: action.payload,
          };
        
        case "CLEAR_FAVORITE_ERROR":
          return {
            ...state,
            favoriteError: null,
          };

      default:
        return state;
    }
  }