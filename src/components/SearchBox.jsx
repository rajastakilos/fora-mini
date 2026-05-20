// import { useAdvisorStore } from "../store/advisorContext";
import { useAdvisorSearch } from "../hooks/useAdvisorSearch";


function SearchBox(
    // {
    // searchText, 
    // onSearchChange
    // }
) {
    // const { state, dispatch } = useAdvisorStore(); // Note: SearchBox no longer knows about reducer.
    const { searchText, setSearchText } = useAdvisorSearch();


    // function handleSearchChange(event) { // Note: SearchBox no longer knows about SET_SEARCH_TEXT action.
        // dispatch({
        //     type: "SET_SEARCH_TEXT",
        //     payload: event.target.value,
        // });
    // }

    return (
        // <input
        //     className="search-box"
        //     type="text"
        //     placeholder="Search by name, specialty, or location"
        //     value={searchText}
        //     onChange={(event) => onSearchChange(event.target.value)}
        // />
        <input
            className="search-box"
            type="text"
            placeholder="Search by name, specialty, or location"
            value={searchText}
            // onChange={(event) => handleSearchChange(event)}
            onChange={event => setSearchText(event.target.value)}
        />
    );
}

export default SearchBox;