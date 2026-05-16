import React, { useState, useEffect } from 'react';
import { Plus, MessageSquare, Trash2, Star } from 'lucide-react';

const MockInterviews = () => {
  const [interviews, setInterviews] = useState(() => {
    return JSON.parse(localStorage.getItem('career_sprint_mocks') || '[]');
  });

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    topic: '',
    rating: '3',
    feedback: ''
  });

  useEffect(() => {
    localStorage.setItem('career_sprint_mocks', JSON.stringify(interviews));
  }, [interviews]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.topic.trim()) return;

    const newInterview = {
      id: Date.now().toString(),
      ...formData
    };

    setInterviews([newInterview, ...interviews]);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      topic: '',
      rating: '3',
      feedback: ''
    });
  };

  const deleteInterview = (id) => {
    setInterviews(interviews.filter(i => i.id !== id));
  };

  const renderStars = (rating) => {
    const num = parseInt(rating);
    return (
      <div style={{ display: 'flex', gap: '0.25rem' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <Star 
            key={star} 
            size={16} 
            fill={star <= num ? "var(--warning)" : "transparent"} 
            color={star <= num ? "var(--warning)" : "var(--border-color)"} 
          />
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">Mock Interviews</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Record your practice sessions and feedback</p>
        </div>
        <div className="badge badge-warning" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {interviews.length} Sessions
        </div>
      </div>

      <div className="card mb-8">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Log New Session</h2>
        <form onSubmit={handleAdd}>
          <div className="grid-cards" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="date">Date</label>
              <input 
                type="date" 
                id="date"
                className="form-control" 
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="topic">Topic / Company</label>
              <input 
                type="text" 
                id="topic"
                className="form-control" 
                value={formData.topic}
                onChange={handleInputChange}
                required
                placeholder="e.g. System Design, Meta Mock"
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="rating">Performance Rating</label>
              <select 
                id="rating"
                className="form-control"
                value={formData.rating}
                onChange={handleInputChange}
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Average</option>
                <option value="2">2 - Needs Improvement</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="feedback">Feedback & Notes</label>
            <textarea 
              id="feedback"
              className="form-control" 
              value={formData.feedback}
              onChange={handleInputChange}
              rows="3"
              placeholder="What went well? What needs work? (e.g., Speak slower, practice DP on trees)"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-warning" style={{ backgroundColor: 'var(--warning)', color: 'var(--warning-text)', border: 'none' }}>
            <Plus size={18} /> Save Session
          </button>
        </form>
      </div>

      <div className="grid-cards">
        {interviews.length === 0 ? (
          <div className="text-center" style={{ padding: '3rem', color: 'var(--text-muted)', gridColumn: '1 / -1' }}>
            No mock interviews logged. Start practicing!
          </div>
        ) : (
          interviews.map(interview => (
            <div key={interview.id} className="card" style={{ position: 'relative' }}>
              <button 
                onClick={() => deleteInterview(interview.id)}
                style={{ 
                  position: 'absolute', 
                  top: '1rem', 
                  right: '1rem', 
                  background: 'transparent', 
                  border: 'none', 
                  color: 'var(--text-muted)', 
                  cursor: 'pointer' 
                }}
                title="Delete session"
              >
                <Trash2 size={16} />
              </button>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', paddingRight: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{interview.topic}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{interview.date}</p>
                </div>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                {renderStars(interview.rating)}
              </div>
              
              <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 600 }}>Feedback</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                  {interview.feedback}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MockInterviews;
