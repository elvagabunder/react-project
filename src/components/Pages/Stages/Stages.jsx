import { STATUSES } from "../../../constants.js";
import Column from "../../Layout/Column/Column.jsx";
import "./Stages.css";

function Stages({ stages, onUpdate, onRemove }) {
  return (
    <>
    <div>
      <h1>Suivi de stages</h1>
      <p className="total">{stages.length} candidatures</p>
    </div>
    
    <div className="stages">
      {STATUSES.map((status) => (
        <Column
          key={status}
          status={status}
          stages={stages.filter((stage) => stage.status === status)}
          onUpdate={onUpdate}
          onRemove={onRemove}
        />
      ))}
    </div>
    </>
  );
}

export default Stages;