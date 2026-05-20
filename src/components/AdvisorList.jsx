import AdvisorCard from './AdvisorCard'
import { useAdvisorStore } from "../store/advisorContext";
import { useFilteredAdvisors } from "../hooks/useFilteredAdvisors";
import { useLoadAdvisors } from "../hooks/useLoadAdvisors";
import { useToggleFavoriteOptimistic } from "../hooks/useToggleFavoriteOptimistic";

function AdvisorList() {
    const { state } = useAdvisorStore();
    const { 
        favoriteAdvisorIds, status, error } = state;
    const filteredAdvisors = useFilteredAdvisors();
    const { loadAdvisors } = useLoadAdvisors();
    const { toggleFavoriteOptimistic } = useToggleFavoriteOptimistic();

    if (status === "loading") {
        return <p className="empty-state">Loading advisors...</p>;
    }
    
    if (status === "error") {
        return (
          <section className="empty-state">
            <p>{error}</p>
            <button type="button" onClick={() => loadAdvisors()}>
              Retry
            </button>
          </section>
        );
      }

    if (filteredAdvisors.length === 0) {
        return <p className="empty-state">No advisors found.</p>;
    }

    return (
        <section className="advisor-list">
            {filteredAdvisors.map(advisor => (
                <AdvisorCard
                    id={advisor.id}
                    key={advisor.id}
                    name={advisor.name}
                    specialty={advisor.specialty}
                    location={advisor.location}
                    isFavorite={favoriteAdvisorIds.includes(advisor.id)}
                    onToggleFavorite={() =>
                        toggleFavoriteOptimistic(advisor.id, { shouldFail: false })
                      }
                />
            ))}
        </section>
    );
};

export default AdvisorList;