import React from 'react'
import { Link } from 'react-router-dom'
import { useStatistics, useProcesses } from '../hooks/useApi.jsx'
import { Card, Table, Loading, Alert, StatusBadge } from '../ui/BaseComponents'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const { statistics, loading: statsLoading, error: statsError } = useStatistics()
  const { processes, loading: processesLoading, error: processesError } = useProcesses({}, { limit: 5 })

  // Loading state
  if (statsLoading || processesLoading) {
    return <Loading message="Loading dashboard..." />
  }

  // Error state
  if (statsError || processesError) {
    return <Alert variant="danger">{statsError || processesError}</Alert>
  }

  // No data state
  if (!statistics) {
    return <Loading message="No data available" />
  }

  // Chart data preparation
  const processStatusData = [
    { name: 'Completed', value: statistics.processes.completed, color: '#10b981' },
    { name: 'Failed', value: statistics.processes.failed, color: '#ef4444' },
    { name: 'In Progress', value: statistics.processes.inProgress, color: '#06b6d4' },
    { name: 'Retrying', value: statistics.processes.retrying, color: '#f59e0b' },
    { 
      name: 'Pending', 
      value: statistics.processes.total - statistics.processes.completed - statistics.processes.failed - statistics.processes.inProgress - statistics.processes.retrying, 
      color: '#64748b' 
    }
  ]

  const performanceData = [
    { name: 'Success Rate', value: statistics.performance.successRate },
    { name: 'Avg Time (s)', value: Math.round(statistics.performance.averageExecutionTimeMs / 1000) }
  ]

  // Table columns configuration
  const recentProcessesColumns = [
    {
      key: 'id',
      header: 'ID',
      render: (value) => (
        <Link to={`/processes/${value}`} className="text-sm">
          {value.split('-')[1]}
        </Link>
      )
    },
    {
      key: 'requestType',
      header: 'Type',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value} />
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (value) => <span className="text-xs">{new Date(value).toLocaleDateString()}</span>
    },
    {
      key: 'totalExecutionTimeMs',
      header: 'Duration',
      render: (value) => <span className="text-sm">{value > 0 ? `${(value / 1000).toFixed(1)}s` : '-'}</span>
    }
  ]

  // Statistics cards data
  const statsCards = [
    { label: 'Total', value: statistics.processes.total, color: '#10b981' },
    { label: 'Completed', value: statistics.processes.completed, color: '#06b6d4' },
    { label: 'Failed', value: statistics.processes.failed, color: '#ef4444' },
    { label: 'Errors', value: statistics.errors.unresolved, color: '#f59e0b' }
  ]

  // Quick actions data
  const quickActions = [
    { path: '/processes', icon: '📊', label: 'Processes', variant: 'primary' },
    { path: '/errors', icon: '🚨', label: 'Errors', variant: 'danger' },
    { path: '/create-process', icon: '➕', label: 'Create', variant: 'success' }
  ]

  return (
    <div className="dashboard">
      {/* Statistics Overview */}
      <div className="grid grid-4 mb-4">
        {statsCards.map((stat, index) => (
          <div key={index} className="stats-card">
            <div className="stats-number" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="stats-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-2 mb-4">
        <Card title="Status Distribution" className="card-compact">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={processStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {processStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Performance Metrics" className="card-compact">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={11} />
              <YAxis fontSize={11} />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Processes */}
      <Card 
        title="Recent Processes"
        subtitle={
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-sm">Latest executions</span>
            <Link to="/processes" className="btn btn-primary btn-sm">
              View All
            </Link>
          </div>
        }
        className="card-compact mb-4"
      >
        {!processes || processes.length === 0 ? (
          <Loading message="No recent processes" />
        ) : (
          <Table
            columns={recentProcessesColumns}
            data={processes}
          />
        )}
      </Card>

      {/* Quick Actions */}
      <Card title="Quick Actions" className="card-compact">
        <div className="grid grid-3">
          {quickActions.map((action, index) => (
            <Link 
              key={index}
              to={action.path} 
              className={`btn btn-${action.variant} btn-sm text-center`}
              style={{ padding: '8px' }}
            >
              <div className="text-lg mb-1">{action.icon}</div>
              <div className="text-xs">{action.label}</div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Dashboard