import { useAdvisorStore } from "../store/advisorContext";
import { useAdvisorActions } from "../hooks/useAdvisorActions";

function SelectedAdvisorPanel({ 
    // advisor, 
    // onClear 
}) {
    const { state, dispatch } = useAdvisorStore();
    const { clearSelectedAdvisor } = useAdvisorActions();

    const { selectedAdvisor } = state;

    // function handleClear() {
    //     dispatch({ type: "CLEAR_SELECTED_ADVISOR" })
    // }

    if (!selectedAdvisor) {
        return null;
    }

    return (
      <section className="selected-panel">
        <h2>Selected advisor</h2>
        <p>{selectedAdvisor.name}</p>
        <p>Specialty: {selectedAdvisor.specialty}</p>
        <p>Location: {selectedAdvisor.location}</p>
        <button onClick={clearSelectedAdvisor}>
          Clear Selection
        </button>
      </section>
    );
  }
  
  export default SelectedAdvisorPanel;