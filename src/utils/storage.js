const FAVORITES_KEY = "fora-mini-favorite-advisor-ids";
const ADVISORS_KEY = "fora-mini-advisors";


export function loadFavoriteAdvisorIds() {
  const savedValue = localStorage.getItem(FAVORITES_KEY);

  if (!savedValue) {
    return [];
  }

  try {
    return JSON.parse(savedValue);
  } catch {
    return [];
  }
}

export function saveFavoriteAdvisorIds(favoriteAdvisorIds) {
  localStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(favoriteAdvisorIds)
  );
}

export function loadAdvisors(fallbackAdvisors) {
    const savedValue = localStorage.getItem(ADVISORS_KEY);
  
    if (!savedValue) {
      return fallbackAdvisors;
    }
  
    try {
      return JSON.parse(savedValue);
    } catch {
      return fallbackAdvisors;
    }
  }
  
  export function saveAdvisors(advisors) {
    localStorage.setItem(ADVISORS_KEY, JSON.stringify(advisors));
  }