const API_BASE_URL = 'http://localhost:3002/api';

class ProcessAPI {
  async getProcesses(filters = {}, pagination = {}) {
    const params = new URLSearchParams();
    
    // Add filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    // Add pagination
    Object.entries(pagination).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const response = await fetch(`${API_BASE_URL}/processes?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch processes: ${response.statusText}`);
    }
    return response.json();
  }

  async getProcess(id) {
    const response = await fetch(`${API_BASE_URL}/processes/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch process: ${response.statusText}`);
    }
    return response.json();
  }

  async getProcessSteps(id) {
    const response = await fetch(`${API_BASE_URL}/processes/${id}/steps`);
    if (!response.ok) {
      throw new Error(`Failed to fetch process steps: ${response.statusText}`);
    }
    return response.json();
  }

  async retryProcess(id) {
    const response = await fetch(`${API_BASE_URL}/processes/${id}/retry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to retry process: ${response.statusText}`);
    }
    return response.json();
  }

  async createProcess(processData) {
    const response = await fetch(`${API_BASE_URL}/processes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(processData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create process: ${response.statusText}`);
    }
    return response.json();
  }
}

class ErrorAPI {
  async getErrors(filters = {}) {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const response = await fetch(`${API_BASE_URL}/errors?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch errors: ${response.statusText}`);
    }
    return response.json();
  }

  async getErrorsByCorrelationId(correlationId) {
    const response = await fetch(`${API_BASE_URL}/errors/correlation/${correlationId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch errors: ${response.statusText}`);
    }
    return response.json();
  }
}

class StatisticsAPI {
  async getStatistics() {
    const response = await fetch(`${API_BASE_URL}/statistics`);
    if (!response.ok) {
      throw new Error(`Failed to fetch statistics: ${response.statusText}`);
    }
    return response.json();
  }
}

class AlertAPI {
  async getAlerts(filters = {}, pagination = {}) {
    const params = new URLSearchParams();
    
    // Add filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    // Add pagination
    Object.entries(pagination).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const response = await fetch(`${API_BASE_URL}/alerts?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch alerts: ${response.statusText}`);
    }
    return response.json();
  }

  async getAlert(id) {
    const response = await fetch(`${API_BASE_URL}/alerts/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch alert: ${response.statusText}`);
    }
    return response.json();
  }

  async acknowledgeAlert(id, data) {
    const response = await fetch(`${API_BASE_URL}/alerts/${id}/acknowledge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Failed to acknowledge alert: ${response.statusText}`);
    }
    return response.json();
  }

  async resolveAlert(id, data) {
    const response = await fetch(`${API_BASE_URL}/alerts/${id}/resolve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Failed to resolve alert: ${response.statusText}`);
    }
    return response.json();
  }

  async getAlertRules() {
    const response = await fetch(`${API_BASE_URL}/alert-rules`);
    if (!response.ok) {
      throw new Error(`Failed to fetch alert rules: ${response.statusText}`);
    }
    return response.json();
  }

  async createAlertRule(ruleData) {
    const response = await fetch(`${API_BASE_URL}/alert-rules`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ruleData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create alert rule: ${response.statusText}`);
    }
    return response.json();
  }

  async updateAlertRule(id, ruleData) {
    const response = await fetch(`${API_BASE_URL}/alert-rules/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ruleData),
    });
    if (!response.ok) {
      throw new Error(`Failed to update alert rule: ${response.statusText}`);
    }
    return response.json();
  }

  async deleteAlertRule(id) {
    const response = await fetch(`${API_BASE_URL}/alert-rules/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`Failed to delete alert rule: ${response.statusText}`);
    }
    return response.json();
  }

  async getNotificationChannels() {
    const response = await fetch(`${API_BASE_URL}/notification-channels`);
    if (!response.ok) {
      throw new Error(`Failed to fetch notification channels: ${response.statusText}`);
    }
    return response.json();
  }

  async updateNotificationChannel(id, channelData) {
    const response = await fetch(`${API_BASE_URL}/notification-channels/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(channelData),
    });
    if (!response.ok) {
      throw new Error(`Failed to update notification channel: ${response.statusText}`);
    }
    return response.json();
  }

  async testNotificationChannel(id) {
    const response = await fetch(`${API_BASE_URL}/notification-channels/${id}/test`, {
      method: 'POST',
    });
    if (!response.ok) {
      throw new Error(`Failed to test notification channel: ${response.statusText}`);
    }
    return response.json();
  }

  async getAlertStatistics() {
    const response = await fetch(`${API_BASE_URL}/alerts/statistics`);
    if (!response.ok) {
      throw new Error(`Failed to fetch alert statistics: ${response.statusText}`);
    }
    return response.json();
  }

  async simulateAlert(alertData) {
    const response = await fetch(`${API_BASE_URL}/alerts/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(alertData),
    });
    if (!response.ok) {
      throw new Error(`Failed to simulate alert: ${response.statusText}`);
    }
    return response.json();
  }
}

// Export API instances
export const processAPI = new ProcessAPI();
export const errorAPI = new ErrorAPI();
export const statisticsAPI = new StatisticsAPI();
export const alertAPI = new AlertAPI();

// Export all APIs as default
export default {
  processAPI,
  errorAPI,
  statisticsAPI,
  alertAPI,
};
