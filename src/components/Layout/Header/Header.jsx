import "./Header.css";

function Header({ page, setPage }) {
  return (
    <header>
      <nav>
        <button className={page === "Stages" ? "active" : ""} onClick={() => setPage("Stages")}>
          Tableau
        </button>

        <button className={page === "AddForm" ? "active" : ""} onClick={() => setPage("AddForm")}>
          Ajouter
        </button>

        <button className={page === "Stats" ? "active" : ""} onClick={() => setPage("Stats")}>
          Statistiques
        </button>
      </nav>
    </header>
  );
}

export default Header;