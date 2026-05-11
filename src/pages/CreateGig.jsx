import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Pages.css';

export default function CreateGig() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    budget: '',
    timeline: '',
    category: '',
    brand: '',
    deliverables: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setError(null);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        budget: form.budget,
        timeline: form.timeline,
      };
      if (form.shortDescription.trim()) payload.shortDescription = form.shortDescription.trim();
      if (form.category.trim()) payload.category = form.category.trim();
      if (form.brand.trim()) payload.brand = form.brand.trim();
      if (form.deliverables.trim()) {
        payload.deliverables = form.deliverables.split(',').map((d) => d.trim()).filter(Boolean);
      }

      const res = await fetch('/api/gigs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setTimeout(() => navigate('/brand/dashboard'), 1500);
    } catch (err) {
      setError(err.message);
      setSubmitted(false);
    }
  };

  return (
    <>
      <Navbar role="brand" />
      <div className="page-container">
        <div className="page-header">
          <h1>Create New Gig</h1>
          <p>Post a collaboration opportunity for local influencers</p>
        </div>

        <div className="gig-detail" style={{ maxWidth: '600px' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Gig Title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Instagram Reels for Product Launch"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="shortDescription">Short Description <span className="label-hint">(optional — shown on cards)</span></label>
              <input
                id="shortDescription"
                name="shortDescription"
                type="text"
                placeholder="e.g. Create 3 Instagram Reels for our new café launch"
                value={form.shortDescription}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Full Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Describe what the influencer will do, your expectations, and any requirements..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="budget">Budget</label>
                <input
                  id="budget"
                  name="budget"
                  type="text"
                  placeholder="e.g. ₹15,000"
                  value={form.budget}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="timeline">Timeline</label>
                <input
                  id="timeline"
                  name="timeline"
                  type="text"
                  placeholder="e.g. 7 days"
                  value={form.timeline}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category <span className="label-hint">(optional)</span></label>
                <input
                  id="category"
                  name="category"
                  type="text"
                  placeholder="e.g. Food & Beverage"
                  value={form.category}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="brand">Brand Name <span className="label-hint">(optional)</span></label>
                <input
                  id="brand"
                  name="brand"
                  type="text"
                  placeholder="e.g. Brewtopia Café"
                  value={form.brand}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="deliverables">Deliverables <span className="label-hint">(comma-separated, optional)</span></label>
              <input
                id="deliverables"
                name="deliverables"
                type="text"
                placeholder="e.g. 3 Instagram Reels, 2 Story posts, 1 Feed post"
                value={form.deliverables}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitted}>
              {submitted ? 'Creating...' : 'Create Gig'}
            </button>

            {submitted && !error && (
              <div className="success-msg">
                ✅ Gig created successfully! Redirecting to dashboard...
              </div>
            )}

            {error && (
              <div className="success-msg" style={{ color: 'var(--red, #ef4444)' }}>
                ⚠️ {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
