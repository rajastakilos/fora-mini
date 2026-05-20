import { Link } from "react-router-dom";

function AdvisorCard({
    id,
    name, 
    specialty, 
    location, 
    // onView, 
    isFavorite,
    onToggleFavorite
}) {
    return (
        <section className="advisor-card">
            <h2>{name}</h2>
            <p>Specialty: {specialty}</p>
            <p>Location: {location}</p>

            <div className="button-row">
                {/* <button onClick={onView}>View advisor</button> */}
                <Link to={`/advisors/${id}`}>View advisor</Link>
                <button onClick={onToggleFavorite}>
                    {isFavorite ? "Remove favorite" : "Add favorite"}
                </button>
            </div>

        </section>
    )
}

export default AdvisorCard;
// 1. Component Extraction:
// “I extract a component when a UI section is reused, has a clear responsibility, has its own behavior, 
// or makes the parent component noticeably easier to read. 
// I avoid splitting tiny JSX fragments too early because too many small components can make the code harder to follow.”

// 2. Component Responsibility:
// A component should have a single responsibility.
// A component should not be responsible for multiple things.
// A component should not be responsible for the data it displays.