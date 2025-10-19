import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import ProcessList from './components/ProcessList'
import ProcessDetail from './components/ProcessDetail'
import ErrorTracking from './components/ErrorTracking'
import Dashboard from './workspace/components/Dashboard'
import CreateProcess from './components/CreateProcess'
import ProcessConfigurations from './components/ProcessConfigurations'
import AlertManagement from './components/AlertManagement'

const Sidebar = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/processes', label: 'Processes', icon: '⚙️' },
    { path: '/errors', label: 'Errors', icon: '🚨' },
    { path: '/alerts', label: 'Alerts', icon: '🔔' },
    { path: '/create-process', label: 'Create', icon: '➕' },
    { path: '/configurations', label: 'Configs', icon: '⚙️' }
  ]

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brand">
          Process Monitor
        </Link>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}

const Topbar = () => {
  const location = useLocation()
  
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard'
      case '/processes': return 'Processes'
      case '/errors': return 'Error Tracking'
      case '/alerts': return 'Alert Management'
      case '/create-process': return 'Create Process'
      case '/configurations': return 'Process Configurations'
      default: return 'Process Monitor'
    }
  }

  return (
    <div className="topbar">
      <h1 className="topbar-title">{getPageTitle()}</h1>
      <div className="topbar-actions">
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          Admin Panel
        </span>
      </div>
    </div>
  )
}

const AppLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <div className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/processes" element={<ProcessList />} />
            <Route path="/processes/:id" element={<ProcessDetail />} />
            <Route path="/errors" element={<ErrorTracking />} />
            <Route path="/alerts" element={<AlertManagement />} />
            <Route path="/create-process" element={<CreateProcess />} />
            <Route path="/configurations" element={<ProcessConfigurations />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

function App() {
  return <AppLayout />
}

export default App