import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Pages
import Dashboard from './pages/Dashboard';
import DSATracker from './pages/DSATracker';
import ResumeChecklist from './pages/ResumeChecklist';
import ProjectTracker from './pages/ProjectTracker';
import CompanyTracker from './pages/CompanyTracker';
import MockInterviews from './pages/MockInterviews';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="dsa" element={<DSATracker />} />
          <Route path="resume" element={<ResumeChecklist />} />
          <Route path="projects" element={<ProjectTracker />} />
          <Route path="companies" element={<CompanyTracker />} />
          <Route path="mock-interviews" element={<MockInterviews />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
