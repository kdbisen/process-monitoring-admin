import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { processAPI } from '../services/api.jsx'
import { Card, Button, Loading, Alert, StatusBadge, Badge } from '../ui/BaseComponents'
import EnhancedStepVisualization from './EnhancedStepVisualization'
import StepperUI from './StepperUI'
import moment from 'moment'

const ProcessDetail = () => {
  const { id } = useParams()
  const [process, setProcess] = React.useState(null)
  const [steps, setSteps] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [viewMode, setViewMode] = React.useState('stepper') // 'stepper' or 'enhanced'

  React.useEffect(() => {
    const fetchData = async () => {
      if (!id) return
      
      setLoading(true)
      setError(null)
      
      try {
        const processResponse = await processAPI.getProcess(id)
        setProcess(processResponse)
        
        const stepsResponse = await processAPI.getProcessSteps(id)
        setSteps(stepsResponse)
      } catch (err) {
        console.error('Error fetching process details:', err)
        setError(err.message || 'Failed to fetch process details')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const handleRetry = async () => {
    try {
      await processAPI.retryProcess(id)
      alert('Process retry initiated successfully')
      // Refresh the data
      const processResponse = await processAPI.getProcess(id)
      setProcess(processResponse)
    } catch (err) {
      alert('Failed to retry process')
      console.error('Error retrying process:', err)
    }
  }

  const formatDuration = (ms) => {
    if (ms === 0) return '-'
    return `${(ms / 1000).toFixed(1)}s`
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '-'
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  if (loading) {
    return <Loading message="Loading process details..." />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  if (!process) {
    return <Alert variant="danger">Process not found</Alert>
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '12px' }}>
        <Link to="/processes" className="btn btn-secondary btn-sm">
          ← Back to Processes
        </Link>
      </div>

      {/* Process Overview */}
      <Card 
        title={`Process: ${process.id}`}
        subtitle={`Correlation ID: ${process.correlationId}`}
        className="card-compact"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <StatusBadge status={process.status} />
          </div>
          <div style={{ textAlign: 'right' }}>
            {process.status === 'FAILED' && (
              <Button
                variant="warning"
                size="small"
                onClick={handleRetry}
              >
                Retry Process
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-3">
          <div>
            <strong>Type:</strong> {process.requestType}
          </div>
          <div>
            <strong>Unit:</strong> {process.businessUnit}
          </div>
          <div>
            <strong>Priority:</strong> 
            <Badge 
              variant={process.priority === 'HIGH' ? 'danger' : process.priority === 'MEDIUM' ? 'warning' : 'secondary'}
              style={{ marginLeft: '4px' }}
            >
              {process.priority}
            </Badge>
          </div>
        </div>

        <div className="grid grid-4" style={{ marginTop: '12px' }}>
          <div>
            <strong>Duration:</strong> {formatDuration(process.totalExecutionTimeMs)}
          </div>
          <div>
            <strong>Steps:</strong> {process.totalStepsExecuted}
          </div>
          <div>
            <strong>Success:</strong> {process.successfulSteps}
          </div>
          <div>
            <strong>Failed:</strong> {process.failedSteps}
          </div>
        </div>

        {process.errorMessage && (
          <div style={{ marginTop: '12px' }}>
            <strong>Error:</strong>
            <Alert variant="danger" style={{ marginTop: '4px', fontSize: '12px' }}>
              {process.errorMessage}
            </Alert>
          </div>
        )}
      </Card>

      {/* Process Configuration */}
      <Card title="Process Configuration" className="card-compact">
        <div className="json-viewer">
          {JSON.stringify(process.processConfig, null, 2)}
        </div>
      </Card>

      {/* Process Steps with View Toggle */}
      <Card 
        title={`Process Steps (${steps.length})`}
        subtitle={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
            <span>Step execution details and data flow</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button 
                variant={viewMode === 'stepper' ? 'primary' : 'secondary'}
                size="small"
                onClick={() => setViewMode('stepper')}
                style={{ fontSize: '10px' }}
              >
                📊 Stepper View
              </Button>
              <Button 
                variant={viewMode === 'enhanced' ? 'primary' : 'secondary'}
                size="small"
                onClick={() => setViewMode('enhanced')}
                style={{ fontSize: '10px' }}
              >
                📋 Enhanced View
              </Button>
            </div>
          </div>
        }
        className="card-compact"
      >
        {viewMode === 'stepper' ? (
          <StepperUI steps={steps} />
        ) : (
          <EnhancedStepVisualization steps={steps} />
        )}
      </Card>
    </div>
  )
}

export default ProcessDetail