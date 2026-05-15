const summaryCards = [
  {
    label: 'Active Event',
    value: 'Sanya & Ayaan',
    detail: '10 days to wedding',
    accent: 'purple'
  },
  {
    label: 'Budget used',
    value: '₹1.85L',
    detail: '75% of ₹2.5L',
    accent: 'emerald'
  },
  {
    label: 'Tasks done',
    value: '18 / 24',
    detail: '75% complete',
    accent: 'sky'
  },
  {
    label: 'RSVP confirmed',
    value: '112',
    detail: '28 pending',
    accent: 'amber'
  }
];

const quickActions = [
  {
    label: 'Create event',
    description: 'Start a new planner timeline',
    color: 'purple'
  },
  {
    label: 'Add vendor',
    description: 'Capture supplier details & payment',
    color: 'emerald'
  },
  {
    label: 'Add guest',
    description: 'Build the guest list and RSVPs',
    color: 'sky'
  },
  {
    label: 'Track budget',
    description: 'Monitor spend and smart alerts',
    color: 'amber'
  }
];

const featureCards = [
  {
    title: 'Checklist & milestones',
    description: 'Visual task progress for ceremony, reception, invites and logistics.',
    highlight: 'On track'
  },
  {
    title: 'Vendor manager',
    description: 'Manage supplier status, payments, and contracts in one place.',
    highlight: '4 vendors due'
  },
  {
    title: 'Guest + stay plan',
    description: 'Keep RSVP, accommodations and travel details together.',
    highlight: '6 hotel blocks reserved'
  },
  {
    title: 'Smart budget view',
    description: 'Find overspend risk and reallocate budget automatically.',
    highlight: '₹38k under review'
  }
];

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Wedding Chimes</div>
        <nav className="nav-links">
          <button className="nav-button">Profile</button>
          <button className="nav-button outlined">Invite</button>
        </nav>
      </header>

      <main className="page-content">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Your wedding planning cockpit</p>
            <h1>Plan the perfect celebration with focus, rhythm, and control.</h1>
            <p className="hero-copy">
              Start from your dashboard: manage events, vendors, guests, budgets, and checklist all in one place.
            </p>
            <div className="hero-actions">
              <button className="primary-button">Continue planning</button>
              <button className="secondary-button">View event summary</button>
            </div>
          </div>
          <div className="hero-panel">
            <div className="event-chip">Live event</div>
            <div className="hero-panel-card">
              <h2>Wedding checklist</h2>
              <p>23 of 30 tasks complete</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '76%' }} />
              </div>
            </div>
            <div className="hero-panel-card accent-card">
              <h2>Budget health</h2>
              <p>₹1.85L spent from ₹2.5L</p>
              <div className="budget-pill">Stay under budget</div>
            </div>
          </div>
        </section>

        <section className="summary-grid" aria-label="Summary cards">
          {summaryCards.map((card) => (
            <article key={card.label} className={`summary-card ${card.accent}`}>
              <span>{card.label}</span>
              <strong>{card.value}</strong>
              <p>{card.detail}</p>
            </article>
          ))}
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Quick actions</p>
              <h2>What do you want to do next?</h2>
            </div>
            <button className="text-link">Open planner</button>
          </div>

          <div className="action-grid">
            {quickActions.map((action) => (
              <article key={action.label} className="action-card">
                <div className={`action-badge ${action.color}`} />
                <h3>{action.label}</h3>
                <p>{action.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Event intelligence</p>
              <h2>Keep your wedding plan sharp</h2>
            </div>
            <button className="text-link">Open analytics</button>
          </div>

          <div className="features-grid">
            {featureCards.map((feature) => (
              <article key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-note">{feature.highlight}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="insight-strip">
          <div>
            <p className="insight-title">Smart budgeting alert</p>
            <p className="insight-copy">
              Caterer cost is approaching the assigned budget. Consider reallocating ₹12,000 from decor or guest travel.
            </p>
          </div>
          <button className="text-link">Review budget</button>
        </section>
      </main>
    </div>
  );
}

export default App;
