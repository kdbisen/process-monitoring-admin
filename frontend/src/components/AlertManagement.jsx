import React, { useState, useEffect } from 'react'
import { Card, Button, Badge, Loading, Alert, Modal } from '../ui/BaseComponents'
import { useAlerts, useAlertRules, useNotificationChannels, useWebSocket } from '../hooks/useAlerts'

const AlertManagement = () => {
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [filters, setFilters] = useState({
    status: '',
    severity: '',
    type: '',
    acknowledged: ''
  })

  const { alerts, loading, error, fetchAlerts, acknowledgeAlert, resolveAlert } = useAlerts(filters)
  const { alertRules, fetchAlertRules } = useAlertRules()
  const { notificationChannels, fetchNotificationChannels } = useNotificationChannels()

  // WebSocket connection for real-time alerts
  const { isConnected, lastMessage } = useWebSocket('ws://localhost:3003')

  useEffect(() => {
    fetchAlerts()
    fetchAlertRules()
    fetchNotificationChannels()
  }, [filters])

  useEffect(() => {
    if (lastMessage) {
      // Handle real-time alert updates
      if (lastMessage.type === 'NEW_ALERT') {
        fetchAlerts() // Refresh alerts list
      }
    }
  }, [lastMessage])

  const handleAcknowledge = async (alertId) => {
    try {
      await acknowledgeAlert(alertId, { acknowledgedBy: 'admin' })
      fetchAlerts()
    } catch (err) {
      console.error('Failed to acknowledge alert:', err)
    }
  }

  const handleResolve = async (alertId) => {
    try {
      await resolveAlert(alertId, { resolvedBy: 'admin', resolution: 'Resolved via admin panel' })
      fetchAlerts()
      setShowModal(false)
    } catch (err) {
      console.error('Failed to resolve alert:', err)
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL': return 'danger'
      case 'HIGH': return 'danger'
      case 'MEDIUM': return 'warning'
      case 'LOW': return 'info'
      default: return 'secondary'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'danger'
      case 'ACKNOWLEDGED': return 'warning'
      case 'RESOLVED': return 'success'
      default: return 'secondary'
    }
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  if (loading) {
    return <Loading message="Loading alerts..." />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  return (
    <div>
      {/* Connection Status */}
      <div style={{ marginBottom: '12px' }}>
        <Badge variant={isConnected ? 'success' : 'danger'}>
          {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
        </Badge>
        <span style={{ marginLeft: '8px', fontSize: '12px', color: '#666' }}>
          Real-time alerts {isConnected ? 'enabled' : 'disabled'}
        </span>
      </div>

      {/* Filters */}
      <Card title="Alert Filters" className="card-compact">
        <div className="grid grid-4">
          <div>
            <label style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Status</label>
            <select 
              value={filters.status} 
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="form-control"
              style={{ fontSize: '12px' }}
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="ACKNOWLEDGED">Acknowledged</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Severity</label>
            <select 
              value={filters.severity} 
              onChange={(e) => setFilters({...filters, severity: e.target.value})}
              className="form-control"
              style={{ fontSize: '12px' }}
            >
              <option value="">All Severity</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Type</label>
            <select 
              value={filters.type} 
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="form-control"
              style={{ fontSize: '12px' }}
            >
              <option value="">All Types</option>
              <option value="PROCESS_FAILURE">Process Failure</option>
              <option value="PERFORMANCE_DEGRADATION">Performance</option>
              <option value="SYSTEM_ERROR">System Error</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Acknowledged</label>
            <select 
              value={filters.acknowledged} 
              onChange={(e) => setFilters({...filters, acknowledged: e.target.value})}
              className="form-control"
              style={{ fontSize: '12px' }}
            >
              <option value="">All</option>
              <option value="true">Acknowledged</option>
              <option value="false">Not Acknowledged</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Alerts List */}
      <Card title={`Active Alerts (${alerts.length})`} className="card-compact">
        {alerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            No alerts found matching the current filters
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {alerts.map((alert) => (
              <div key={alert.id} className="card" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '14px', margin: 0 }}>{alert.title}</h4>
                      <Badge variant={getSeverityColor(alert.severity)} style={{ fontSize: '9px' }}>
                        {alert.severity}
                      </Badge>
                      <Badge variant={getStatusColor(alert.status)} style={{ fontSize: '9px' }}>
                        {alert.status}
                      </Badge>
                    </div>
                    <p style={{ fontSize: '12px', color: '#666', margin: '0 0 4px 0' }}>
                      {alert.message}
                    </p>
                    <div style={{ fontSize: '11px', color: '#999' }}>
                      {formatTimestamp(alert.timestamp)}
                      {alert.processId && ` • Process: ${alert.processId}`}
                      {alert.correlationId && ` • Correlation: ${alert.correlationId}`}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {!alert.acknowledged && (
                      <Button 
                        variant="warning" 
                        size="small"
                        onClick={() => handleAcknowledge(alert.id)}
                        style={{ fontSize: '10px' }}
                      >
                        Acknowledge
                      </Button>
                    )}
                    {alert.status === 'ACTIVE' && (
                      <Button 
                        variant="success" 
                        size="small"
                        onClick={() => {
                          setSelectedAlert(alert)
                          setShowModal(true)
                        }}
                        style={{ fontSize: '10px' }}
                      >
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>

                {/* Alert Metadata */}
                {alert.metadata && (
                  <details style={{ marginTop: '8px' }}>
                    <summary style={{ fontSize: '11px', cursor: 'pointer' }}>Metadata</summary>
                    <div className="json-viewer" style={{ marginTop: '4px', fontSize: '10px' }}>
                      {JSON.stringify(alert.metadata, null, 2)}
                    </div>
                  </details>
                )}

                {/* Notification Channels */}
                {alert.notificationChannels && alert.notificationChannels.length > 0 && (
                  <div style={{ marginTop: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold' }}>Notifications:</span>
                    <div style={{ marginTop: '2px' }}>
                      {alert.notificationChannels.map((channel) => (
                        <Badge key={channel} variant="info" style={{ marginRight: '4px', fontSize: '9px' }}>
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Alert Rules Summary */}
      <Card title="Alert Rules" className="card-compact">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {alertRules.map((rule) => (
            <div key={rule.id} className="card" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ fontSize: '14px', marginBottom: '2px' }}>{rule.name}</h4>
                  <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>{rule.description}</p>
                </div>
                <Badge variant={rule.enabled ? 'success' : 'secondary'} style={{ fontSize: '9px' }}>
                  {rule.enabled ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <div style={{ marginTop: '8px', fontSize: '11px' }}>
                <strong>Cooldown:</strong> {rule.cooldown / 1000}s
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Notification Channels Summary */}
      <Card title="Notification Channels" className="card-compact">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {notificationChannels.map((channel) => (
            <div key={channel.id} className="card" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ fontSize: '14px', marginBottom: '2px' }}>{channel.name}</h4>
                  <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>Type: {channel.type}</p>
                </div>
                <Badge variant={channel.enabled ? 'success' : 'secondary'} style={{ fontSize: '9px' }}>
                  {channel.enabled ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              {channel.lastUsed && (
                <div style={{ marginTop: '8px', fontSize: '11px' }}>
                  <strong>Last Used:</strong> {formatTimestamp(channel.lastUsed)}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Resolve Alert Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Resolve Alert"
      >
        {selectedAlert && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h4>{selectedAlert.title}</h4>
              <p style={{ fontSize: '14px', color: '#666' }}>{selectedAlert.message}</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                Resolution Notes
              </label>
              <textarea 
                className="form-control"
                rows="3"
                placeholder="Describe how this alert was resolved..."
                style={{ fontSize: '12px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="success" onClick={() => handleResolve(selectedAlert.id)}>
                Resolve Alert
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default AlertManagement
