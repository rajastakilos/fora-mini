import { Link, useParams } from "react-router-dom";
import { useAdvisorStore } from "../store/advisorContext";
import { useEnsureAdvisorsLoaded } from "../hooks/useEnsureAdvisorsLoaded";

function AdvisorDetailPage() {
  const { advisorId } = useParams();
  const { state } = useAdvisorStore();
  useEnsureAdvisorsLoaded();

  const advisor = state.advisors.find(
    (advisor) => String(advisor.id) === advisorId
  );

  if (state.status === "loading" || state.status === "idle") {
    return (
      <section className="page">
        <p className="empty-state">Loading advisor...</p>
        <Link to="/advisors">Back to advisors</Link>
      </section>
    );
  }

  if (state.status === "error") {
    return (
      <section className="page">
        <p className="empty-state">{state.error}</p>
        <Link to="/advisors">Back to advisors</Link>
      </section>
    );
  }

  if (!advisor) {
    return (
      <section className="page">
        <h2>Advisor not found</h2>
        <p>No advisor exists with id {advisorId}.</p>
        <Link to="/advisors">Back to advisors</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <Link to="/advisors">← Back to advisors</Link>

      <h2>{advisor.name}</h2>
      <p>Specialty: {advisor.specialty}</p>
      <p>Location: {advisor.location}</p>
    </section>
  );
}

export default AdvisorDetailPage;