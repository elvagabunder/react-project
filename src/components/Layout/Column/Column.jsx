import StageCard from "../StageCard/StageCard.jsx";
import "./Column.css";

function Column({ status, stages, onUpdate, onRemove }) {
  return (
    <section className="column">
      <h2>
        {status} <span className="count">({stages.length})</span>
      </h2>

      {stages.length === 0 && <p className="empty">Rien ici</p>}

      {stages.map((stage) => (
        <StageCard key={stage.id} stage={stage} onUpdate={onUpdate} onRemove={onRemove} />
      ))}
    </section>
  );
}

export default Column;