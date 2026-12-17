import "./StageCard.css";

function StageCard({ stage }) {
  const { company, position, domain, city, status } = stage;

  let badgeClass = "badge-web";
  if (domain === "Communication") badgeClass = "badge-communication";
  if (domain === "Audiovisuel") badgeClass = "badge-audiovisual";
  if (domain === "Développement web") badgeClass = "badge-web";

  return (
    <article className="card">
      <h3>{company}</h3>
      <p>{position}</p>
      <p className="muted">{city} · {status}</p>
      <span className={`badge ${badgeClass}`}>{domain}</span>
    </article>
  );
}

export default StageCard;