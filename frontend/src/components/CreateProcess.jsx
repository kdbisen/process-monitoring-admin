import React from 'react'
import { processAPI } from '../services/api.jsx'
import { useForm } from '../hooks/useApi.jsx'
import { Button, Card, Input, Select, Textarea, Alert, FormGroup } from '../ui/BaseComponents'

const CreateProcess = () => {
  const { values, errors, handleChange, handleBlur, resetForm, validateForm } = useForm({
    requestType: 'ONBOARDING',
    tenantId: 'default-tenant',
    userId: 'admin-user',
    clientId: 'default-client',
    businessUnit: 'Retail Banking',
    priority: 'MEDIUM',
    payload: ''
  })
  
  const [loading, setLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(null)
  const [error, setError] = React.useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const isValid = validateForm({
      requestType: { required: true },
      tenantId: { required: true },
      userId: { required: true },
      clientId: { required: true },
      businessUnit: { required: true },
      priority: { required: true }
    })

    if (!isValid) return
    
    try {
      setLoading(true)
      setError(null)
      
      // Parse payload if provided
      let parsedPayload = null
      if (values.payload.trim()) {
        try {
          parsedPayload = JSON.parse(values.payload)
        } catch (err) {
          setError('Invalid JSON in payload field')
          return
        }
      }
      
      const processData = {
        ...values,
        payload: parsedPayload
      }
      
      const response = await processAPI.createProcess(processData)
      
      setSuccess(`Process created successfully! Process ID: ${response.data.process.id}`)
      resetForm()
      
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to create process')
    } finally {
      setLoading(false)
    }
  }

  const samplePayloads = {
    ONBOARDING: {
      clientName: "John Doe",
      clientType: "INDIVIDUAL",
      email: "john.doe@example.com",
      phone: "+1234567890",
      address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001"
      },
      documents: [
        {
          type: "PASSPORT",
          number: "A1234567",
          expiryDate: "2025-12-31"
        }
      ]
    },
    DOCUMENT_VERIFICATION: {
      documentId: "DOC-12345",
      documentType: "PASSPORT",
      documentNumber: "A1234567",
      clientId: "CLIENT-789",
      verificationLevel: "HIGH"
    },
    KYC_VERIFICATION: {
      clientId: "CLIENT-789",
      verificationType: "ENHANCED",
      riskLevel: "MEDIUM",
      complianceChecks: ["AML", "SANCTIONS", "PEP"]
    },
    COMPLIANCE_CHECK: {
      clientId: "CLIENT-789",
      checkType: "REGULATORY",
      jurisdiction: "US",
      regulations: ["BSA", "AML", "OFAC"]
    },
    RISK_ASSESSMENT: {
      clientId: "CLIENT-789",
      assessmentType: "CREDIT_RISK",
      amount: 100000,
      currency: "USD",
      term: "12_MONTHS"
    }
  }

  const handleSamplePayload = (requestType) => {
    const payload = JSON.stringify(samplePayloads[requestType], null, 2)
    handleChange('payload')({ target: { value: payload } })
    handleChange('requestType')({ target: { value: requestType } })
  }

  const requestTypeOptions = [
    { value: 'ONBOARDING', label: 'Onboarding' },
    { value: 'DOCUMENT_VERIFICATION', label: 'Document Verification' },
    { value: 'KYC_VERIFICATION', label: 'KYC Verification' },
    { value: 'COMPLIANCE_CHECK', label: 'Compliance Check' },
    { value: 'RISK_ASSESSMENT', label: 'Risk Assessment' },
    { value: 'CUSTOM', label: 'Custom' }
  ]

  const priorityOptions = [
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' }
  ]

  const businessUnitOptions = [
    { value: 'Retail Banking', label: 'Retail Banking' },
    { value: 'Corporate Banking', label: 'Corporate Banking' },
    { value: 'Investment Banking', label: 'Investment Banking' },
    { value: 'Credit Risk', label: 'Credit Risk' },
    { value: 'Compliance', label: 'Compliance' },
    { value: 'Operations', label: 'Operations' }
  ]

  return (
    <div>
      <Card title="Create New Process" subtitle="Create a new process with custom configuration and sample payload" />

      {success && (
        <Alert variant="success">{success}</Alert>
      )}

      {error && (
        <Alert variant="danger">{error}</Alert>
      )}

      <Card>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <FormGroup label="Request Type" required error={errors.requestType}>
              <Select
                name="requestType"
                options={requestTypeOptions}
                value={values.requestType}
                onChange={handleChange('requestType')}
                onBlur={handleBlur('requestType')}
              />
            </FormGroup>

            <FormGroup label="Priority" required error={errors.priority}>
              <Select
                name="priority"
                options={priorityOptions}
                value={values.priority}
                onChange={handleChange('priority')}
                onBlur={handleBlur('priority')}
              />
            </FormGroup>
          </div>

          <div className="grid grid-2">
            <FormGroup label="Tenant ID" required error={errors.tenantId}>
              <Input
                name="tenantId"
                value={values.tenantId}
                onChange={handleChange('tenantId')}
                onBlur={handleBlur('tenantId')}
              />
            </FormGroup>

            <FormGroup label="User ID" required error={errors.userId}>
              <Input
                name="userId"
                value={values.userId}
                onChange={handleChange('userId')}
                onBlur={handleBlur('userId')}
              />
            </FormGroup>
          </div>

          <div className="grid grid-2">
            <FormGroup label="Client ID" required error={errors.clientId}>
              <Input
                name="clientId"
                value={values.clientId}
                onChange={handleChange('clientId')}
                onBlur={handleBlur('clientId')}
              />
            </FormGroup>

            <FormGroup label="Business Unit" required error={errors.businessUnit}>
              <Select
                name="businessUnit"
                options={businessUnitOptions}
                value={values.businessUnit}
                onChange={handleChange('businessUnit')}
                onBlur={handleBlur('businessUnit')}
              />
            </FormGroup>
          </div>

          <FormGroup label="Sample Payloads">
            <div style={{ marginBottom: '10px' }}>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSamplePayload('ONBOARDING')}
                style={{ marginRight: '10px', marginBottom: '5px' }}
              >
                Onboarding Sample
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSamplePayload('DOCUMENT_VERIFICATION')}
                style={{ marginRight: '10px', marginBottom: '5px' }}
              >
                Document Verification Sample
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSamplePayload('KYC_VERIFICATION')}
                style={{ marginRight: '10px', marginBottom: '5px' }}
              >
                KYC Verification Sample
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSamplePayload('COMPLIANCE_CHECK')}
                style={{ marginRight: '10px', marginBottom: '5px' }}
              >
                Compliance Check Sample
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleSamplePayload('RISK_ASSESSMENT')}
                style={{ marginBottom: '5px' }}
              >
                Risk Assessment Sample
              </Button>
            </div>
          </FormGroup>

          <FormGroup label="Process Payload (JSON)" error={errors.payload}>
            <Textarea
              name="payload"
              value={values.payload}
              onChange={handleChange('payload')}
              onBlur={handleBlur('payload')}
              rows="10"
              placeholder="Enter JSON payload for the process..."
              style={{ fontFamily: 'Courier New, monospace' }}
            />
            <small style={{ color: '#666' }}>
              Leave empty for default payload or use sample payloads above
            </small>
          </FormGroup>

          <div style={{ textAlign: 'right', marginTop: '20px' }}>
            <Button
              type="submit"
              variant="success"
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Process'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Process Configuration Info */}
      <Card title="Process Configuration">
        <p>New processes will be created with the following default configuration:</p>
        <div className="json-viewer">
{`{
  "retryPolicy": "exponential",
  "maxRetries": 3,
  "timeout": 30000,
  "payload": "Your custom payload will be included here"
}`}
        </div>
      </Card>
    </div>
  )
}

export default CreateProcess