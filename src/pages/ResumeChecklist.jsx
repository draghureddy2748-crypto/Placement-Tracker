import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const INITIAL_ITEMS = [
  { id: '1', title: 'Resume Created', description: 'Draft the initial version of your resume with all sections', completed: false },
  { id: '2', title: 'ATS Score Checked', description: 'Run resume through an ATS checker (aim for 80%+)', completed: false },
  { id: '3', title: 'LinkedIn Updated', description: 'Update headline, experience, and add featured projects', completed: false },
  { id: '4', title: 'GitHub Updated', description: 'Pin top repositories, add a professional README profile', completed: false },
  { id: '5', title: 'Portfolio Ready', description: 'Deploy your personal portfolio website with live project links', completed: false },
  { id: '6', title: 'Cover Letter Prepared', description: 'Create a customizable cover letter template', completed: false }
];

const ResumeChecklist = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('career_sprint_resume');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  useEffect(() => {
    localStorage.setItem('career_sprint_resume', JSON.stringify(items));
  }, [items]);

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const progress = Math.round((items.filter(i => i.completed).length / items.length) * 100) || 0;

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">Resume & Profile Checklist</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Ensure your professional presence is ready for recruiters</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: progress === 100 ? 'var(--success)' : 'var(--primary)' }}>
            {progress}%
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Readiness Score</div>
        </div>
      </div>

      <div className="card">
        <div style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-tertiary)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${progress}%`, 
            backgroundColor: progress === 100 ? 'var(--success)' : 'var(--primary)', 
            height: '100%',
            transition: 'width 0.5s ease-out'
          }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {items.map(item => (
            <div 
              key={item.id}
              className="card"
              style={{ 
                padding: '1rem', 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '1rem',
                cursor: 'pointer',
                borderLeft: item.completed ? '4px solid var(--success)' : '4px solid var(--border-color)',
                backgroundColor: item.completed ? 'var(--success-bg)' : 'var(--bg-secondary)',
                boxShadow: 'none'
              }}
              onClick={() => toggleItem(item.id)}
            >
              <div style={{ marginTop: '0.25rem' }}>
                {item.completed ? (
                  <CheckCircle2 size={24} color="var(--success)" />
                ) : (
                  <Circle size={24} color="var(--text-muted)" />
                )}
              </div>
              <div>
                <h3 style={{ 
                  fontSize: '1rem', 
                  fontWeight: 600, 
                  color: item.completed ? 'var(--success-text)' : 'var(--text-primary)',
                  marginBottom: '0.25rem'
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeChecklist;
