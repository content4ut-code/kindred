import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RoleSelect from './pages/RoleSelect';
import InfluencerFeed from './pages/InfluencerFeed';
import GigDetails from './pages/GigDetails';
import InfluencerDashboard from './pages/InfluencerDashboard';
import BrandDashboard from './pages/BrandDashboard';
import CreateGig from './pages/CreateGig';
import Applicants from './pages/Applicants';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelect />} />
        <Route path="/influencer/feed" element={<InfluencerFeed />} />
        <Route path="/influencer/gig/:id" element={<GigDetails />} />
        <Route path="/influencer/dashboard" element={<InfluencerDashboard />} />
        <Route path="/brand/dashboard" element={<BrandDashboard />} />
        <Route path="/brand/create-gig" element={<CreateGig />} />
        <Route path="/brand/gig/:gigId/applicants" element={<Applicants />} />
      </Routes>
    </BrowserRouter>
  );
}
