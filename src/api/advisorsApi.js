import { initialAdvisors } from "../data/initialAdvisors";

/**
 * Runs in the browser. `console.log` output appears in DevTools → Console, not in the terminal where `npm run dev` runs.
 */
// export function fetchAdvisors() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(initialAdvisors);
//     }, 2000);
//   });
// }

export function fetchAdvisors({ shouldFail = false } = {}) {
    console.log("API: fetchAdvisors called");
  
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          console.log("API: rejecting advisors request");
          reject(new Error("Failed to fetch advisors"));
          return;
        }
  
        console.log("API: resolving advisors");
        resolve(initialAdvisors);
      }, 1500);
    });
}

export function createAdvisor(advisor, { shouldFail = false } = {}) {
    console.log("API: createAdvisor called");
  
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          console.log("API: rejecting create advisor request");
          reject(new Error("Failed to create advisor"));
          return;
        }
  
        console.log("API: resolving created advisor");
  
        resolve({
          ...advisor,
          id: crypto.randomUUID(),
        });
      }, 1000);
    });
}

export function saveFavoriteAdvisor(advisorId, { shouldFail = false } = {}) {
    console.log("API: saveFavoriteAdvisor called");
  
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          console.log("API: rejecting favorite request");
          reject(new Error("Failed to save favorite"));
          return;
        }
  
        console.log("API: resolving favorite request");
        resolve({ advisorId });
      }, 800);
    });
  }

//   Read async:
//   load → loading → success/error → retry
  
//   Write async:
//   submit → submitting → success/error → disable controls
  
//   Optimistic async:
//   update UI immediately → server call → keep or rollback 

// idle      = nothing started yet
// loading   = request in flight
// success   = data loaded
// error     = request failed