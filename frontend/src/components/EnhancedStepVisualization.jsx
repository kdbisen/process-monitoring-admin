import React, { useState } from 'react'
import { Card, Button, Badge, Loading, Alert } from '../ui/BaseComponents'

const EnhancedStepVisualization = ({ steps = [] }) => {
  const [expandedSteps, setExpandedSteps] = useState(new Set())
  const [selectedStep, setSelectedStep] = useState(null)

  const toggleStepExpansion = (stepId) => {
    const newExpanded = new Set(expandedSteps)
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId)
    } else {
      newExpanded.add(stepId)
    }
    setExpandedSteps(newExpanded)
  }

  const getStepStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED': return '✅'
      case 'FAILED': return '❌'
      case 'IN_PROGRESS': return '🔄'
      case 'PENDING': return '⏳'
      case 'RETRYING': return '🔄'
      default: return '❓'
    }
  }

  const getStepStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return '#10b981'
      case 'FAILED': return '#ef4444'
      case 'IN_PROGRESS': return '#06b6d4'
      case 'PENDING': return '#f59e0b'
      case 'RETRYING': return '#8b5cf6'
      default: return '#64748b'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL': return '#dc2626'
      case 'HIGH': return '#ea580c'
      case 'MEDIUM': return '#d97706'
      case 'LOW': return '#059669'
      default: return '#6b7280'
    }
  }

  const formatDuration = (ms) => {
    if (ms === 0) return '-'
    if (ms < 1000) return `${ms}ms`
    if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
    return `${(ms / 60000).toFixed(1)}m`
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '-'
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${Math.round(bytes / Math.pow(1024, i) * 100) / 100}${sizes[i]}`
  }

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '-'
    return new Date(timestamp).toLocaleTimeString()
  }

  const getExecutionModeIcon = (mode) => {
    switch (mode) {
      case 'SYNC': return '🔄'
      case 'ASYNC': return '⚡'
      default: return '❓'
    }
  }

  const getDependencyStatus = (step, allSteps) => {
    if (!step.dependencies || step.dependencies.length === 0) {
      return { status: 'ready', message: 'No dependencies' }
    }

    const dependencySteps = step.dependencies.map(depId => 
      allSteps.find(s => s.stepId === depId)
    ).filter(Boolean)

    const completedDeps = dependencySteps.filter(dep => dep.status === 'COMPLETED')
    const failedDeps = dependencySteps.filter(dep => dep.status === 'FAILED')

    if (failedDeps.length > 0) {
      return { status: 'blocked', message: `${failedDeps.length} failed dependencies` }
    }

    if (completedDeps.length === dependencySteps.length) {
      return { status: 'ready', message: 'All dependencies completed' }
    }

    return { status: 'waiting', message: `${completedDeps.length}/${dependencySteps.length} dependencies completed` }
  }

  if (!steps || steps.length === 0) {
    return (
      <Card className="card-compact">
        <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>📋</div>
          No steps found for this process
        </div>
      </Card>
    )
  }

  return (
    <div>
      {/* Process Flow Overview */}
      <Card title="Process Flow" className="card-compact">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', padding: '8px 0' }}>
          {steps.map((step, index) => {
            const depStatus = getDependencyStatus(step, steps)
            const isExpanded = expandedSteps.has(step.id)
            
            return (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center', minWidth: 'fit-content' }}>
                {/* Step Node */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '8px',
                    borderRadius: '8px',
                    border: `2px solid ${getStepStatusColor(step.status)}`,
                    backgroundColor: step.status === 'COMPLETED' ? '#f0fdf4' : 
                                   step.status === 'FAILED' ? '#fef2f2' : 
                                   step.status === 'IN_PROGRESS' ? '#f0f9ff' : '#f9fafb',
                    cursor: 'pointer',
                    minWidth: '120px',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => toggleStepExpansion(step.id)}
                >
                  <div style={{ fontSize: '16px', marginBottom: '4px' }}>
                    {getStepStatusIcon(step.status)}
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 'bold', textAlign: 'center', marginBottom: '2px' }}>
                    {step.stepOrder}
                  </div>
                  <div style={{ fontSize: '10px', textAlign: 'center', color: '#666', lineHeight: '1.2' }}>
                    {step.stepName.split(' ').slice(0, 2).join(' ')}
                  </div>
                  <div style={{ fontSize: '9px', color: '#999', marginTop: '2px' }}>
                    {formatDuration(step.durationMs)}
                  </div>
                </div>

                {/* Connector Arrow */}
                {index < steps.length - 1 && (
                  <div style={{ 
                    margin: '0 8px',
                    fontSize: '12px',
                    color: '#d1d5db'
                  }}>
                    →
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Detailed Step Information */}
      <Card title="Step Details" className="card-compact">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {steps.map((step) => {
            const isExpanded = expandedSteps.has(step.id)
            const depStatus = getDependencyStatus(step, steps)
            
            return (
              <div key={step.id} className="card" style={{ marginBottom: '8px' }}>
                {/* Step Header */}
                <div 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'flex-start',
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '6px',
                    backgroundColor: isExpanded ? '#f8fafc' : 'transparent',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => toggleStepExpansion(step.id)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '16px' }}>{getStepStatusIcon(step.status)}</span>
                      <h4 style={{ fontSize: '14px', margin: 0, color: getStepStatusColor(step.status) }}>
                        {step.stepName}
                      </h4>
                      <Badge 
                        variant={step.status === 'COMPLETED' ? 'success' : 
                               step.status === 'FAILED' ? 'danger' : 
                               step.status === 'IN_PROGRESS' ? 'info' : 'warning'}
                        style={{ fontSize: '9px' }}
                      >
                        {step.status}
                      </Badge>
                    </div>
                    
                    <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>
                      Step {step.stepOrder} • {step.stepId} • {step.executorClass}
                    </div>

                    <div style={{ display: 'flex', gap: '12px', fontSize: '10px', color: '#999' }}>
                      <span>🕒 {formatTimestamp(step.startedAt)}</span>
                      <span>⏱️ {formatDuration(step.durationMs)}</span>
                      <span>{getExecutionModeIcon(step.executionMode)} {step.executionMode}</span>
                      <span>🔄 {step.retryCount}/{step.maxRetries}</span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', marginBottom: '4px' }}>
                      {isExpanded ? '▼' : '▶'}
                    </div>
                    <div style={{ fontSize: '10px', color: '#666' }}>
                      {depStatus.status === 'ready' ? '✅' : 
                       depStatus.status === 'blocked' ? '❌' : '⏳'} 
                      {depStatus.message}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div style={{ 
                    marginTop: '12px', 
                    padding: '12px', 
                    backgroundColor: '#f8fafc',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}>
                    {/* Performance Metrics */}
                    <div style={{ marginBottom: '12px' }}>
                      <h5 style={{ fontSize: '12px', marginBottom: '8px', color: '#374151' }}>
                        📊 Performance Metrics
                      </h5>
                      <div className="grid grid-4" style={{ fontSize: '11px' }}>
                        <div>
                          <strong>Memory:</strong> {formatBytes(step.memoryUsedBytes)}
                        </div>
                        <div>
                          <strong>CPU Time:</strong> {formatDuration(step.cpuTimeMs)}
                        </div>
                        <div>
                          <strong>Started:</strong> {formatTimestamp(step.startedAt)}
                        </div>
                        <div>
                          <strong>Completed:</strong> {formatTimestamp(step.completedAt)}
                        </div>
                      </div>
                    </div>

                    {/* Dependencies */}
                    {step.dependencies && step.dependencies.length > 0 && (
                      <div style={{ marginBottom: '12px' }}>
                        <h5 style={{ fontSize: '12px', marginBottom: '8px', color: '#374151' }}>
                          🔗 Dependencies
                        </h5>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {step.dependencies.map((dep, index) => (
                            <Badge key={index} variant="info" style={{ fontSize: '9px' }}>
                              {dep}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Input Payload */}
                    {step.inputPayload && (
                      <div style={{ marginBottom: '12px' }}>
                        <details>
                          <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151' }}>
                            📥 Input Payload
                          </summary>
                          <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                            {JSON.stringify(step.inputPayload, null, 2)}
                          </div>
                        </details>
                      </div>
                    )}

                    {/* Output Result */}
                    {step.outputResult && (
                      <div style={{ marginBottom: '12px' }}>
                        <details>
                          <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151' }}>
                            📤 Output Result
                          </summary>
                          <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                            {JSON.stringify(step.outputResult, null, 2)}
                          </div>
                        </details>
                      </div>
                    )}

                    {/* Error Information */}
                    {step.errorMessage && (
                      <div style={{ marginBottom: '12px' }}>
                        <h5 style={{ fontSize: '12px', marginBottom: '8px', color: '#dc2626' }}>
                          ❌ Error Details
                        </h5>
                        <Alert variant="danger" style={{ fontSize: '11px', marginBottom: '8px' }}>
                          {step.errorMessage}
                        </Alert>
                        {step.stackTrace && (
                          <details>
                            <summary style={{ fontSize: '11px', cursor: 'pointer' }}>Stack Trace</summary>
                            <pre style={{ 
                              fontSize: '9px', 
                              marginTop: '4px', 
                              whiteSpace: 'pre-wrap',
                              backgroundColor: '#fef2f2',
                              padding: '8px',
                              borderRadius: '4px',
                              border: '1px solid #fecaca'
                            }}>
                              {step.stackTrace}
                            </pre>
                          </details>
                        )}
                      </div>
                    )}

                    {/* Step Configuration */}
                    {step.stepConfig && (
                      <div>
                        <details>
                          <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151' }}>
                            ⚙️ Step Configuration
                          </summary>
                          <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                            {JSON.stringify(step.stepConfig, null, 2)}
                          </div>
                        </details>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Step Summary Statistics */}
      <Card title="Step Summary" className="card-compact">
        <div className="grid grid-4">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
              {steps.filter(s => s.status === 'COMPLETED').length}
            </div>
            <div style={{ fontSize: '11px', color: '#666' }}>Completed</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ef4444' }}>
              {steps.filter(s => s.status === 'FAILED').length}
            </div>
            <div style={{ fontSize: '11px', color: '#666' }}>Failed</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#06b6d4' }}>
              {steps.filter(s => s.status === 'IN_PROGRESS').length}
            </div>
            <div style={{ fontSize: '11px', color: '#666' }}>In Progress</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#64748b' }}>
              {formatDuration(steps.reduce((sum, s) => sum + s.durationMs, 0))}
            </div>
            <div style={{ fontSize: '11px', color: '#666' }}>Total Duration</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default EnhancedStepVisualization
