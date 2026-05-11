import { Link } from 'react-router-dom';
import './RoleSelect.css';

export default function RoleSelect() {
  return (
    <div className="role-page">
      <div className="role-logo">
        <span className="dot"></span>
        Kindred
      </div>
      <p className="role-description">
        A local marketplace where brands post influencer gigs and creators apply based on fit. Currently live in Pune.
      </p>

      <div className="role-cards">
        <Link to="/brand/dashboard" className="role-card">
          <div className="role-card-icon">🏢</div>
          <h2 className="role-card-title">I'm a Brand</h2>
          <p className="role-card-sub">Post gigs, find local influencers, and grow your brand's reach.</p>
        </Link>
        <Link to="/influencer/feed" className="role-card">
          <div className="role-card-icon">🎨</div>
          <h2 className="role-card-title">I'm an Influencer</h2>
          <p className="role-card-sub">Browse paid collaborations, apply to gigs, and build your portfolio.</p>
        </Link>
      </div>

      <div className="role-city-badge">📍 Currently live in Pune</div>
    </div>
  );
}
