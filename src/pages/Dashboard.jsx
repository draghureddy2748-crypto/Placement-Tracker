import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Code2, FileText, FolderGit2, Building2, MessageSquare, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    dsaSolved: 0,
    resumeProgress: 0,
    projectsCount: 0,
    companiesApplied: 0,
    mockInterviews: 0,
    overallProgress: 0
  });

  useEffect(() => {
    // Fetch data from localStorage
    const dsa = JSON.parse(localStorage.getItem('career_sprint_dsa') || '[]');
    const resume = JSON.parse(localStorage.getItem('career_sprint_resume') || '[]');
    const projects = JSON.parse(localStorage.getItem('career_sprint_projects') || '[]');
    const companies = JSON.parse(localStorage.getItem('career_sprint_companies') || '[]');
    const mocks = JSON.parse(localStorage.getItem('career_sprint_mocks') || '[]');

    const dsaSolved = dsa.filter(q => q.completed).length;
    const resumeProgress = resume.length ? Math.round((resume.filter(i => i.completed).length / resume.length) * 100) : 0;
    
    // Calculate an arbitrary overall progress score (out of 100)
    // 30% DSA, 20% Resume, 20% Projects, 20% Companies, 10% Mocks
    const dsaScore = Math.min((dsaSolved / 50) * 30, 30); // Cap at 50 questions
    const resumeScore = (resumeProgress / 100) * 20;
    const projectsScore = Math.min((projects.length / 3) * 20, 20); // Cap at 3 projects
    const companiesScore = Math.min((companies.length / 10) * 20, 20); // Cap at 10 applications
    const mocksScore = Math.min((mocks.length / 5) * 10, 10); // Cap at 5 mocks

    const overallProgress = Math.round(dsaScore + resumeScore + projectsScore + companiesScore + mocksScore);

    setStats({
      dsaSolved,
      resumeProgress,
      projectsCount: projects.length,
      companiesApplied: companies.length,
      mockInterviews: mocks.length,
      overallProgress
    });
  }, []);

  const cards = [
    {
      title: 'DSA Solved',
      value: stats.dsaSolved,
      icon: <Code2 size={24} color="var(--primary)" />,
      bg: 'var(--primary-light)',
      link: '/dsa',
      subtitle: 'Questions completed'
    },
    {
      title: 'Resume Readiness',
      value: `${stats.resumeProgress}%`,
      icon: <FileText size={24} color="var(--success)" />,
      bg: 'var(--success-bg)',
      link: '/resume',
      subtitle: 'Profile completion'
    },
    {
      title: 'Projects Built',
      value: stats.projectsCount,
      icon: <FolderGit2 size={24} color="var(--warning)" />,
      bg: 'var(--warning-bg)',
      link: '/projects',
      subtitle: 'Portfolio items'
    },
    {
      title: 'Companies Applied',
      value: stats.companiesApplied,
      icon: <Building2 size={24} color="var(--danger)" />,
      bg: 'var(--danger-bg)',
      link: '/companies',
      subtitle: 'Active applications'
    },
    {
      title: 'Mock Interviews',
      value: stats.mockInterviews,
      icon: <MessageSquare size={24} color="#8b5cf6" />, // Purple
      bg: '#ede9fe',
      link: '/mock-interviews',
      subtitle: 'Practice sessions'
    }
  ];

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Welcome back! Here's your preparation status.</p>
        </div>
      </div>

      <div className="card mb-8" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #312e81 100%)', color: 'white', border: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Preparation Journey</h2>
            <p style={{ opacity: 0.9, marginBottom: '1.5rem', fontSize: '0.875rem' }}>Keep up the good work! Consistent effort leads to great placements.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ flex: 1, height: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${stats.overallProgress}%`, backgroundColor: 'var(--success)', height: '100%', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>{stats.overallProgress}%</span>
            </div>
          </div>
          <div style={{ display: 'none', '@media (minWidth: 768px)': { display: 'block' } }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={40} color="white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid-cards">
        {cards.map((card, index) => (
          <Link to={card.link} key={index} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
              <div className="flex-between mb-4">
                <div style={{ backgroundColor: card.bg, padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                  {card.icon}
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>{card.value}</h3>
                <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{card.title}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{card.subtitle}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
