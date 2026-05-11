import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import './Pages.css';

export default function BrandDashboard() {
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

  if (loading) {
    return (
      <>
        <Navbar role="brand" />
        <div className="page-container">
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <p>Loading gigs...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar role="brand" />
        <div className="page-container">
          <div className="empty-state" style={{ color: 'var(--red, #ef4444)' }}>
            <div className="empty-state-icon">⚠️</div>
            <p>Failed to load gigs: {error}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar role="brand" />
      <div className="page-container">
        <div className="dash-header">
          <h1>My Gigs</h1>
          <Link to="/brand/create-gig" className="btn-primary">+ Create New Gig</Link>
        </div>

        {gigs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <p>You haven't created any gigs yet. Start by creating one!</p>
          </div>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Gig Title</th>
                <th>Budget</th>
                <th>Applicants</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {gigs.map((gig) => (
                <tr key={gig.id}>
                  <td>{gig.title}</td>
                  <td>{gig.budget}</td>
                  <td>{gig._count?.applications ?? 0}</td>
                  <td><StatusBadge status={gig.status || 'active'} /></td>
                  <td>
                    <Link to={`/brand/gig/${gig.id}/applicants`} className="btn-secondary btn-sm">
                      View Applicants
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
