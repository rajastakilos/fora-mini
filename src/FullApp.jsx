import './App.css'
// import AdvisorCard from './components/AdvisorCard'
// import AddAdvisorForm from './components/AddAdvisorForm'
// import AdvisorList from './components/AdvisorList'
import Hero from './components/Hero'
// import SearchBox from './components/SearchBox'
// import SelectedAdvisorPanel from './components/SelectedAdvisorPanel'
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdvisorsPage from "./pages/AdvisorsPage";
import AdvisorDetailPage from "./pages/AdvisorDetailPage";
import FavoritesPage from "./pages/FavoritesPage";


// import { useReducer } from "react";
// import { advisorReducer, initialState } from "./store/advisorReducer";
// import { useState } from 'react'
// import { initialAdvisors } from "./data/initialAdvisors";

function App() {
  // State 1: useState
  // const [advisors, setAdvisors] = useState(initialAdvisors); // All setters trigger a re-render. 
  // const [selectedAdvisor, setSelectedAdvisor] = useState(null);
  // const [favoriteAdvisorIds, setFavoriteAdvisorIds] = useState([]);
  // const [searchText, setSearchText] = useState("");

  // State 2: useReducers
  // const [state, dispatch] = useReducer(advisorReducer, {
  //   ...initialState,
  //   advisors: initialAdvisors,
  // });
  // const {
  //   advisors,
  //   searchText,
  //   selectedAdvisor,
  //   favoriteAdvisorIds,
  // } = state;

  // State 3: Use context so we aren't passing props multiple children. 
  // const { state, dispatch } = useAdvisorStore(); Only needed while we had some components on reducers and some on AdvisorProvider

  // Derived State: filteredAdvisors from advisors and searchText. 
  // const filteredAdvisors = advisors.filter((advisor) => { // Don't make this its own search state. It can be recalculated from the search text..
  //   const search = searchText.toLowerCase();

  //   return (
  //     advisor.name.toLowerCase().includes(search) ||
  //     advisor.specialty.toLowerCase().includes(search) ||
  //     advisor.location.toLowerCase().includes(search)
  //   );
  // });

  // Replaced by logic in advisorReducer.js
  // function toggleFavorite(advisorId) {
  //   if (favoriteAdvisorIds.includes(advisorId)) {
  //     setFavoriteAdvisorIds(
  //       favoriteAdvisorIds.filter((id) => id !== advisorId)
  //     );
  //   } else {
  //     // Pattern: Create a new array. favoriteAdvisorIds.push(advisorId) mutates the existing array.
  //     // Issue: If you mutate the existing array React won't update because React states updates are based on identity/ reference.
  //     setFavoriteAdvisorIds([...favoriteAdvisorIds, advisorId]);
  //   }
  // }

  // Replaced by dispatch. 
  // function addAdvisor(newAdvisor) {
  //   setAdvisors([...advisors, newAdvisor]);
  // }

  // Use with useReducer. Removed with use of context. 
  // function handleSearchChange(value) {
  //   dispatch({ type: "SET_SEARCH_TEXT", payload: value });
  // }
  
  // function handleViewAdvisor(advisor) {
  //   dispatch({ type: "SELECT_ADVISOR", payload: advisor });
  // }
  
  // function handleClearSelectedAdvisor() {
  //   dispatch({ type: "CLEAR_SELECTED_ADVISOR" });
  // }
  
  // function handleToggleFavorite(advisorId) {
  //   dispatch({ type: "TOGGLE_FAVORITE", payload: advisorId });
  // }
  
  // function handleAddAdvisor(advisor) {
  //   dispatch({ type: "ADD_ADVISOR", payload: advisor });
  // }

  return (
    // class is a reserved word in JS. That is why we use className. 
    <main className="app"> 
      <Hero/>
      {/* Search Box Iterations */}
      {/* <SearchBox /> */}
      {/* <SearchBox
        searchText={searchText}
        // onSearchChange={setSearchText}       
        onSearchChange={handleSearchChange}
      /> */}
      {/* <input
        type="text"
        placeholder="Search by name, specialty, or location"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      /> */}

      {/* AddAdvisorForm iterations */}
      {/* <AddAdvisorForm /> */}
      {/* <AddAdvisorForm 
        onAddAdvisor={handleAddAdvisor}
      /> */}

      {/* AdvislorList iterations */}
      {/* <AdvisorList /> */}
      {/* <AdvisorList
        advisors={filteredAdvisors}
        favoriteAdvisorIds={favoriteAdvisorIds}
        // onViewAdvisor={setSelectedAdvisor}
        onViewAdvisor={handleViewAdvisor}
        // onToggleFavorite={toggleFavorite}
        onToggleFavorite={handleToggleFavorite}
      /> */}
      {/* {filteredAdvisors.length === 0
        ? (<p>No advisors found</p>)
        : (filteredAdvisors.map((advisor) => (
          <AdvisorCard
            key={advisor.id}
            name={advisor.name}
            specialty={advisor.specialty}
            location={advisor.location}
            onView={() => setSelectedAdvisor(advisor)}
            isFavorite={favoriteAdvisorIds.includes(advisor.id)}
            onToggleFavorite={() => toggleFavorite(advisor.id)}
          />
        )))} */}

      {/* SelectedAdvisorPanel iterations */}
      {/* <SelectedAdvisorPanel /> */}
      {/* {selectedAdvisor && (
        <SelectedAdvisorPanel
          advisor={selectedAdvisor}
          // onClear={() => setSelectedAdvisor(null)}
          onClear={handleClearSelectedAdvisor}
        />
      )} */}
      {/* {selectedAdvisor && (
        <section>
          <h2>Selected advisor</h2>
          <p>{selectedAdvisor.name}</p>
          <p>Specialty: {selectedAdvisor.specialty}</p>
          <p>Location: {selectedAdvisor.location}</p>
          <button onClick={() => setSelectedAdvisor(null)}>
            Clear Selection
          </button>
        </section>
      )} */}
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/advisors">Advisors</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/advisors" element={<AdvisorsPage />} />
        <Route path="/advisors/:advisorId" element={<AdvisorDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </main>
  );
}

export default App;

// Notes:
// 1. Keys:
// key gives React a stable identity for each item in a rendered list.
// It helps React reconcile old and new lists efficiently and prevents bugs when items are inserted, removed, reordered, or have local state.
// A stable unique ID is better than using the array index.


// 2. Mutating State:
// Mutating state directly can prevent React from detecting the update because the reference may not change.
// It can also create stale or unpredictable UI bugs.
// Instead, create a new array/object and pass that to the setter so React gets a new reference and can re-render correctly.

// For Arrays:
// add
// setFavoriteAdvisorIds([...favoriteAdvisorIds, advisorId]);

// // remove
// setFavoriteAdvisorIds(
//   favoriteAdvisorIds.filter((id) => id !== advisorId)
// );

// For Objects:
// setAdvisor({
//   ...advisor,
//   isFavorite: true
// });

// 3. Re-renders
// a. State updates. 
// b. Parent re-render causes child re-renders
// c. Prop changes
// d. Context changes 

// 4. Re-render vs. DOM update
// Re-render = React re-runs component logic.
// DOM update = React actually changes the page.

// 5. Component Lifecycle
// a. Mount: Component appears on the screen for the first time.
// b. Update: The component is already on screen, and its state or props change.
// c. Unmount: The component is removed from the screen.

// 6. Side Effects
// Ex.:
  // fetching data
  // setting up timers
  // subscribing to events
  // updating document title
  // listening to window resize

// a. 
// useEffect with empty array: Runs once after the component appears.

// b. 
// useEffect with a value in the array: Run again when searchText changes. 
// useEffect(() => {
//   console.log("Search changed:", searchText);
// }, [searchText]); 

// c. Unmount: Cleanup
// useEffect(() => {
//   const id = setInterval(() => {
//     console.log("tick");
//   }, 1000);

//   return () => {
//     clearInterval(id);
//   };
// }, []);

// 7. Context: Context lets you make shared state available to a subtree without manually passing props through every level.

// 8. State progression
// useState
// useReducer
// Context + reducer
// Redux: global state + reducer + dispatch + subscribers

// 8b. State Escalation
// Does only one component need it?
// → useState

// Is the update logic getting complex?
// → useReducer

// Do many distant components need it?
// → Context

// Do many distant components need it AND updates are complex?
// → Context + useReducer

// Is the app large, multi-feature, async-heavy, or needs devtools/middleware/persistence?
// → Redux/Zustand/external store

// 9. Strict Mode
// “StrictMode is a development-only wrapper that helps surface unsafe React patterns. 
// It can intentionally double-invoke some lifecycle/effect behavior in development to reveal bugs, but it does not affect production rendering.”

// 10. Hooks: Hooks let function components use React capabilities like state, effects, context, refs, memoization, and shared reusable logic.