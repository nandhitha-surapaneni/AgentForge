typescript
// App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import ResumeUploadPage from './pages/ResumeUploadPage';
import AnalysisResultsPage from './pages/AnalysisResultsPage';
import ImprovementSuggestionsPage from './pages/ImprovementSuggestionsPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import JobMatchingPage from './pages/JobMatchingPage';
import DashboardPage from './pages/DashboardPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Sidebar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/resume/upload" element={<ResumeUploadPage />} />
        <Route path="/analysis/results" element={<AnalysisResultsPage />} />
        <Route path="/improvement/suggestions" element={<ImprovementSuggestionsPage />} />
        <Route path="/resume/builder" element={<ResumeBuilderPage />} />
        <Route path="/job/matching" element={<JobMatchingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;