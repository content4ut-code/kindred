import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GigCard from '../components/GigCard';
import Navbar from '../components/Navbar';
import './Pages.css';

export default function InfluencerFeed() {
  const navigate = useNavigate();
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/gigs')
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setGigs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleGigClick = (id) => {
    navigate(`/influencer/gig/${id}`);
  };

  return (
    <>
      <Navbar role="influencer" />
      <div className="page-container">
        <div className="page-header">
          <h1>Browse Gigs</h1>
          <p>Find paid collaborations with brands in Pune</p>
        </div>

        {loading && (
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <p>Loading gigs...</p>
          </div>
        )}

        {error && (
          <div className="empty-state" style={{ color: 'var(--red)' }}>
            <div className="empty-state-icon">⚠️</div>
            <p>Failed to load gigs: {error}</p>
          </div>
        )}

        {!loading && !error && gigs.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>No gigs available right now. Check back later!</p>
          </div>
        )}

        {!loading && !error && gigs.length > 0 && (
          <div className="gig-grid">
            {gigs.map((gig) => (
              <GigCard key={gig.id} gig={gig} onClick={handleGigClick} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
