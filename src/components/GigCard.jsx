import './GigCard.css';

export default function GigCard({ gig, onClick }) {
  return (
    <div className="gig-card" onClick={() => onClick?.(gig.id)}>
      <span className="gig-card-tag">{gig.category}</span>
      <h3 className="gig-card-title">{gig.title}</h3>
      <p className="gig-card-desc">{gig.shortDescription}</p>
      <div className="gig-card-meta">
        <span className="gig-card-meta-item">
          <span className="icon">💰</span>
          <span className="value">{gig.budget}</span>
        </span>
        <span className="gig-card-meta-item">
          <span className="icon">⏱</span>
          <span className="value">{gig.timeline}</span>
        </span>
      </div>
      <div className="gig-card-brand">
        by <strong>{gig.brand}</strong>
      </div>
    </div>
  );
}
