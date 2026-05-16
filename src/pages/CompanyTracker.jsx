import React, { useState, useEffect } from 'react';
import { Plus, Building2, Trash2 } from 'lucide-react';

const CompanyTracker = () => {
  const [applications, setApplications] = useState(() => {
    return JSON.parse(localStorage.getItem('career_sprint_companies') || '[]');
  });

  const [formData, setFormData] = useState({
    companyName: '',
    appliedDate: new Date().toISOString().split('T')[0],
    role: '',
    oaStatus: 'Pending',
    techStatus: 'Pending',
    hrStatus: 'Pending',
    finalResult: 'Pending'
  });

  useEffect(() => {
    localStorage.setItem('career_sprint_companies', JSON.stringify(applications));
  }, [applications]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.companyName.trim()) return;

    const newApp = {
      id: Date.now().toString(),
      ...formData
    };

    setApplications([newApp, ...applications]);
    setFormData(prev => ({
      ...prev,
      companyName: '',
      role: '',
      oaStatus: 'Pending',
      techStatus: 'Pending',
      hrStatus: 'Pending',
      finalResult: 'Pending'
    }));
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter(a => a.id !== id));
  };

  const updateStatus = (id, field, value) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, [field]: value } : app
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Passed': case 'Selected': return 'var(--success)';
      case 'Failed': case 'Rejected': return 'var(--danger)';
      case 'Pending': return 'var(--warning)';
      case 'Not Applicable': return 'var(--text-muted)';
      default: return 'var(--text-primary)';
    }
  };

  const statuses = ['Pending', 'Passed', 'Failed', 'Not Applicable'];
  const finalStatuses = ['Pending', 'Selected', 'Rejected', 'Waitlisted'];

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">Company Applications</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Track your job applications and interview rounds</p>
        </div>
        <div className="badge badge-primary" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {applications.length} Applied
        </div>
      </div>

      <div className="card mb-8">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Add New Application</h2>
        <form onSubmit={handleAdd}>
          <div className="grid-cards" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="companyName">Company Name *</label>
              <input 
                type="text" 
                id="companyName"
                className="form-control" 
                value={formData.companyName}
                onChange={handleInputChange}
                required
                placeholder="Google, Microsoft, etc."
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="role">Role</label>
              <input 
                type="text" 
                id="role"
                className="form-control" 
                value={formData.role}
                onChange={handleInputChange}
                placeholder="SDE, Frontend Developer..."
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="appliedDate">Applied Date</label>
              <input 
                type="date" 
                id="appliedDate"
                className="form-control" 
                value={formData.appliedDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            <Plus size={18} /> Add Application
          </button>
        </form>
      </div>

      <div style={{ overflowX: 'auto', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <table style={{ width: '100%', minWidth: '800px', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-tertiary)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Company & Role</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Date</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>OA Status</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Tech Round</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>HR Round</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Final Result</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}></th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
                  No applications tracked yet.
                </td>
              </tr>
            ) : (
              applications.map(app => (
                <tr key={app.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{app.companyName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{app.role || 'Not specified'}</div>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{app.appliedDate}</td>
                  
                  <td style={{ padding: '0.5rem' }}>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.25rem', fontSize: '0.75rem', color: getStatusColor(app.oaStatus), fontWeight: 600 }}
                      value={app.oaStatus}
                      onChange={(e) => updateStatus(app.id, 'oaStatus', e.target.value)}
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.25rem', fontSize: '0.75rem', color: getStatusColor(app.techStatus), fontWeight: 600 }}
                      value={app.techStatus}
                      onChange={(e) => updateStatus(app.id, 'techStatus', e.target.value)}
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.25rem', fontSize: '0.75rem', color: getStatusColor(app.hrStatus), fontWeight: 600 }}
                      value={app.hrStatus}
                      onChange={(e) => updateStatus(app.id, 'hrStatus', e.target.value)}
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.25rem', fontSize: '0.75rem', color: getStatusColor(app.finalResult), fontWeight: 600 }}
                      value={app.finalResult}
                      onChange={(e) => updateStatus(app.id, 'finalResult', e.target.value)}
                    >
                      {finalStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button 
                      onClick={() => deleteApplication(app.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }}
                      title="Delete application"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompanyTracker;
