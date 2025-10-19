import React from 'react'
import { Card, Badge } from '../ui/BaseComponents'

const ProcessConfigurations = () => {
  const processConfigs = [
    {
      id: 'PROC-001',
      type: 'ONBOARDING',
      businessUnit: 'Retail Banking',
      priority: 'HIGH',
      config: {
        retryPolicy: 'exponential',
        maxRetries: 3,
        timeout: 30000,
        inputData: {
          clientName: "John Doe",
          clientType: "INDIVIDUAL",
          email: "john.doe@example.com"
        }
      }
    },
    {
      id: 'PROC-002',
      type: 'DOCUMENT_VERIFICATION',
      businessUnit: 'Corporate Banking',
      priority: 'MEDIUM',
      config: {
        retryPolicy: 'linear',
        maxRetries: 2,
        timeout: 20000,
        inputData: {
          documentId: "DOC-12345",
          documentType: "PASSPORT",
          documentNumber: "A1234567"
        }
      }
    },
    {
      id: 'PROC-003',
      type: 'KYC_VERIFICATION',
      businessUnit: 'Investment Banking',
      priority: 'HIGH',
      config: {
        retryPolicy: 'exponential',
        maxRetries: 5,
        timeout: 60000,
        inputData: {
          clientId: "CLIENT-789",
          verificationType: "ENHANCED",
          riskLevel: "MEDIUM"
        }
      }
    }
  ]

  const stepConfigs = [
    {
      stepId: 'XML_TO_JSON_TRANSFORMATION',
      stepName: 'XML to JSON Transformation',
      executorClass: 'XmlToJsonTransformationStep',
      config: {
        inputFormat: "XML",
        outputFormat: "JSON",
        validation: true
      }
    },
    {
      stepId: 'FENERGO_ENTITY_CREATION',
      stepName: 'Fenergo Entity Creation',
      executorClass: 'FenergoEntityCreationStep',
      config: {
        apiEndpoint: "https://fenergo-api.com/entities",
        timeout: 10000
      }
    },
    {
      stepId: 'DOCUMENT_VALIDATION',
      stepName: 'Document Validation',
      executorClass: 'DocumentValidationStep',
      config: {
        validationRules: ["signature", "format", "content"]
      }
    },
    {
      stepId: 'SIGNATURE_VERIFICATION',
      stepName: 'Signature Verification',
      executorClass: 'SignatureVerificationStep',
      config: {
        signatureAlgorithm: "RSA-256",
        publicKeyPath: "/keys/public.pem"
      }
    },
    {
      stepId: 'RISK_ASSESSMENT',
      stepName: 'Risk Assessment',
      executorClass: 'RiskAssessmentStep',
      config: {
        riskModel: "ENHANCED_V2",
        threshold: 80
      }
    },
    {
      stepId: 'COMPLIANCE_CHECK',
      stepName: 'Compliance Check',
      executorClass: 'ComplianceCheckStep',
      config: {
        complianceRules: ["AML_V2", "CTF_V1"],
        jurisdiction: "US"
      }
    }
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH': return 'danger'
      case 'MEDIUM': return 'warning'
      case 'LOW': return 'secondary'
      default: return 'secondary'
    }
  }

  const getRetryPolicyColor = (policy) => {
    switch (policy) {
      case 'exponential': return 'info'
      case 'linear': return 'warning'
      case 'fixed': return 'secondary'
      default: return 'secondary'
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: '16px', fontSize: '18px' }}>Process Configurations</h1>
      
      {/* Process Configurations */}
      <Card title="Process Configurations" className="card-compact">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {processConfigs.map((process) => (
            <div key={process.id} className="card" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <h3 style={{ fontSize: '14px', marginBottom: '2px' }}>{process.id}</h3>
                  <p style={{ color: '#666', fontSize: '11px', margin: 0 }}>
                    {process.type} • {process.businessUnit}
                  </p>
                </div>
                <Badge variant={getPriorityColor(process.priority)}>
                  {process.priority}
                </Badge>
              </div>

              <div className="grid grid-3" style={{ marginBottom: '8px' }}>
                <div>
                  <strong style={{ fontSize: '11px' }}>Retry Policy:</strong>
                  <Badge variant={getRetryPolicyColor(process.config.retryPolicy)} style={{ marginLeft: '4px', fontSize: '9px' }}>
                    {process.config.retryPolicy}
                  </Badge>
                </div>
                <div>
                  <strong style={{ fontSize: '11px' }}>Max Retries:</strong> {process.config.maxRetries}
                </div>
                <div>
                  <strong style={{ fontSize: '11px' }}>Timeout:</strong> {process.config.timeout}ms
                </div>
              </div>

              <details style={{ marginTop: '8px' }}>
                <summary style={{ fontSize: '12px', cursor: 'pointer' }}>Input Data</summary>
                <div className="json-viewer" style={{ marginTop: '4px', fontSize: '10px' }}>
                  {JSON.stringify(process.config.inputData, null, 2)}
                </div>
              </details>
            </div>
          ))}
        </div>
      </Card>

      {/* Step Configurations */}
      <Card title="Step Configurations" className="card-compact">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {stepConfigs.map((step) => (
            <div key={step.stepId} className="card" style={{ marginBottom: '8px' }}>
              <div style={{ marginBottom: '8px' }}>
                <h3 style={{ fontSize: '14px', marginBottom: '2px' }}>{step.stepId}</h3>
                <p style={{ color: '#666', fontSize: '11px', margin: 0 }}>
                  {step.stepName}
                </p>
                <p style={{ color: '#999', fontSize: '10px', margin: '2px 0 0 0' }}>
                  {step.executorClass}
                </p>
              </div>

              <details>
                <summary style={{ fontSize: '12px', cursor: 'pointer' }}>Step Configuration</summary>
                <div className="json-viewer" style={{ marginTop: '4px', fontSize: '10px' }}>
                  {JSON.stringify(step.config, null, 2)}
                </div>
              </details>
            </div>
          ))}
        </div>
      </Card>

      {/* Configuration Summary */}
      <Card title="Configuration Summary" className="card-compact">
        <div className="grid grid-2">
          <div>
            <h4 style={{ fontSize: '12px', marginBottom: '8px' }}>Process Types</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {processConfigs.map((process) => (
                <div key={process.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                  <span>{process.type}</span>
                  <Badge variant={getPriorityColor(process.priority)} style={{ fontSize: '9px' }}>
                    {process.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 style={{ fontSize: '12px', marginBottom: '8px' }}>Retry Policies</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {Array.from(new Set(processConfigs.map(p => p.config.retryPolicy))).map((policy) => (
                <div key={policy} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                  <span>{policy}</span>
                  <Badge variant={getRetryPolicyColor(policy)} style={{ fontSize: '9px' }}>
                    {processConfigs.filter(p => p.config.retryPolicy === policy).length} processes
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '12px' }}>
          <h4 style={{ fontSize: '12px', marginBottom: '8px' }}>Business Units</h4>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {Array.from(new Set(processConfigs.map(p => p.businessUnit))).map((unit) => (
              <Badge key={unit} variant="info" style={{ fontSize: '10px' }}>
                {unit}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProcessConfigurations
