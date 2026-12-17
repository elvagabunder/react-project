import { useState } from "react";
import { STATUSES, DOMAINS } from "../../../constants.js";
import "./AddForm.css";

function AddForm({ onAdd }) {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [domain, setDomain] = useState(DOMAINS[0]);
  const [status, setStatus] = useState("Envoyée");
  const [dateSent, setDateSent] = useState("");
  const [city, setCity] = useState("");
  const [offerLink, setOfferLink] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function sendForm(event) {
    event.preventDefault();

    if (company.trim() === "" || position.trim() === "") {
      setError("L'entreprise et le poste sont obligatoires.");
      return;
    }
    if (status !== "À postuler" && dateSent === "") {
      setError("Indiquez la date d'envoi.");
      return;
    }
    if (offerLink !== "" && !offerLink.includes("http")) {
      setError("Le lien doit contenir http.");
      return;
    }

    onAdd({ company, position, domain, status, dateSent, city, offerLink, contact, notes });

    setCompany("");
    setError("");
    setPosition("");
    setDomain(DOMAINS[0]);
    setStatus("Envoyée");
    setDateSent("");
    setCity("");
    setOfferLink("");
    setContact("");
    setNotes("");
  }

  return (
    <div className="add-form-container">
      <form className="add-form" onSubmit={sendForm}>
        <h2>Ajouter une candidature</h2>

        <label>
          Entreprise
          <input type="text" value={company} onChange={(event) => setCompany(event.target.value)} />
        </label>

        <label>
          Domaine
          <select value={domain} onChange={(event) => setDomain(event.target.value)}>
            {DOMAINS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          Poste
          <input type="text" value={position} onChange={(event) => setPosition(event.target.value)} />
        </label>

        <label>
          Statut
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            {STATUSES.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          Ville
          <input type="text" value={city} onChange={(event) => setCity(event.target.value)} />
        </label>

        <label>
          Date d'envoi
          <input type="date" value={dateSent} onChange={(event) => setDateSent(event.target.value)} />
        </label>

        <label>
          Lien vers l'offre
          <input type="text" value={offerLink} onChange={(event) => setOfferLink(event.target.value)} />
        </label>
      
      <label>
        Contact
          <input type="text" value={contact} onChange={(event) => setContact(event.target.value)} />
        </label>
      
      <label className="wide">
          Notes
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} />
        </label>

        {error !== "" && <p className="error">{error}</p>}
        <button type="submit" className="primary">Ajouter</button>
      </form>
    </div>
  );
}

export default AddForm;