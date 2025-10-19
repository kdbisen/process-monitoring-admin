const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const moment = require('moment');
const WebSocket = require('ws');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// WebSocket server for real-time alerts
const wss = new WebSocket.Server({ port: 3003 });
const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('Client connected to WebSocket');
  
  ws.on('close', () => {
    clients.delete(ws);
    console.log('Client disconnected from WebSocket');
  });
});

// Broadcast function for real-time alerts
const broadcastAlert = (alert) => {
  const message = JSON.stringify(alert);
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
};

// Sample data with enhanced step information
const sampleProcesses = [
  {
    id: 'PROC-001',
    correlationId: 'CORR-abc123',
    requestType: 'ONBOARDING',
    status: 'COMPLETED',
    tenantId: 'tenant-001',
    userId: 'user-123',
    clientId: 'client-456',
    businessUnit: 'Retail Banking',
    priority: 'HIGH',
    totalExecutionTimeMs: 15000,
    totalStepsExecuted: 5,
    successfulSteps: 5,
    failedSteps: 0,
    createdAt: moment().subtract(2, 'hours').toISOString(),
    updatedAt: moment().subtract(2, 'hours').toISOString(),
    completedAt: moment().subtract(2, 'hours').toISOString(),
    errorMessage: null,
    processConfig: {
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
    correlationId: 'CORR-def456',
    requestType: 'DOCUMENT_VERIFICATION',
    status: 'FAILED',
    tenantId: 'tenant-001',
    userId: 'user-124',
    clientId: 'client-457',
    businessUnit: 'Corporate Banking',
    priority: 'MEDIUM',
    totalExecutionTimeMs: 8500,
    totalStepsExecuted: 3,
    successfulSteps: 2,
    failedSteps: 1,
    createdAt: moment().subtract(1, 'hour').toISOString(),
    updatedAt: moment().subtract(30, 'minutes').toISOString(),
    completedAt: moment().subtract(30, 'minutes').toISOString(),
    errorMessage: 'Document validation failed: Invalid signature',
    processConfig: {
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
    correlationId: 'CORR-ghi789',
    requestType: 'KYC_VERIFICATION',
    status: 'IN_PROGRESS',
    tenantId: 'tenant-002',
    userId: 'user-125',
    clientId: 'client-458',
    businessUnit: 'Investment Banking',
    priority: 'HIGH',
    totalExecutionTimeMs: 0,
    totalStepsExecuted: 2,
    successfulSteps: 2,
    failedSteps: 0,
    createdAt: moment().subtract(15, 'minutes').toISOString(),
    updatedAt: moment().subtract(5, 'minutes').toISOString(),
    completedAt: null,
    errorMessage: null,
    processConfig: {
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
];

const sampleSteps = [
  {
    id: 'STEP-001',
    processId: 'PROC-001',
    correlationId: 'CORR-abc123',
    stepId: 'XML_TO_JSON_TRANSFORMATION',
    stepName: 'XML to JSON Transformation',
    stepOrder: 1,
    status: 'COMPLETED',
    startedAt: moment().subtract(2, 'hours').toISOString(),
    completedAt: moment().subtract(2, 'hours').add(3, 'seconds').toISOString(),
    durationMs: 3000,
    errorMessage: null,
    executorClass: 'XmlToJsonTransformationStep',
    executionMode: 'SYNC',
    retryCount: 0,
    maxRetries: 3,
    memoryUsedBytes: 1048576,
    cpuTimeMs: 2500,
    dependencies: [],
    inputPayload: {
      xmlData: "<client><name>John Doe</name><email>john.doe@example.com</email></client>",
      transformationRules: {
        preserveAttributes: true,
        includeMetadata: true
      }
    },
    outputResult: {
      jsonData: {
        client: {
          name: "John Doe",
          email: "john.doe@example.com"
        }
      },
      transformationMetadata: {
        processingTime: "3.0s",
        recordsProcessed: 1
      }
    },
    stepConfig: {
      inputFormat: 'XML',
      outputFormat: 'JSON',
      validation: true
    }
  },
  {
    id: 'STEP-002',
    processId: 'PROC-001',
    correlationId: 'CORR-abc123',
    stepId: 'FENERGO_ENTITY_CREATION',
    stepName: 'Fenergo Entity Creation',
    stepOrder: 2,
    status: 'COMPLETED',
    startedAt: moment().subtract(2, 'hours').add(3, 'seconds').toISOString(),
    completedAt: moment().subtract(2, 'hours').add(8, 'seconds').toISOString(),
    durationMs: 5000,
    errorMessage: null,
    executorClass: 'FenergoEntityCreationStep',
    executionMode: 'ASYNC',
    retryCount: 0,
    maxRetries: 3,
    memoryUsedBytes: 2097152,
    cpuTimeMs: 4200,
    dependencies: ['XML_TO_JSON_TRANSFORMATION'],
    inputPayload: {
      clientData: {
        name: "John Doe",
        email: "john.doe@example.com"
      },
      entityType: "INDIVIDUAL",
      businessUnit: "Retail Banking"
    },
    outputResult: {
      entityId: "FEN-ENT-12345",
      entityStatus: "ACTIVE",
      createdDate: moment().subtract(2, 'hours').add(8, 'seconds').toISOString(),
      fenergoResponse: {
        success: true,
        entityReference: "REF-789456"
      }
    },
    stepConfig: {
      apiEndpoint: 'https://fenergo-api.com/entities',
      timeout: 10000
    }
  },
  {
    id: 'STEP-003',
    processId: 'PROC-002',
    correlationId: 'CORR-def456',
    stepId: 'DOCUMENT_VALIDATION',
    stepName: 'Document Validation',
    stepOrder: 1,
    status: 'COMPLETED',
    startedAt: moment().subtract(1, 'hour').toISOString(),
    completedAt: moment().subtract(1, 'hour').add(2, 'seconds').toISOString(),
    durationMs: 2000,
    errorMessage: null,
    executorClass: 'DocumentValidationStep',
    executionMode: 'SYNC',
    retryCount: 0,
    maxRetries: 3,
    memoryUsedBytes: 524288,
    cpuTimeMs: 1800,
    dependencies: [],
    inputPayload: {
      documentId: "DOC-12345",
      documentType: "PASSPORT",
      documentData: "base64EncodedDocumentData...",
      validationRules: ["format", "content", "metadata"]
    },
    outputResult: {
      validationStatus: "PASSED",
      validationResults: {
        format: "VALID",
        content: "VALID",
        metadata: "VALID"
      },
      documentHash: "sha256:abc123def456..."
    },
    stepConfig: {
      validationRules: ['signature', 'format', 'content']
    }
  },
  {
    id: 'STEP-004',
    processId: 'PROC-002',
    correlationId: 'CORR-def456',
    stepId: 'SIGNATURE_VERIFICATION',
    stepName: 'Signature Verification',
    stepOrder: 2,
    status: 'FAILED',
    startedAt: moment().subtract(1, 'hour').add(2, 'seconds').toISOString(),
    completedAt: moment().subtract(30, 'minutes').toISOString(),
    durationMs: 6000,
    errorMessage: 'Invalid signature detected in document',
    exceptionClass: 'SignatureVerificationException',
    stackTrace: 'SignatureVerificationException: Invalid signature detected\n    at SignatureVerificationStep.execute(SignatureVerificationStep.java:45)\n    at StepExecutor.run(StepExecutor.java:78)',
    executorClass: 'SignatureVerificationStep',
    executionMode: 'SYNC',
    retryCount: 2,
    maxRetries: 3,
    memoryUsedBytes: 1048576,
    cpuTimeMs: 5500,
    dependencies: ['DOCUMENT_VALIDATION'],
    inputPayload: {
      documentId: "DOC-12345",
      signature: "invalid_signature_data",
      publicKey: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...",
      algorithm: "RSA-256"
    },
    outputResult: {
      verificationStatus: "FAILED",
      errorCode: "SIG_VERIFICATION_FAILED",
      errorMessage: "Invalid signature detected"
    },
    stepConfig: {
      signatureAlgorithm: 'RSA-256',
      publicKeyPath: '/keys/public.pem'
    }
  },
  {
    id: 'STEP-005',
    processId: 'PROC-003',
    correlationId: 'CORR-ghi789',
    stepId: 'RISK_ASSESSMENT',
    stepName: 'Risk Assessment',
    stepOrder: 1,
    status: 'COMPLETED',
    startedAt: moment().subtract(15, 'minutes').toISOString(),
    completedAt: moment().subtract(10, 'minutes').toISOString(),
    durationMs: 300000,
    errorMessage: null,
    executorClass: 'RiskAssessmentStep',
    executionMode: 'ASYNC',
    retryCount: 0,
    maxRetries: 3,
    memoryUsedBytes: 3145728,
    cpuTimeMs: 280000,
    dependencies: [],
    inputPayload: {
      clientId: "CLIENT-789",
      assessmentType: "ENHANCED_KYC",
      riskFactors: ["PEP", "SANCTIONS", "GEOGRAPHIC"],
      clientData: {
        name: "Jane Smith",
        nationality: "US",
        occupation: "Software Engineer"
      }
    },
    outputResult: {
      riskScore: 75,
      riskLevel: "MEDIUM",
      riskFactors: {
        PEP: false,
        SANCTIONS: false,
        GEOGRAPHIC: true
      },
      recommendations: ["Enhanced monitoring", "Regular review"]
    },
    stepConfig: {
      riskModel: "ENHANCED_V2",
      threshold: 80
    }
  },
  {
    id: 'STEP-006',
    processId: 'PROC-003',
    correlationId: 'CORR-ghi789',
    stepId: 'COMPLIANCE_CHECK',
    stepName: 'Compliance Check',
    stepOrder: 2,
    status: 'IN_PROGRESS',
    startedAt: moment().subtract(5, 'minutes').toISOString(),
    completedAt: null,
    durationMs: 0,
    errorMessage: null,
    executorClass: 'ComplianceCheckStep',
    executionMode: 'ASYNC',
    retryCount: 0,
    maxRetries: 3,
    memoryUsedBytes: 0,
    cpuTimeMs: 0,
    dependencies: ['RISK_ASSESSMENT'],
    inputPayload: {
      clientId: "CLIENT-789",
      riskScore: 75,
      riskLevel: "MEDIUM",
      complianceChecks: ["AML", "CTF", "REGULATORY"]
    },
    outputResult: null,
    stepConfig: {
      complianceRules: ["AML_V2", "CTF_V1"],
      jurisdiction: "US"
    }
  }
];

const sampleErrors = [
  {
    id: 'ERR-001',
    correlationId: 'CORR-def456',
    processId: 'PROC-002',
    stepId: 'STEP-004',
    errorType: 'SignatureVerificationException',
    errorMessage: 'Invalid signature detected in document',
    stackTrace: 'SignatureVerificationException: Invalid signature detected\n    at SignatureVerificationStep.execute(SignatureVerificationStep.java:45)\n    at StepExecutor.run(StepExecutor.java:78)',
    timestamp: moment().subtract(30, 'minutes').toISOString(),
    severity: 'HIGH',
    resolved: false,
    payload: {
      documentId: 'DOC-12345',
      signature: 'invalid_signature_data',
      algorithm: 'RSA-256'
    },
    response: {
      status: 'FAILED',
      errorCode: 'SIG_VERIFICATION_FAILED',
      message: 'Signature verification failed'
    }
  }
];

// Alert system data
const sampleAlerts = [
  {
    id: 'ALERT-001',
    type: 'PROCESS_FAILURE',
    severity: 'HIGH',
    title: 'Process PROC-002 Failed',
    message: 'Document verification process failed due to signature validation error',
    processId: 'PROC-002',
    correlationId: 'CORR-def456',
    timestamp: moment().subtract(30, 'minutes').toISOString(),
    status: 'ACTIVE',
    acknowledged: false,
    acknowledgedBy: null,
    acknowledgedAt: null,
    escalationLevel: 1,
    escalationPolicy: 'IMMEDIATE',
    notificationChannels: ['EMAIL', 'SLACK', 'WEBHOOK'],
    metadata: {
      errorType: 'SignatureVerificationException',
      businessUnit: 'Corporate Banking',
      retryCount: 2,
      maxRetries: 3
    }
  },
  {
    id: 'ALERT-002',
    type: 'PERFORMANCE_DEGRADATION',
    severity: 'MEDIUM',
    title: 'High Execution Time Detected',
    message: 'Process PROC-003 is taking longer than expected (5+ minutes)',
    processId: 'PROC-003',
    correlationId: 'CORR-ghi789',
    timestamp: moment().subtract(10, 'minutes').toISOString(),
    status: 'ACTIVE',
    acknowledged: false,
    acknowledgedBy: null,
    acknowledgedAt: null,
    escalationLevel: 1,
    escalationPolicy: 'GRADUAL',
    notificationChannels: ['EMAIL'],
    metadata: {
      expectedDuration: 300000,
      actualDuration: 300000,
      threshold: 300000
    }
  },
  {
    id: 'ALERT-003',
    type: 'SYSTEM_ERROR',
    severity: 'CRITICAL',
    title: 'Database Connection Failed',
    message: 'Unable to connect to primary database, switching to backup',
    processId: null,
    correlationId: null,
    timestamp: moment().subtract(5, 'minutes').toISOString(),
    status: 'ACTIVE',
    acknowledged: false,
    acknowledgedBy: null,
    acknowledgedAt: null,
    escalationLevel: 1,
    escalationPolicy: 'IMMEDIATE',
    notificationChannels: ['EMAIL', 'SLACK', 'WEBHOOK', 'SMS'],
    metadata: {
      component: 'Database',
      errorCode: 'DB_CONNECTION_FAILED',
      retryAttempts: 3
    }
  }
];

// Alert rules configuration
const alertRules = [
  {
    id: 'RULE-001',
    name: 'Process Failure Alert',
    description: 'Alert when any process fails',
    enabled: true,
    conditions: {
      processStatus: 'FAILED',
      severity: ['HIGH', 'CRITICAL']
    },
    actions: {
      notificationChannels: ['EMAIL', 'SLACK'],
      escalationPolicy: 'IMMEDIATE',
      autoRetry: false
    },
    cooldown: 300000, // 5 minutes
    createdAt: moment().subtract(7, 'days').toISOString()
  },
  {
    id: 'RULE-002',
    name: 'Performance Degradation',
    description: 'Alert when process execution time exceeds threshold',
    enabled: true,
    conditions: {
      executionTimeMs: { operator: '>', value: 300000 }, // 5 minutes
      processStatus: 'IN_PROGRESS'
    },
    actions: {
      notificationChannels: ['EMAIL'],
      escalationPolicy: 'GRADUAL',
      autoRetry: false
    },
    cooldown: 600000, // 10 minutes
    createdAt: moment().subtract(5, 'days').toISOString()
  },
  {
    id: 'RULE-003',
    name: 'System Resource Alert',
    description: 'Alert when system resources are low',
    enabled: true,
    conditions: {
      cpuUsage: { operator: '>', value: 80 },
      memoryUsage: { operator: '>', value: 85 }
    },
    actions: {
      notificationChannels: ['EMAIL', 'SLACK'],
      escalationPolicy: 'IMMEDIATE',
      autoRetry: false
    },
    cooldown: 180000, // 3 minutes
    createdAt: moment().subtract(3, 'days').toISOString()
  }
];

// Notification channels configuration
const notificationChannels = [
  {
    id: 'EMAIL',
    name: 'Email Notifications',
    type: 'EMAIL',
    enabled: true,
    config: {
      smtpHost: 'smtp.company.com',
      smtpPort: 587,
      fromAddress: 'alerts@company.com',
      toAddresses: ['admin@company.com', 'ops@company.com']
    },
    lastUsed: moment().subtract(1, 'hour').toISOString()
  },
  {
    id: 'SLACK',
    name: 'Slack Channel',
    type: 'SLACK',
    enabled: true,
    config: {
      webhookUrl: 'https://hooks.slack.com/services/xxx/yyy/zzz',
      channel: '#alerts',
      username: 'ProcessMonitor'
    },
    lastUsed: moment().subtract(30, 'minutes').toISOString()
  },
  {
    id: 'WEBHOOK',
    name: 'Webhook Integration',
    type: 'WEBHOOK',
    enabled: true,
    config: {
      url: 'https://monitoring.company.com/webhook',
      method: 'POST',
      headers: {
        'Authorization': 'Bearer token123',
        'Content-Type': 'application/json'
      }
    },
    lastUsed: moment().subtract(15, 'minutes').toISOString()
  },
  {
    id: 'SMS',
    name: 'SMS Notifications',
    type: 'SMS',
    enabled: false,
    config: {
      provider: 'twilio',
      phoneNumbers: ['+1234567890'],
      accountSid: 'ACxxx',
      authToken: 'xxx'
    },
    lastUsed: null
  }
];

// Routes

// Get all processes with filtering and pagination
app.get('/api/processes', (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    status, 
    requestType, 
    tenantId, 
    correlationId,
    search 
  } = req.query;

  let filteredProcesses = [...sampleProcesses];

  // Apply filters
  if (status) {
    filteredProcesses = filteredProcesses.filter(p => p.status === status);
  }
  if (requestType) {
    filteredProcesses = filteredProcesses.filter(p => p.requestType === requestType);
  }
  if (tenantId) {
    filteredProcesses = filteredProcesses.filter(p => p.tenantId === tenantId);
  }
  if (correlationId) {
    filteredProcesses = filteredProcesses.filter(p => p.correlationId === correlationId);
  }
  if (search) {
    const searchLower = search.toLowerCase();
    filteredProcesses = filteredProcesses.filter(p => 
      p.id.toLowerCase().includes(searchLower) ||
      p.correlationId.toLowerCase().includes(searchLower) ||
      p.requestType.toLowerCase().includes(searchLower) ||
      p.businessUnit.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedProcesses = filteredProcesses.slice(startIndex, endIndex);

  res.json({
    processes: paginatedProcesses,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredProcesses.length / limit),
      totalItems: filteredProcesses.length,
      itemsPerPage: parseInt(limit)
    }
  });
});

// Get process by ID
app.get('/api/processes/:id', (req, res) => {
  const process = sampleProcesses.find(p => p.id === req.params.id);
  if (!process) {
    return res.status(404).json({ error: 'Process not found' });
  }

  // Get steps for this process
  const steps = sampleSteps.filter(s => s.processId === process.id);
  
  res.json({
    ...process,
    steps
  });
});

// Get steps for a process
app.get('/api/processes/:id/steps', (req, res) => {
  const steps = sampleSteps.filter(s => s.processId === req.params.id);
  res.json(steps);
});

// Get all errors with filtering
app.get('/api/errors', (req, res) => {
  const { 
    correlationId, 
    processId, 
    severity, 
    resolved 
  } = req.query;

  let filteredErrors = [...sampleErrors];

  if (correlationId) {
    filteredErrors = filteredErrors.filter(e => e.correlationId === correlationId);
  }
  if (processId) {
    filteredErrors = filteredErrors.filter(e => e.processId === processId);
  }
  if (severity) {
    filteredErrors = filteredErrors.filter(e => e.severity === severity);
  }
  if (resolved !== undefined) {
    filteredErrors = filteredErrors.filter(e => e.resolved === (resolved === 'true'));
  }

  res.json(filteredErrors);
});

// Get errors by correlation ID
app.get('/api/errors/correlation/:correlationId', (req, res) => {
  const errors = sampleErrors.filter(e => e.correlationId === req.params.correlationId);
  res.json(errors);
});

// Retry failed process
app.post('/api/processes/:id/retry', (req, res) => {
  const process = sampleProcesses.find(p => p.id === req.params.id);
  if (!process) {
    return res.status(404).json({ error: 'Process not found' });
  }

  if (process.status !== 'FAILED') {
    return res.status(400).json({ error: 'Process is not in failed state' });
  }

  // Create new process with same correlation ID
  const newProcess = {
    id: `PROC-${uuidv4().substring(0, 8).toUpperCase()}`,
    correlationId: process.correlationId,
    requestType: process.requestType,
    status: 'PENDING',
    tenantId: process.tenantId,
    userId: process.userId,
    clientId: process.clientId,
    businessUnit: process.businessUnit,
    priority: process.priority,
    totalExecutionTimeMs: 0,
    totalStepsExecuted: 0,
    successfulSteps: 0,
    failedSteps: 0,
    createdAt: moment().toISOString(),
    updatedAt: moment().toISOString(),
    completedAt: null,
    errorMessage: null,
    processConfig: process.processConfig
  };

  sampleProcesses.push(newProcess);

  res.json({
    message: 'Process retry initiated',
    newProcessId: newProcess.id,
    correlationId: newProcess.correlationId
  });
});

// Create new process
app.post('/api/processes', (req, res) => {
  const {
    requestType,
    tenantId,
    userId,
    clientId,
    businessUnit,
    priority,
    payload
  } = req.body;

  const newProcess = {
    id: `PROC-${uuidv4().substring(0, 8).toUpperCase()}`,
    correlationId: `CORR-${uuidv4().substring(0, 8).toUpperCase()}`,
    requestType: requestType || 'CUSTOM',
    status: 'PENDING',
    tenantId: tenantId || 'default-tenant',
    userId: userId || 'admin-user',
    clientId: clientId || 'default-client',
    businessUnit: businessUnit || 'Default Unit',
    priority: priority || 'MEDIUM',
    totalExecutionTimeMs: 0,
    totalStepsExecuted: 0,
    successfulSteps: 0,
    failedSteps: 0,
    createdAt: moment().toISOString(),
    updatedAt: moment().toISOString(),
    completedAt: null,
    errorMessage: null,
    processConfig: {
      retryPolicy: 'exponential',
      maxRetries: 3,
      timeout: 30000,
      payload: payload
    }
  };

  sampleProcesses.push(newProcess);

  res.status(201).json({
    message: 'Process created successfully',
    process: newProcess
  });
});

// Get process statistics
app.get('/api/statistics', (req, res) => {
  const totalProcesses = sampleProcesses.length;
  const completedProcesses = sampleProcesses.filter(p => p.status === 'COMPLETED').length;
  const failedProcesses = sampleProcesses.filter(p => p.status === 'FAILED').length;
  const inProgressProcesses = sampleProcesses.filter(p => p.status === 'IN_PROGRESS').length;
  const retryingProcesses = sampleProcesses.filter(p => p.status === 'RETRYING').length;

  const totalErrors = sampleErrors.length;
  const unresolvedErrors = sampleErrors.filter(e => !e.resolved).length;

  const avgExecutionTime = sampleProcesses
    .filter(p => p.status === 'COMPLETED')
    .reduce((sum, p) => sum + p.totalExecutionTimeMs, 0) / completedProcesses || 0;

  res.json({
    processes: {
      total: totalProcesses,
      completed: completedProcesses,
      failed: failedProcesses,
      inProgress: inProgressProcesses,
      retrying: retryingProcesses
    },
    errors: {
      total: totalErrors,
      unresolved: unresolvedErrors
    },
    performance: {
      averageExecutionTimeMs: Math.round(avgExecutionTime),
      successRate: totalProcesses > 0 ? Math.round((completedProcesses / totalProcesses) * 100) : 0
    }
  });
});

// Alert Management APIs

// Get all alerts with filtering
app.get('/api/alerts', (req, res) => {
  const { 
    status, 
    severity, 
    type, 
    acknowledged,
    page = 1,
    limit = 10
  } = req.query;

  let filteredAlerts = [...sampleAlerts];

  if (status) {
    filteredAlerts = filteredAlerts.filter(a => a.status === status);
  }
  if (severity) {
    filteredAlerts = filteredAlerts.filter(a => a.severity === severity);
  }
  if (type) {
    filteredAlerts = filteredAlerts.filter(a => a.type === type);
  }
  if (acknowledged !== undefined) {
    filteredAlerts = filteredAlerts.filter(a => a.acknowledged === (acknowledged === 'true'));
  }

  // Sort by timestamp (newest first)
  filteredAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedAlerts = filteredAlerts.slice(startIndex, endIndex);

  res.json({
    alerts: paginatedAlerts,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredAlerts.length / limit),
      totalItems: filteredAlerts.length,
      itemsPerPage: parseInt(limit)
    }
  });
});

// Get alert by ID
app.get('/api/alerts/:id', (req, res) => {
  const alert = sampleAlerts.find(a => a.id === req.params.id);
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  res.json(alert);
});

// Acknowledge alert
app.post('/api/alerts/:id/acknowledge', (req, res) => {
  const { acknowledgedBy } = req.body;
  const alert = sampleAlerts.find(a => a.id === req.params.id);
  
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  alert.acknowledged = true;
  alert.acknowledgedBy = acknowledgedBy || 'admin';
  alert.acknowledgedAt = moment().toISOString();

  // Broadcast acknowledgment to WebSocket clients
  broadcastAlert({
    type: 'ALERT_ACKNOWLEDGED',
    alertId: alert.id,
    acknowledgedBy: alert.acknowledgedBy,
    timestamp: alert.acknowledgedAt
  });

  res.json({ message: 'Alert acknowledged successfully', alert });
});

// Resolve alert
app.post('/api/alerts/:id/resolve', (req, res) => {
  const { resolvedBy, resolution } = req.body;
  const alert = sampleAlerts.find(a => a.id === req.params.id);
  
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  alert.status = 'RESOLVED';
  alert.resolvedBy = resolvedBy || 'admin';
  alert.resolvedAt = moment().toISOString();
  alert.resolution = resolution;

  // Broadcast resolution to WebSocket clients
  broadcastAlert({
    type: 'ALERT_RESOLVED',
    alertId: alert.id,
    resolvedBy: alert.resolvedBy,
    timestamp: alert.resolvedAt
  });

  res.json({ message: 'Alert resolved successfully', alert });
});

// Get alert rules
app.get('/api/alert-rules', (req, res) => {
  res.json(alertRules);
});

// Create alert rule
app.post('/api/alert-rules', (req, res) => {
  const newRule = {
    id: `RULE-${uuidv4().substring(0, 8).toUpperCase()}`,
    ...req.body,
    createdAt: moment().toISOString(),
    enabled: true
  };
  
  alertRules.push(newRule);
  res.status(201).json({ message: 'Alert rule created successfully', rule: newRule });
});

// Update alert rule
app.put('/api/alert-rules/:id', (req, res) => {
  const ruleIndex = alertRules.findIndex(r => r.id === req.params.id);
  if (ruleIndex === -1) {
    return res.status(404).json({ error: 'Alert rule not found' });
  }

  alertRules[ruleIndex] = { ...alertRules[ruleIndex], ...req.body };
  res.json({ message: 'Alert rule updated successfully', rule: alertRules[ruleIndex] });
});

// Delete alert rule
app.delete('/api/alert-rules/:id', (req, res) => {
  const ruleIndex = alertRules.findIndex(r => r.id === req.params.id);
  if (ruleIndex === -1) {
    return res.status(404).json({ error: 'Alert rule not found' });
  }

  alertRules.splice(ruleIndex, 1);
  res.json({ message: 'Alert rule deleted successfully' });
});

// Get notification channels
app.get('/api/notification-channels', (req, res) => {
  res.json(notificationChannels);
});

// Update notification channel
app.put('/api/notification-channels/:id', (req, res) => {
  const channelIndex = notificationChannels.findIndex(c => c.id === req.params.id);
  if (channelIndex === -1) {
    return res.status(404).json({ error: 'Notification channel not found' });
  }

  notificationChannels[channelIndex] = { ...notificationChannels[channelIndex], ...req.body };
  res.json({ message: 'Notification channel updated successfully', channel: notificationChannels[channelIndex] });
});

// Test notification channel
app.post('/api/notification-channels/:id/test', (req, res) => {
  const channel = notificationChannels.find(c => c.id === req.params.id);
  if (!channel) {
    return res.status(404).json({ error: 'Notification channel not found' });
  }

  // Simulate sending test notification
  const testAlert = {
    id: 'TEST-ALERT',
    type: 'TEST',
    severity: 'INFO',
    title: 'Test Notification',
    message: 'This is a test notification to verify channel configuration',
    timestamp: moment().toISOString()
  };

  // Update last used timestamp
  channel.lastUsed = moment().toISOString();

  res.json({ 
    message: 'Test notification sent successfully', 
    testAlert,
    channel: channel.id
  });
});

// Get alert statistics
app.get('/api/alerts/statistics', (req, res) => {
  const totalAlerts = sampleAlerts.length;
  const activeAlerts = sampleAlerts.filter(a => a.status === 'ACTIVE').length;
  const acknowledgedAlerts = sampleAlerts.filter(a => a.acknowledged).length;
  const resolvedAlerts = sampleAlerts.filter(a => a.status === 'RESOLVED').length;

  const alertsBySeverity = sampleAlerts.reduce((acc, alert) => {
    acc[alert.severity] = (acc[alert.severity] || 0) + 1;
    return acc;
  }, {});

  const alertsByType = sampleAlerts.reduce((acc, alert) => {
    acc[alert.type] = (acc[alert.type] || 0) + 1;
    return acc;
  }, {});

  res.json({
    summary: {
      total: totalAlerts,
      active: activeAlerts,
      acknowledged: acknowledgedAlerts,
      resolved: resolvedAlerts
    },
    bySeverity: alertsBySeverity,
    byType: alertsByType,
    averageResolutionTime: '2.5 hours', // Mock data
    escalationRate: '15%' // Mock data
  });
});

// Simulate new alert generation (for testing)
app.post('/api/alerts/simulate', (req, res) => {
  const { type = 'PROCESS_FAILURE', severity = 'HIGH' } = req.body;
  
  const newAlert = {
    id: `ALERT-${uuidv4().substring(0, 8).toUpperCase()}`,
    type,
    severity,
    title: `Simulated ${type} Alert`,
    message: `This is a simulated alert for testing purposes`,
    processId: 'PROC-SIM',
    correlationId: `CORR-${uuidv4().substring(0, 8).toUpperCase()}`,
    timestamp: moment().toISOString(),
    status: 'ACTIVE',
    acknowledged: false,
    acknowledgedBy: null,
    acknowledgedAt: null,
    escalationLevel: 1,
    escalationPolicy: 'IMMEDIATE',
    notificationChannels: ['EMAIL', 'SLACK'],
    metadata: {
      simulated: true,
      testRun: true
    }
  };

  sampleAlerts.unshift(newAlert);

  // Broadcast new alert to WebSocket clients
  broadcastAlert({
    type: 'NEW_ALERT',
    alert: newAlert
  });

  res.status(201).json({ message: 'Simulated alert created successfully', alert: newAlert });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: moment().toISOString(),
    version: '1.0.0',
    websocketClients: clients.size
  });
});

app.listen(PORT, () => {
  console.log(`Process Monitoring Admin Backend running on port ${PORT}`);
  console.log(`WebSocket server running on port 3003`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Processes API: http://localhost:${PORT}/api/processes`);
  console.log(`Alerts API: http://localhost:${PORT}/api/alerts`);
});