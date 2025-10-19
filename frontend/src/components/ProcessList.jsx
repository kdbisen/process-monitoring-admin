import React from 'react'
import { Link } from 'react-router-dom'
import { processAPI } from '../services/api.jsx'
import { useProcesses, usePagination, useFilters, useDebounce } from '../hooks/useApi.jsx'
import { Button, Card, Input, Select, Table, Loading, Alert, StatusBadge, Badge } from '../ui/BaseComponents'
import moment from 'moment'

const ProcessList = () => {
  const pagination = usePagination()
  const filters = useFilters({
    status: '',
    requestType: '',
    tenantId: '',
    correlationId: '',
    search: ''
  })
  
  const debouncedSearch = useDebounce(filters.filters.search, 500)
  
  // Use filters and pagination with useProcesses
  const { processes, loading, error, fetchProcesses } = useProcesses(filters.filters, pagination.pagination)

  // Update search filter when debounced search changes
  React.useEffect(() => {
    if (debouncedSearch !== filters.filters.search) {
      filters.updateFilter('search', debouncedSearch)
    }
  }, [debouncedSearch, filters])

  const handleRetry = async (processId) => {
    try {
      await processAPI.retryProcess(processId)
      alert('Process retry initiated successfully')
      // Refresh the list using the hook
      fetchProcesses()
    } catch (err) {
      alert('Failed to retry process')
      console.error('Error retrying process:', err)
    }
  }

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'IN_PROGRESS', label: 'In Progress' },
    { value: 'COMPLETED', label: 'Completed' },
    { value: 'FAILED', label: 'Failed' },
    { value: 'RETRYING', label: 'Retrying' }
  ]

  const requestTypeOptions = [
    { value: '', label: 'All Types' },
    { value: 'ONBOARDING', label: 'Onboarding' },
    { value: 'DOCUMENT_VERIFICATION', label: 'Document Verification' },
    { value: 'KYC_VERIFICATION', label: 'KYC Verification' },
    { value: 'COMPLIANCE_CHECK', label: 'Compliance Check' },
    { value: 'RISK_ASSESSMENT', label: 'Risk Assessment' }
  ]

  const limitOptions = [
    { value: 5, label: '5' },
    { value: 10, label: '10' },
    { value: 25, label: '25' },
    { value: 50, label: '50' }
  ]

  const tableColumns = [
    {
      key: 'id',
      header: 'ID',
      render: (value, row) => (
        <Link to={`/processes/${row.id}`} style={{ fontSize: '12px' }}>
          {value.split('-')[1]}
        </Link>
      )
    },
    {
      key: 'correlationId',
      header: 'Correlation',
      render: (value) => (
        <Link to={`/errors?correlationId=${value}`} style={{ fontSize: '11px' }}>
          {value.split('-')[1]}
        </Link>
      )
    },
    {
      key: 'requestType',
      header: 'Type',
      render: (value) => <span style={{ fontSize: '12px' }}>{value}</span>
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value} />
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (value) => (
        <Badge 
          variant={value === 'HIGH' ? 'danger' : value === 'MEDIUM' ? 'warning' : 'secondary'}
        >
          {value}
        </Badge>
      )
    },
    {
      key: 'businessUnit',
      header: 'Unit',
      render: (value) => <span style={{ fontSize: '11px' }}>{value}</span>
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (value) => <span style={{ fontSize: '11px' }}>{moment(value).format('MM/DD HH:mm')}</span>
    },
    {
      key: 'totalExecutionTimeMs',
      header: 'Duration',
      render: (value) => <span style={{ fontSize: '12px' }}>{value > 0 ? `${(value / 1000).toFixed(1)}s` : '-'}</span>
    },
    {
      key: 'steps',
      header: 'Steps',
      render: (value, row) => (
        <span style={{ fontSize: '11px' }}>
          {row.successfulSteps}/{row.totalStepsExecuted}
          {row.failedSteps > 0 && (
            <Badge variant="danger" style={{ marginLeft: '2px', fontSize: '9px' }}>
              {row.failedSteps}
            </Badge>
          )}
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (value, row) => (
        <div>
          <Link to={`/processes/${row.id}`} className="btn btn-primary btn-sm" style={{ marginRight: '2px' }}>
            View
          </Link>
          {row.status === 'FAILED' && (
            <Button
              variant="warning"
              size="small"
              onClick={() => handleRetry(row.id)}
            >
              Retry
            </Button>
          )}
        </div>
      )
    }
  ]

  if (loading) {
    return <Loading message="Loading processes..." />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  return (
    <div>
      {/* Filters - Compact */}
      <Card title="Filters" className="card-compact">
        <div className="grid grid-3">
          <div className="form-group">
            <label className="form-label">Search</label>
            <Input
              placeholder="Search processes..."
              value={filters.filters.search}
              onChange={(e) => filters.updateFilter('search', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Status</label>
            <Select
              options={statusOptions}
              value={filters.filters.status}
              onChange={(e) => filters.updateFilter('status', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Type</label>
            <Select
              options={requestTypeOptions}
              value={filters.filters.requestType}
              onChange={(e) => filters.updateFilter('requestType', e.target.value)}
            />
          </div>
        </div>
        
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
            <label className="form-label">Per Page</label>
            <Select
              options={limitOptions}
              value={pagination.limit}
              onChange={(e) => pagination.setLimit(parseInt(e.target.value))}
            />
          </div>
        </div>
      </Card>

      {/* Process List - Compact */}
      <Card title={`Processes (${pagination.totalItems || 0})`} className="card-compact">
        {!processes || processes.length === 0 ? (
          <Loading message="No processes found" />
        ) : (
          <>
            <Table
              columns={tableColumns}
              data={processes}
            />

            {/* Pagination - Compact */}
            {pagination.totalPages > 1 && (
              <div className="text-center mt-2">
                <Button
                  variant="secondary"
                  size="small"
                  disabled={!pagination.hasPrev}
                  onClick={pagination.prevPage}
                >
                  ←
                </Button>
                <span style={{ margin: '0 12px', fontSize: '12px' }}>
                  {pagination.page} / {pagination.totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="small"
                  disabled={!pagination.hasNext}
                  onClick={pagination.nextPage}
                >
                  →
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  )
}

export default ProcessList