/* ===== CSS Variables ===== */
:root {
  --bg: #0f1117;
  --bg2: #1a1d27;
  --bg3: #22263a;
  --border: #2e3350;
  --text: #e8eaf6;
  --text2: #8b92b8;
  --accent: #6c63ff;
  --accent2: #a78bfa;
  --success: #10b981;
  --danger: #ef4444;
  --warning: #f59e0b;
  --radius: 12px;
  --radius-sm: 8px;
  --shadow: 0 4px 24px rgba(0,0,0,0.4);
  --font-heading: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}

/* ===== Reset ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  min-height: 100vh;
  font-size: 15px;
  line-height: 1.6;
}

/* ===== Navbar ===== */
.navbar {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  padding: 0 2rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.brand-icon { font-size: 1.5rem; }

.brand-text {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text2);
  font-size: 0.9rem;
}

.role-badge {
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.role-badge.student { background: #0891b220; color: #38bdf8; }
.role-badge.faculty { background: #6c63ff20; color: var(--accent2); }

.btn-logout {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text2);
  padding: 6px 16px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-family: var(--font-body);
  transition: all 0.2s;
}

.btn-logout:hover { border-color: var(--danger); color: var(--danger); }

/* ===== Auth Pages ===== */
.auth-page {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: radial-gradient(ellipse at 50% 0%, #6c63ff15 0%, transparent 70%);
}

.auth-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2.5rem;
  width: 100%;
  max-width: 440px;
  box-shadow: var(--shadow);
  animation: fadeUp 0.4s ease;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.auth-header { text-align: center; margin-bottom: 2rem; }
.auth-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }

.auth-header h1 {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 0.3rem;
}

.auth-header p { color: var(--text2); font-size: 0.95rem; }

.auth-form { display: flex; flex-direction: column; gap: 1.2rem; }
.auth-footer { text-align: center; margin-top: 1.5rem; color: var(--text2); font-size: 0.9rem; }
.auth-footer a { color: var(--accent2); text-decoration: none; font-weight: 500; }
.auth-footer a:hover { text-decoration: underline; }

/* ===== Forms ===== */
.form-group { display: flex; flex-direction: column; gap: 0.4rem; }

.form-group label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-group input,
.form-group select,
.form-group textarea {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
  transition: border-color 0.2s;
  outline: none;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px #6c63ff18;
}

.form-group select { cursor: pointer; }
.form-group textarea { resize: vertical; }

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

/* ===== Buttons ===== */
.btn-primary {
  background: linear-gradient(135deg, var(--accent), #8b5cf6);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 22px;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}

.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.btn-primary.btn-full { width: 100%; padding: 12px; font-size: 1rem; }

.btn-secondary {
  background: var(--bg3);
  color: var(--text2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 22px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary:hover { border-color: var(--text2); color: var(--text); }

.btn-edit {
  background: #0891b215;
  color: #38bdf8;
  border: 1px solid #0891b240;
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit:hover { background: #0891b230; }

.btn-delete {
  background: #ef444415;
  color: var(--danger);
  border: 1px solid #ef444430;
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-delete:hover { background: #ef444425; }

/* ===== Alerts ===== */
.alert {
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  margin-bottom: 1rem;
  font-size: 0.9rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.alert-success { background: #10b98115; border: 1px solid #10b98140; color: #34d399; }
.alert-error { background: #ef444415; border: 1px solid #ef444440; color: #f87171; }

.alert button {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 1.1rem;
  line-height: 1;
}

/* ===== Dashboard ===== */
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.dashboard-title {
  font-family: var(--font-heading);
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.3rem;
}

.dashboard-subtitle { color: var(--text2); font-size: 0.95rem; }
.overdue-warning { color: var(--danger); font-weight: 600; }

/* ===== Stats ===== */
.stats-row {
  display: flex;
  gap: 1rem;
}

.faculty-stats { margin-bottom: 2rem; }

.stat-box {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 20px;
  text-align: center;
  min-width: 80px;
}

.stat-box.urgent { border-color: #ef444440; }

.stat-num {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--accent2);
}

.stat-box.urgent .stat-num { color: var(--danger); }
.stat-label { font-size: 0.75rem; color: var(--text2); text-transform: uppercase; letter-spacing: 0.05em; }

/* ===== Filters ===== */
.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.search-input {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 16px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
  max-width: 400px;
}

.search-input:focus { border-color: var(--accent); }

.filter-chips { display: flex; gap: 0.5rem; flex-wrap: wrap; }

.chip {
  background: var(--bg2);
  border: 1px solid var(--border);
  color: var(--text2);
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.83rem;
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-body);
}

.chip:hover { border-color: var(--accent); color: var(--text); }
.chip.active { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }
.chip.year.active { background: #0891b2; border-color: #0891b2; }

/* ===== Section Headings ===== */
.section-heading {
  font-family: var(--font-heading);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1rem;
  margin-top: 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.section-heading.overdue { color: var(--danger); }

/* ===== Cards Grid ===== */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.2rem;
}

/* ===== Deadline Card ===== */
.deadline-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  transition: transform 0.2s, box-shadow 0.2s;
  animation: fadeUp 0.3s ease;
}

.deadline-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.deadline-card.urgent { border-color: #ef444430; }

.card-header { padding-left: 0.8rem; }
.card-title-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.3rem; }

.card-title {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
}

.card-subject { color: var(--text2); font-size: 0.85rem; }
.card-description { color: var(--text2); font-size: 0.88rem; line-height: 1.5; }

.category-badge {
  font-size: 0.75rem;
  padding: 2px 10px;
  border-radius: 20px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.card-meta { display: flex; flex-direction: column; gap: 0.3rem; }

.meta-row { display: flex; gap: 0.5rem; font-size: 0.85rem; }
.meta-label { color: var(--text2); min-width: 32px; }
.meta-value { color: var(--text); }

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
}

.footer-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; }

.priority-badge {
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 600;
}

.countdown-badge {
  font-size: 0.78rem;
  padding: 3px 10px;
  border-radius: 20px;
  background: #ffffff10;
  color: var(--text2);
}

.countdown-badge.urgent { background: #ef444418; color: var(--danger); font-weight: 600; }

.card-actions { display: flex; gap: 0.5rem; }

/* ===== Modal ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 1rem;
}

.modal-box {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2rem;
  width: 100%;
  max-width: 540px;
  max-height: 90vh;
  overflow-y: auto;
  animation: fadeUp 0.3s ease;
  box-shadow: 0 24px 64px rgba(0,0,0,0.6);
}

.modal-title {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.deadline-form { display: flex; flex-direction: column; gap: 1rem; }

.form-actions {
  display: flex;
  gap: 0.8rem;
  justify-content: flex-end;
  margin-top: 0.5rem;
}

/* ===== States ===== */
.loading-state, .empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text2);
}

.empty-state span { font-size: 3rem; display: block; margin-bottom: 1rem; }

/* ===== Scrollbar ===== */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent); }

/* ===== Responsive ===== */
@media (max-width: 600px) {
  .dashboard { padding: 1rem; }
  .dashboard-header { flex-direction: column; }
  .form-row { grid-template-columns: 1fr; }
  .cards-grid { grid-template-columns: 1fr; }
  .navbar { padding: 0 1rem; }
  .auth-card { padding: 1.5rem; }
  .user-info span:not(.role-badge) { display: none; }
}
