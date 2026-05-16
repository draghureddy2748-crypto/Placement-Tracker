import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle2, Circle } from 'lucide-react';

const CATEGORIES = ['Arrays', 'Strings', 'Linked List', 'Trees', 'Graphs', 'Dynamic Programming', 'Recursion'];

const DSATracker = () => {
  const [questions, setQuestions] = useState(() => {
    return JSON.parse(localStorage.getItem('career_sprint_dsa') || '[]');
  });
  
  const [newQuestion, setNewQuestion] = useState('');
  const [category, setCategory] = useState('Arrays');

  useEffect(() => {
    localStorage.setItem('career_sprint_dsa', JSON.stringify(questions));
  }, [questions]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    
    const question = {
      id: Date.now().toString(),
      title: newQuestion,
      category,
      completed: false
    };
    
    setQuestions([...questions, question]);
    setNewQuestion('');
  };

  const toggleStatus = (id) => {
    setQuestions(questions.map(q => 
      q.id === id ? { ...q, completed: !q.completed } : q
    ));
  };

  const calculateProgress = () => {
    if (questions.length === 0) return 0;
    const completed = questions.filter(q => q.completed).length;
    return Math.round((completed / questions.length) * 100);
  };

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">DSA Tracker</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Track your Data Structures and Algorithms progress</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{calculateProgress()}%</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Overall Progress</div>
        </div>
      </div>

      <div className="card mb-6">
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ margin: 0, flex: 2 }}>
            <label className="form-label" htmlFor="title">Question Title</label>
            <input 
              type="text" 
              id="title"
              className="form-control" 
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="e.g., Two Sum"
              required
            />
          </div>
          <div className="form-group" style={{ margin: 0, flex: 1 }}>
            <label className="form-label" htmlFor="category">Category</label>
            <select 
              id="category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={18} /> Add
          </button>
        </form>
      </div>

      <div className="grid-cards">
        {CATEGORIES.map(cat => {
          const catQuestions = questions.filter(q => q.category === cat);
          if (catQuestions.length === 0) return null;
          
          const completedCount = catQuestions.filter(q => q.completed).length;
          
          return (
            <div key={cat} className="card">
              <div className="flex-between mb-4">
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{cat}</h3>
                <span className="badge badge-primary">{completedCount} / {catQuestions.length}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {catQuestions.map(q => (
                  <div 
                    key={q.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: q.completed ? 'var(--bg-tertiary)' : 'transparent',
                      cursor: 'pointer'
                    }}
                    onClick={() => toggleStatus(q.id)}
                  >
                    {q.completed ? (
                      <CheckCircle2 size={20} color="var(--success)" />
                    ) : (
                      <Circle size={20} color="var(--text-muted)" />
                    )}
                    <span style={{ 
                      color: q.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                      textDecoration: q.completed ? 'line-through' : 'none',
                      fontSize: '0.875rem'
                    }}>
                      {q.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {questions.length === 0 && (
        <div className="text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
          No questions added yet. Start your DSA journey above!
        </div>
      )}
    </div>
  );
};

export default DSATracker;
