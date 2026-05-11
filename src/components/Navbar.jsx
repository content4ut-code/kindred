import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ role }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleSwitchRole = () => {
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to={role === 'brand' ? '/brand/dashboard' : '/influencer/feed'} className="navbar-brand">
        <span className="logo-dot"></span>
        Kindred
      </Link>

      <div className="navbar-links">
        {role === 'influencer' && (
          <>
            <Link to="/influencer/feed" className={isActive('/influencer/feed')}>Browse Gigs</Link>
            <Link to="/influencer/dashboard" className={isActive('/influencer/dashboard')}>My Applications</Link>
          </>
        )}
        {role === 'brand' && (
          <>
            <Link to="/brand/dashboard" className={isActive('/brand/dashboard')}>My Gigs</Link>
            <Link to="/brand/create-gig" className={isActive('/brand/create-gig')}>Create Gig</Link>
          </>
        )}
        <span className="navbar-city">Pune</span>
        <button onClick={handleSwitchRole}>Switch Role</button>
      </div>
    </nav>
  );
}
