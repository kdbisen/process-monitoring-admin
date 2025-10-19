import React, { useState } from 'react'
import { Card, Badge, Button } from '../ui/BaseComponents'

const StepperUI = ({ steps = [] }) => {
  const [expandedSteps, setExpandedSteps] = useState(new Set())
  const [activeStep, setActiveStep] = useState(0)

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

  const getStepStatusBg = (status) => {
    switch (status) {
      case 'COMPLETED': return '#f0fdf4'
      case 'FAILED': return '#fef2f2'
      case 'IN_PROGRESS': return '#f0f9ff'
      case 'PENDING': return '#fffbeb'
      case 'RETRYING': return '#faf5ff'
      default: return '#f9fafb'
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

  const getDependencyStatus = (step, allSteps) => {
    if (!step.dependencies || step.dependencies.length === 0) {
      return { status: 'ready', message: 'No dependencies', color: '#10b981' }
    }

    const dependencySteps = step.dependencies.map(depId => 
      allSteps.find(s => s.stepId === depId)
    ).filter(Boolean)

    const completedDeps = dependencySteps.filter(dep => dep.status === 'COMPLETED')
    const failedDeps = dependencySteps.filter(dep => dep.status === 'FAILED')

    if (failedDeps.length > 0) {
      return { status: 'blocked', message: `${failedDeps.length} failed dependencies`, color: '#ef4444' }
    }

    if (completedDeps.length === dependencySteps.length) {
      return { status: 'ready', message: 'All dependencies completed', color: '#10b981' }
    }

    return { status: 'waiting', message: `${completedDeps.length}/${dependencySteps.length} dependencies completed`, color: '#f59e0b' }
  }

  if (!steps || steps.length === 0) {
    return (
      <Card className="card-compact">
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
          <h3 style={{ marginBottom: '8px' }}>No Steps Found</h3>
          <p>This process doesn't have any steps configured yet.</p>
        </div>
      </Card>
    )
  }

  return (
    <div>
      {/* Process Flow Stepper */}
      <Card title="Process Flow Stepper" className="card-compact">
        <div style={{ position: 'relative', padding: '20px 0' }}>
          {/* Progress Line */}
          <div style={{
            position: 'absolute',
            top: '50px',
            left: '30px',
            right: '30px',
            height: '2px',
            backgroundColor: '#e5e7eb',
            zIndex: 1
          }} />
          
          {/* Steps */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            {steps.map((step, index) => {
              const isExpanded = expandedSteps.has(step.id)
              const depStatus = getDependencyStatus(step, steps)
              const isActive = index === activeStep
              
              return (
                <div key={step.id} style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  flex: 1,
                  position: 'relative',
                  zIndex: 2
                }}>
                  {/* Step Circle */}
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: getStepStatusBg(step.status),
                      border: `3px solid ${getStepStatusColor(step.status)}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      transform: isActive ? 'scale(1.1)' : 'scale(1)',
                      boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.15)' : '0 2px 4px rgba(0,0,0,0.1)',
                      marginBottom: '12px'
                    }}
                    onClick={() => {
                      setActiveStep(index)
                      toggleStepExpansion(step.id)
                    }}
                  >
                    {getStepStatusIcon(step.status)}
                  </div>

                  {/* Step Number */}
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: '#666',
                    marginBottom: '4px'
                  }}>
                    Step {step.stepOrder}
                  </div>

                  {/* Step Name */}
                  <div style={{
                    fontSize: '11px',
                    textAlign: 'center',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '4px',
                    lineHeight: '1.2'
                  }}>
                    {step.stepName.split(' ').slice(0, 2).join(' ')}
                  </div>

                  {/* Duration */}
                  <div style={{
                    fontSize: '10px',
                    color: '#9ca3af',
                    marginBottom: '8px'
                  }}>
                    {formatDuration(step.durationMs)}
                  </div>

                  {/* Dependency Status */}
                  <div style={{
                    fontSize: '9px',
                    color: depStatus.color,
                    textAlign: 'center',
                    fontWeight: '500'
                  }}>
                    {depStatus.message}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>

      {/* Active Step Details */}
      {steps[activeStep] && (
        <Card title={`Step ${steps[activeStep].stepOrder}: ${steps[activeStep].stepName}`} className="card-compact">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ fontSize: '20px' }}>{getStepStatusIcon(steps[activeStep].status)}</span>
                <Badge 
                  variant={steps[activeStep].status === 'COMPLETED' ? 'success' : 
                         steps[activeStep].status === 'FAILED' ? 'danger' : 
                         steps[activeStep].status === 'IN_PROGRESS' ? 'info' : 'warning'}
                  style={{ fontSize: '10px' }}
                >
                  {steps[activeStep].status}
                </Badge>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                {steps[activeStep].stepId} • {steps[activeStep].executorClass}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Button 
                variant="secondary" 
                size="small"
                onClick={() => toggleStepExpansion(steps[activeStep].id)}
                style={{ fontSize: '10px' }}
              >
                {expandedSteps.has(steps[activeStep].id) ? 'Collapse' : 'Expand'}
              </Button>
            </div>
          </div>

          {/* Step Metrics */}
          <div className="grid grid-4" style={{ marginBottom: '16px' }}>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>
                {formatDuration(steps[activeStep].durationMs)}
              </div>
              <div style={{ fontSize: '10px', color: '#666' }}>Duration</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>
                {formatBytes(steps[activeStep].memoryUsedBytes)}
              </div>
              <div style={{ fontSize: '10px', color: '#666' }}>Memory</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>
                {formatDuration(steps[activeStep].cpuTimeMs)}
              </div>
              <div style={{ fontSize: '10px', color: '#666' }}>CPU Time</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>
                {steps[activeStep].retryCount}/{steps[activeStep].maxRetries}
              </div>
              <div style={{ fontSize: '10px', color: '#666' }}>Retries</div>
            </div>
          </div>

          {/* Timing Information */}
          <div className="grid grid-2" style={{ marginBottom: '16px' }}>
            <div>
              <strong style={{ fontSize: '11px' }}>Started:</strong> {formatTimestamp(steps[activeStep].startedAt)}
            </div>
            <div>
              <strong style={{ fontSize: '11px' }}>Completed:</strong> {formatTimestamp(steps[activeStep].completedAt)}
            </div>
          </div>

          {/* Dependencies */}
          {steps[activeStep].dependencies && steps[activeStep].dependencies.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ fontSize: '12px', marginBottom: '8px', display: 'block' }}>Dependencies:</strong>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {steps[activeStep].dependencies.map((dep, depIndex) => (
                  <Badge key={depIndex} variant="info" style={{ fontSize: '9px' }}>
                    {dep}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Expanded Content */}
          {expandedSteps.has(steps[activeStep].id) && (
            <div style={{ 
              marginTop: '16px', 
              padding: '16px', 
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              border: '1px solid #e2e8f0'
            }}>
              {/* Input Payload */}
              {steps[activeStep].inputPayload && (
                <div style={{ marginBottom: '16px' }}>
                  <details open>
                    <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>
                      📥 Input Payload
                    </summary>
                    <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                      {JSON.stringify(steps[activeStep].inputPayload, null, 2)}
                    </div>
                  </details>
                </div>
              )}

              {/* Output Result */}
              {steps[activeStep].outputResult && (
                <div style={{ marginBottom: '16px' }}>
                  <details open>
                    <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>
                      📤 Output Result
                    </summary>
                    <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                      {JSON.stringify(steps[activeStep].outputResult, null, 2)}
                    </div>
                  </details>
                </div>
              )}

              {/* Error Information */}
              {steps[activeStep].errorMessage && (
                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ fontSize: '12px', marginBottom: '8px', color: '#dc2626' }}>
                    ❌ Error Details
                  </h5>
                  <div style={{ 
                    backgroundColor: '#fef2f2', 
                    border: '1px solid #fecaca', 
                    borderRadius: '6px', 
                    padding: '12px',
                    fontSize: '11px',
                    color: '#991b1b'
                  }}>
                    {steps[activeStep].errorMessage}
                  </div>
                  {steps[activeStep].stackTrace && (
                    <details style={{ marginTop: '8px' }}>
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
                        {steps[activeStep].stackTrace}
                      </pre>
                    </details>
                  )}
                </div>
              )}

              {/* Step Configuration */}
              {steps[activeStep].stepConfig && (
                <div>
                  <details>
                    <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>
                      ⚙️ Step Configuration
                    </summary>
                    <div className="json-viewer" style={{ marginTop: '8px', fontSize: '10px' }}>
                      {JSON.stringify(steps[activeStep].stepConfig, null, 2)}
                    </div>
                  </details>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      <Card title="Step Navigation" className="card-compact">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button 
            variant="secondary" 
            size="small"
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            style={{ fontSize: '11px' }}
          >
            ← Previous
          </Button>
          
          <div style={{ fontSize: '12px', color: '#666' }}>
            Step {activeStep + 1} of {steps.length}
          </div>
          
          <Button 
            variant="secondary" 
            size="small"
            onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
            disabled={activeStep === steps.length - 1}
            style={{ fontSize: '11px' }}
          >
            Next →
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default StepperUI
