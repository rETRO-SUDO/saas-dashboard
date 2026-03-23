import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  { id: 1, title: 'Analytics Pro', type: 'Dashboard', users: '12K+', rating: 4.9, color: '#6366f1', icon: '📊' },
  { id: 2, title: 'TaskFlow', type: 'Project Management', users: '8K+', rating: 4.8, color: '#10b981', icon: '✅' },
  { id: 3, title: 'CloudSync', type: 'SaaS Platform', users: '25K+', rating: 4.7, color: '#f59e0b', icon: '☁️' },
]

const stats = [
  { label: 'Total Users', value: '45K+' },
  { label: 'Revenue', value: '$1.2M' },
  { label: 'Active Projects', value: '320' },
  { label: 'Team Members', value: '28' },
]

function App() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="logo">⚡ LaunchPad</div>
        <div className="menu">
          {['Dashboard', 'Projects', 'Analytics', 'Team', 'Settings'].map((item, i) => (
            <motion.a
              key={item}
              className={activeTab === i ? 'active' : ''}
              onClick={() => setActiveTab(i)}
              whileHover={{ x: 5 }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </nav>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back!</p>
          </div>
          <button className="add-btn">+ New Project</button>
        </header>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </motion.div>
          ))}
        </div>

        <section className="projects-section">
          <h2>Featured Projects</h2>
          <div className="projects-list">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                className="project-row"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.01, background: 'rgba(255,255,255,0.05)' }}
              >
                <div className="project-icon" style={{ background: project.color }}>
                  {project.icon}
                </div>
                <div className="project-details">
                  <h3>{project.title}</h3>
                  <span>{project.type}</span>
                </div>
                <div className="project-stat">
                  <span className="label">Users</span>
                  <span className="value">{project.users}</span>
                </div>
                <div className="project-stat">
                  <span className="label">Rating</span>
                  <span className="value">⭐ {project.rating}</span>
                </div>
                <motion.button 
                  className="view-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View
                </motion.button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="chart-section">
          <motion.div 
            className="chart"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h3>Revenue Overview</h3>
            <div className="chart-bars">
              {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                <motion.div
                  key={i}
                  className="bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                />
              ))}
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}

export default App
