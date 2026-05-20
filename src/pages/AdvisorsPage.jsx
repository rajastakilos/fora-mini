import SearchBox from "../components/SearchBox";
import AddAdvisorForm from "../components/AddAdvisorForm";
import AdvisorList from "../components/AdvisorList";
import { useAdvisorStore } from "../store/advisorContext";
import { useEnsureAdvisorsLoaded } from "../hooks/useEnsureAdvisorsLoaded";

function AdvisorsPage() {
  const { state } = useAdvisorStore();
  useEnsureAdvisorsLoaded();
  return (
    <section className="advisors-page">
      <p className="advisors-page__status" role="status" aria-live="polite">
        <strong>Advisors</strong> — state: <code>{state.status}</code>
        {state.status === "loading" ? " · fetching list…" : null}
        {state.status === "error" && state.error ? ` · ${state.error}` : null}
        {state.status === "success"
          ? ` · ${state.advisors.length} loaded`
          : null}
      </p>

      {state.favoriteError && (
        <p className="empty-state">{state.favoriteError}</p>
      )}

      <SearchBox />
      <AddAdvisorForm />
      <AdvisorList />
    </section>
  );
}

export default AdvisorsPage;