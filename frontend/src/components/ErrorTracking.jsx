import React from 'react'
import { Link } from 'react-router-dom'
import { errorAPI } from '../services/api.jsx'
import { useErrors, useFilters, useDebounce } from '../hooks/useApi.jsx'
import { Button, Card, Input, Select, Table, Loading, Alert, Badge } from '../ui/BaseComponents'
import moment from 'moment'

const ErrorTracking = () => {
  const filters = useFilters({
    correlationId: '',
    processId: '',
    severity: '',
    resolved: ''
  })
  
  const debouncedCorrelationId = useDebounce(filters.filters.correlationId, 500)
  
  // Use filters with useErrors
  const { errors, loading, error, fetchErrors } = useErrors(filters.filters)

  // Update correlationId filter when debounced value changes
  React.useEffect(() => {
    if (debouncedCorrelationId !== filters.filters.correlationId) {
      filters.updateFilter('correlationId', debouncedCorrelationId)
    }
  }, [debouncedCorrelationId, filters])

  const getSeverityBadge = (severity) => {
    const severityClasses = {
      'HIGH': 'badge-danger',
      'MEDIUM': 'badge-warning',
      'LOW': 'badge-secondary',
      'CRITICAL': 'badge-danger'
    }
    
    return (
      <Badge 
        variant={severity === 'HIGH' || severity === 'CRITICAL' ? 'danger' : 
                severity === 'MEDIUM' ? 'warning' : 'secondary'}
      >
        {severity}
      </Badge>
    )
  }

  const getResolvedBadge = (resolved) => {
    return (
      <Badge variant={resolved ? 'success' : 'danger'}>
        {resolved ? 'Resolved' : 'Unresolved'}
      </Badge>
    )
  }

  const severityOptions = [
    { value: '', label: 'All Severities' },
    { value: 'CRITICAL', label: 'Critical' },
    { value: 'HIGH', label: 'High' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'LOW', label: 'Low' }
  ]

  const resolvedOptions = [
    { value: '', label: 'All' },
    { value: 'false', label: 'Unresolved' },
    { value: 'true', label: 'Resolved' }
  ]

  const tableColumns = [
    {
      key: 'id',
      header: 'Error ID',
      render: (value) => <code>{value}</code>
    },
    {
      key: 'correlationId',
      header: 'Correlation ID',
      render: (value) => (
        <Link to={`/processes?correlationId=${value}`}>
          {value}
        </Link>
      )
    },
    {
      key: 'processId',
      header: 'Process ID',
      render: (value) => (
        <Link to={`/processes/${value}`}>
          {value}
        </Link>
      )
    },
    {
      key: 'stepId',
      header: 'Step ID'
    },
    {
      key: 'errorType',
      header: 'Error Type',
      render: (value) => <code>{value}</code>
    },
    {
      key: 'severity',
      header: 'Severity',
      render: (value) => getSeverityBadge(value)
    },
    {
      key: 'resolved',
      header: 'Status',
      render: (value) => getResolvedBadge(value)
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      render: (value) => moment(value).format('MMM DD, YYYY HH:mm:ss')
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (value, row) => (
        <div>
          <Link to={`/processes/${row.processId}`} className="btn btn-primary" style={{ marginRight: '5px' }}>
            View Process
          </Link>
          <Link to={`/processes?correlationId=${row.correlationId}`} className="btn btn-secondary">
            View All
          </Link>
        </div>
      )
    }
  ]

  if (loading) {
    return <Loading message="Loading errors..." />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  return (
    <div>
      <Card title="Error Tracking" subtitle="Monitor and track all errors across processes with correlation ID tracking" />

      {/* Filters */}
      <Card title="Filters">
        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">Correlation ID</label>
            <Input
              placeholder="Filter by correlation ID"
              value={filters.filters.correlationId}
              onChange={(e) => filters.updateFilter('correlationId', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Process ID</label>
            <Input
              placeholder="Filter by process ID"
              value={filters.filters.processId}
              onChange={(e) => filters.updateFilter('processId', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Severity</label>
            <Select
              options={severityOptions}
              value={filters.filters.severity}
              onChange={(e) => filters.updateFilter('severity', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Resolution Status</label>
            <Select
              options={resolvedOptions}
              value={filters.filters.resolved}
              onChange={(e) => filters.updateFilter('resolved', e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Error List */}
      <Card title={`Errors (${errors?.length || 0})`}>
        {!errors || errors.length === 0 ? (
          <Loading message="No errors found" />
        ) : (
          <Table
            columns={tableColumns}
            data={errors}
          />
        )}
      </Card>

      {/* Error Statistics */}
      <Card title="Error Statistics">
        <div className="grid grid-4">
          <div className="stats-card">
            <div className="stats-number" style={{ color: '#dc3545' }}>
              {errors?.filter(e => !e.resolved).length || 0}
            </div>
            <div className="stats-label">Unresolved</div>
          </div>
          
          <div className="stats-card">
            <div className="stats-number" style={{ color: '#28a745' }}>
              {errors?.filter(e => e.resolved).length || 0}
            </div>
            <div className="stats-label">Resolved</div>
          </div>
          
          <div className="stats-card">
            <div className="stats-number" style={{ color: '#dc3545' }}>
              {errors?.filter(e => e.severity === 'HIGH' || e.severity === 'CRITICAL').length || 0}
            </div>
            <div className="stats-label">High/Critical</div>
          </div>
          
          <div className="stats-card">
            <div className="stats-number" style={{ color: '#6c757d' }}>
              {errors?.length || 0}
            </div>
            <div className="stats-label">Total Errors</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ErrorTracking