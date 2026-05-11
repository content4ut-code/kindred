import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import './Pages.css';

const tabs = ['all', 'pending', 'accepted', 'rejected'];

export default function InfluencerDashboard() {
  const [activeTab, setActiveTab] = useState('all');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState(() => localStorage.getItem('kindred_email') || '');
  const [hasSearched, setHasSearched] = useState(false);

  const fetchApplications = async (targetEmail) => {
    if (!targetEmail.trim()) return;
    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const res = await fetch(`/api/applications/by-email?email=${encodeURIComponent(targetEmail.trim())}`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch on mount if email is saved in localStorage
  useEffect(() => {
    if (email.trim()) {
      fetchApplications(email);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('kindred_email', email.trim());
    fetchApplications(email);
  };

  const filtered = activeTab === 'all'
    ? applications
    : applications.filter((a) => a.status === activeTab);

  const counts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    accepted: applications.filter((a) => a.status === 'accepted').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  };

  return (
    <>
      <Navbar role="influencer" />
      <div className="page-container">
        <div className="page-header">
          <h1>My Applications</h1>
          <p>Track the status of your gig applications</p>
        </div>

        {/* Email lookup form */}
        <form onSubmit={handleSubmit} className="email-lookup-form">
          <div className="email-lookup-row">
            <input
              id="lookup-email"
              type="email"
              placeholder="Enter your email to view applications"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary btn-sm">
              {loading ? 'Loading...' : 'Load'}
            </button>
          </div>
        </form>

        {error && (
          <div className="empty-state" style={{ color: 'var(--red, #ef4444)' }}>
            <div className="empty-state-icon">⚠️</div>
            <p>Failed to load applications: {error}</p>
          </div>
        )}

        {!error && hasSearched && !loading && (
          <>
            <div className="tab-nav">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  <span className="tab-count">({counts[tab]})</span>
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <p>No applications in this category yet.</p>
              </div>
            ) : (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Gig</th>
                    <th>Brand</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app) => (
                    <tr key={app.id}>
                      <td>{app.gig?.title || 'Unknown Gig'}</td>
                      <td>{app.gig?.brand || 'Unknown Brand'}</td>
                      <td>{new Date(app.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                      <td><StatusBadge status={app.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {!hasSearched && !loading && (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p>Enter your email above to see your applications.</p>
          </div>
        )}
      </div>
    </>
  );
}
