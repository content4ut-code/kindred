import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import './Pages.css';

export default function Applicants() {
  const { gigId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetch(`/api/applications?gigId=${gigId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setApplicants(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [gigId]);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdatingId(appId);
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const updated = await res.json();
      setApplicants((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: updated.status } : a))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar role="brand" />
        <div className="page-container">
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <p>Loading applicants...</p>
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
            <p>Failed to load applicants: {error}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar role="brand" />
      <div className="page-container">
        <Link to="/brand/dashboard" className="back-link">← Back to Dashboard</Link>
        <div className="page-header">
          <h1>Applicants</h1>
          <p>{applicants.length} influencer{applicants.length !== 1 ? 's' : ''} applied</p>
        </div>

        {applicants.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🙈</div>
            <p>No applicants for this gig yet.</p>
          </div>
        ) : (
          <div className="applicant-list">
            {applicants.map((app) => (
              <div key={app.id} className="applicant-card">
                <div className="applicant-info">
                  <span className="name">{app.name}</span>
                  <span className="username">{app.email}</span>
                </div>
                <div className="applicant-actions">
                  {app.status === 'pending' ? (
                    <>
                      <button
                        className="btn-success btn-sm"
                        disabled={updatingId === app.id}
                        onClick={() => handleStatusChange(app.id, 'accepted')}
                      >
                        {updatingId === app.id ? '...' : '✓ Accept'}
                      </button>
                      <button
                        className="btn-danger btn-sm"
                        disabled={updatingId === app.id}
                        onClick={() => handleStatusChange(app.id, 'rejected')}
                      >
                        {updatingId === app.id ? '...' : '✗ Reject'}
                      </button>
                    </>
                  ) : (
                    <StatusBadge status={app.status} />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
