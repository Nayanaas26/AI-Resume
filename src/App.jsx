import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './components/dashboard/Dashboard';
import TestChecklist from './pages/TestChecklist';
import ProofPage from './pages/ProofPage';
import ShipPage from './pages/ShipPage';
import {
  Practice,
  Assessments,
  Resources,
  Profile
} from './pages/Placeholders';

// Project 3: AI Resume Builder Imports
import RbLayout from './layouts/RbLayout';
import RbProblem from './pages/rb/RbProblem';
import RbMarket from './pages/rb/RbMarket';
import RbArchitecture from './pages/rb/RbArchitecture';
import RbHld from './pages/rb/RbHld';
import RbLld from './pages/rb/RbLld';
import RbBuild from './pages/rb/RbBuild';
import RbTest from './pages/rb/RbTest';
import RbShip from './pages/rb/RbShip';
import RbProof from './pages/rb/RbProof';

// AI Resume Builder App Imports
import ResumeHome from './pages/resume/ResumeHome';
import ResumeBuilder from './pages/resume/ResumeBuilder';
import ResumePreview from './pages/resume/ResumePreview';
import ResumeProof from './pages/resume/ResumeProof';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Resume Builder Routes */}
        <Route path="/" element={<ResumeHome />} />
        <Route path="/builder" element={<ResumeBuilder />} />
        <Route path="/preview" element={<ResumePreview />} />
        <Route path="/proof" element={<ResumeProof />} />

        {/* Legacy / Platform Routes (Kept for reference but de-prioritized) */}

        {/* Verification Routes */}
        <Route path="/prp/07-test" element={<TestChecklist />} />
        <Route path="/prp/proof" element={<ProofPage />} />
        <Route path="/prp/08-ship" element={<ShipPage />} />

        {/* Project 3: AI Resume Builder Routes */}
        <Route path="/rb" element={<RbLayout />}>
          <Route index element={<Navigate to="01-problem" replace />} />
          <Route path="01-problem" element={<RbProblem />} />
          <Route path="02-market" element={<RbMarket />} />
          <Route path="03-architecture" element={<RbArchitecture />} />
          <Route path="04-hld" element={<RbHld />} />
          <Route path="05-lld" element={<RbLld />} />
          <Route path="06-build" element={<RbBuild />} />
          <Route path="07-test" element={<RbTest />} />
          <Route path="08-ship" element={<RbShip />} />
          <Route path="proof" element={<RbProof />} />
        </Route>

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="practice" element={<Practice />} />
          <Route path="assessments" element={<Assessments />} />
          <Route path="resources" element={<Resources />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
