import React, { useState, useEffect } from 'react';
import DeadlineCard from '../components/DeadlineCard';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['All', 'Assignment', 'Project', 'Exam', 'Quiz', 'Lab', 'Other'];
const YEARS = ['All', '1st Year', '2nd Year', '3rd Year', '4th Year'];

const StudentDashboard = () => {
  const { user } = useAuth();
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchDeadlines();
  }, []);

  const fetchDeadlines = async () => {
    try {
      const { data } = await api.get('/deadlines');
      setDeadlines(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = deadlines.filter((d) => {
    const matchCategory = filter === 'All' || d.category === filter;
    const matchYear = yearFilter === 'All' || d.targetYear === 'All' || d.targetYear === yearFilter;
    const matchSearch =
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.subject.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchYear && matchSearch;
  });

  const upcoming = filtered.filter((d) => new Date(d.dueDate) >= new Date());
  const overdue = filtered.filter((d) => new Date(d.dueDate) < new Date());

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Welcome, {user.name} 👋</h1>
          <p className="dashboard-subtitle">
            You have <strong>{upcoming.length}</strong> upcoming deadline{upcoming.length !== 1 ? 's' : ''}
            {overdue.length > 0 && (
              <span className="overdue-warning"> and {overdue.length} overdue</span>
            )}
          </p>
        </div>
        <div className="stats-row">
          <div className="stat-box">
            <span className="stat-num">{upcoming.length}</span>
            <span className="stat-label">Upcoming</span>
          </div>
          <div className="stat-box urgent">
            <span className="stat-num">{overdue.length}</span>
            <span className="stat-label">Overdue</span>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <input
          className="search-input"
          placeholder="🔍 Search by title or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-chips">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`chip ${filter === c ? 'active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="filter-chips">
          {YEARS.map((y) => (
            <button
              key={y}
              className={`chip year ${yearFilter === y ? 'active' : ''}`}
              onClick={() => setYearFilter(y)}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading deadlines...</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span>🎉</span>
          <p>No deadlines found. You're all caught up!</p>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section>
              <h2 className="section-heading">📌 Upcoming Deadlines</h2>
              <div className="cards-grid">
                {upcoming.map((d) => (
                  <DeadlineCard key={d._id} deadline={d} isFaculty={false} />
                ))}
              </div>
            </section>
          )}
          {overdue.length > 0 && (
            <section>
              <h2 className="section-heading overdue">⚠️ Overdue</h2>
              <div className="cards-grid">
                {overdue.map((d) => (
                  <DeadlineCard key={d._id} deadline={d} isFaculty={false} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default StudentDashboard;
