import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Pages.css';

export default function GigDetails() {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applied, setApplied] = useState(false);
  const [applyForm, setApplyForm] = useState({ name: '', email: '' });
  const [applyError, setApplyError] = useState(null);

  useEffect(() => {
    fetch(`/api/gigs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setGig(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyError(null);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gigId: Number(id), ...applyForm }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setApplied(true);
    } catch (err) {
      setApplyError(err.message);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar role="influencer" />
        <div className="page-container">
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <p>Loading gig details...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !gig) {
    return (
      <>
        <Navbar role="influencer" />
        <div className="page-container">
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p>{error || 'Gig not found'}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar role="influencer" />
      <div className="page-container">
        <Link to="/influencer/feed" className="back-link">← Back to Gigs</Link>
        <div className="gig-detail">
          {gig.category && <span className="gig-detail-tag">{gig.category}</span>}
          <h1>{gig.title}</h1>
          {gig.brand && <div className="gig-detail-brand">by <strong>{gig.brand}</strong></div>}
          <p className="gig-detail-body">{gig.description}</p>

          <div className="gig-detail-meta">
            <div className="gig-detail-meta-item">
              <span className="label">Budget</span>
              <span className="val">{gig.budget}</span>
            </div>
            <div className="gig-detail-meta-item">
              <span className="label">Timeline</span>
              <span className="val">{gig.timeline}</span>
            </div>
          </div>

          {gig.deliverables && gig.deliverables.length > 0 && (
            <div className="gig-detail-deliverables">
              <h3>Deliverables</h3>
              <ul>
                {gig.deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}

          {!applied ? (
            <form onSubmit={handleApply} className="apply-form">
              <h3>Apply to this Gig</h3>
              <div className="form-group">
                <label htmlFor="apply-name">Your Name</label>
                <input
                  id="apply-name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={applyForm.name}
                  onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="apply-email">Your Email</label>
                <input
                  id="apply-email"
                  type="email"
                  placeholder="e.g. priya@example.com"
                  value={applyForm.email}
                  onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">Submit Application</button>
              {applyError && (
                <div className="success-msg" style={{ color: 'var(--red, #ef4444)' }}>
                  ⚠️ {applyError}
                </div>
              )}
            </form>
          ) : (
            <div className="success-msg">
              ✅ Application submitted successfully! The brand will review your profile.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
