import AdvisorCard from "../components/AdvisorCard";
import { useAdvisorStore } from "../store/advisorContext";
import { useAdvisorActions } from "../hooks/useAdvisorActions";
import { useEnsureAdvisorsLoaded } from "../hooks/useEnsureAdvisorsLoaded";

function FavoritesPage() {
  const { state } = useAdvisorStore();
  const { toggleFavorite } = useAdvisorActions();

  const { advisors, favoriteAdvisorIds } = state;
  useEnsureAdvisorsLoaded();

  const favoriteAdvisors = advisors.filter((advisor) =>
    favoriteAdvisorIds.includes(advisor.id)
  );

  if (favoriteAdvisors.length === 0) {
    return (
      <section className="page">
        <h2>Favorite advisors</h2>
        <p>No favorite advisors yet.</p>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>Favorite advisors</h2>

      <div className="advisor-list">
        {favoriteAdvisors.map((advisor) => (
          <AdvisorCard
            key={advisor.id}
            id={advisor.id}
            name={advisor.name}
            specialty={advisor.specialty}
            location={advisor.location}
            isFavorite={true}
            onToggleFavorite={() => toggleFavorite(advisor.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default FavoritesPage;