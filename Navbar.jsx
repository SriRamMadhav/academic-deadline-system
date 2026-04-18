import React, { useState, useEffect } from 'react';
import DeadlineCard from '../components/DeadlineCard';
import DeadlineForm from '../components/DeadlineForm';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState(null);
  const [message, setMessage] = useState(null);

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

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleCreate = async (formData) => {
    try {
      const { data } = await api.post('/deadlines', formData);
      setDeadlines([...deadlines, data]);
      setShowForm(false);
      showMsg('Deadline created successfully!');
    } catch (err) {
      showMsg(err.response?.data?.message || 'Error creating deadline', 'error');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const { data } = await api.put(`/deadlines/${editingDeadline._id}`, formData);
      setDeadlines(deadlines.map((d) => (d._id === data._id ? data : d)));
      setEditingDeadline(null);
      setShowForm(false);
      showMsg('Deadline updated successfully!');
    } catch (err) {
      showMsg(err.response?.data?.message || 'Error updating deadline', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this deadline?')) return;
    try {
      await api.delete(`/deadlines/${id}`);
      setDeadlines(deadlines.filter((d) => d._id !== id));
      showMsg('Deadline deleted.');
    } catch (err) {
      showMsg('Error deleting deadline', 'error');
    }
  };

  const handleEdit = (deadline) => {
    setEditingDeadline(deadline);
    setShowForm(true);
  };

  const upcoming = deadlines.filter((d) => new Date(d.dueDate) >= new Date());
  const overdue = deadlines.filter((d) => new Date(d.dueDate) < new Date());

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Faculty Dashboard</h1>
          <p className="dashboard-subtitle">
            Manage deadlines — {deadlines.length} total, {upcoming.length} upcoming
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingDeadline(null);
            setShowForm(true);
          }}
        >
          + New Deadline
        </button>
      </div>

      {message && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="stats-row faculty-stats">
        <div className="stat-box">
          <span className="stat-num">{deadlines.length}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{upcoming.length}</span>
          <span className="stat-label">Upcoming</span>
        </div>
        <div className="stat-box urgent">
          <span className="stat-num">{overdue.length}</span>
          <span className="stat-label">Overdue</span>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading your deadlines...</div>
      ) : deadlines.length === 0 ? (
        <div className="empty-state">
          <span>📋</span>
          <p>No deadlines yet. Click "+ New Deadline" to get started.</p>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section>
              <h2 className="section-heading">📌 Upcoming Deadlines</h2>
              <div className="cards-grid">
                {upcoming.map((d) => (
                  <DeadlineCard
                    key={d._id}
                    deadline={d}
                    isFaculty={true}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
          {overdue.length > 0 && (
            <section>
              <h2 className="section-heading overdue">⚠️ Overdue / Past</h2>
              <div className="cards-grid">
                {overdue.map((d) => (
                  <DeadlineCard
                    key={d._id}
                    deadline={d}
                    isFaculty={true}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {showForm && (
        <DeadlineForm
          existing={editingDeadline}
          onSubmit={editingDeadline ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingDeadline(null);
          }}
        />
      )}
    </div>
  );
};

export default FacultyDashboard;
