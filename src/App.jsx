import Stages from "./components/Pages/Stages/Stages.jsx";
import { useState } from "react";
import AddForm from "./components/Pages/AddForm/AddForm.jsx";
import Header from "./components/Layout/Header/Header.jsx";
import exampleStages from "./exampleStages.json";

function App() {
  const [stages, setStages] = useState(JSON.parse(localStorage.getItem("stages")) || exampleStages);
  const [page, setPage] = useState("Stages");

  const saveStages = (newList) => {
    setStages(newList);
    localStorage.setItem("stages", JSON.stringify(newList));
  };

  const addStage = (newStage) => {
    saveStages([...stages, { ...newStage, id: crypto.randomUUID(), followedUp: false }]); // avec un id unique généré automatiquement, evite avoir des doublons
    setPage("Stages");
  };

  const updateStage = (id, changes) => {
    saveStages(stages.map((stage) => (stage.id === id ? { ...stage, ...changes } : stage)));
  };

  const removeStage = (id) => {
    saveStages(stages.filter((stage) => stage.id !== id));
  };
  
  return (
  <>
    <Header page={page} setPage={setPage} />

    <main>
      {page === "Stages" && <Stages stages={stages} />}
      {page === "AddForm" && <AddForm onAdd={addStage} />}
      {page === "Stats" && <p>Statistiques à venir</p>}
    </main>
  </>
);
}

export default App;
