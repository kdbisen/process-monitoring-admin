import { useState, useEffect, useCallback } from 'react';
import { alertAPI } from '../services/api.jsx';

// Hook for alerts
export const useAlerts = (filters = {}, pagination = {}) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await alertAPI.getAlerts(filters, pagination);
      setAlerts(response.alerts);
      setTotal(response.pagination.totalItems);
    } catch (err) {
      setError(err.message || 'Failed to fetch alerts');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters), JSON.stringify(pagination)]);

  const acknowledgeAlert = useCallback(async (alertId, data) => {
    try {
      await alertAPI.acknowledgeAlert(alertId, data);
    } catch (err) {
      throw new Error(err.message || 'Failed to acknowledge alert');
    }
  }, []);

  const resolveAlert = useCallback(async (alertId, data) => {
    try {
      await alertAPI.resolveAlert(alertId, data);
    } catch (err) {
      throw new Error(err.message || 'Failed to resolve alert');
    }
  }, []);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  return { alerts, loading, error, total, fetchAlerts, acknowledgeAlert, resolveAlert };
};

// Hook for alert rules
export const useAlertRules = () => {
  const [alertRules, setAlertRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAlertRules = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await alertAPI.getAlertRules();
      setAlertRules(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch alert rules');
    } finally {
      setLoading(false);
    }
  }, []);

  const createAlertRule = useCallback(async (ruleData) => {
    try {
      const response = await alertAPI.createAlertRule(ruleData);
      fetchAlertRules(); // Refresh the list
      return response;
    } catch (err) {
      throw new Error(err.message || 'Failed to create alert rule');
    }
  }, [fetchAlertRules]);

  const updateAlertRule = useCallback(async (ruleId, ruleData) => {
    try {
      const response = await alertAPI.updateAlertRule(ruleId, ruleData);
      fetchAlertRules(); // Refresh the list
      return response;
    } catch (err) {
      throw new Error(err.message || 'Failed to update alert rule');
    }
  }, [fetchAlertRules]);

  const deleteAlertRule = useCallback(async (ruleId) => {
    try {
      await alertAPI.deleteAlertRule(ruleId);
      fetchAlertRules(); // Refresh the list
    } catch (err) {
      throw new Error(err.message || 'Failed to delete alert rule');
    }
  }, [fetchAlertRules]);

  useEffect(() => {
    fetchAlertRules();
  }, [fetchAlertRules]);

  return { 
    alertRules, 
    loading, 
    error, 
    fetchAlertRules, 
    createAlertRule, 
    updateAlertRule, 
    deleteAlertRule 
  };
};

// Hook for notification channels
export const useNotificationChannels = () => {
  const [notificationChannels, setNotificationChannels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotificationChannels = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await alertAPI.getNotificationChannels();
      setNotificationChannels(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch notification channels');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateNotificationChannel = useCallback(async (channelId, channelData) => {
    try {
      const response = await alertAPI.updateNotificationChannel(channelId, channelData);
      fetchNotificationChannels(); // Refresh the list
      return response;
    } catch (err) {
      throw new Error(err.message || 'Failed to update notification channel');
    }
  }, [fetchNotificationChannels]);

  const testNotificationChannel = useCallback(async (channelId) => {
    try {
      const response = await alertAPI.testNotificationChannel(channelId);
      fetchNotificationChannels(); // Refresh the list
      return response;
    } catch (err) {
      throw new Error(err.message || 'Failed to test notification channel');
    }
  }, [fetchNotificationChannels]);

  useEffect(() => {
    fetchNotificationChannels();
  }, [fetchNotificationChannels]);

  return { 
    notificationChannels, 
    loading, 
    error, 
    fetchNotificationChannels, 
    updateNotificationChannel, 
    testNotificationChannel 
  };
};

// Hook for WebSocket connection
export const useWebSocket = (url) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    
    ws.onopen = () => {
      setIsConnected(true);
      console.log('WebSocket connected');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setLastMessage(data);
      } catch (err) {
        console.error('Failed to parse WebSocket message:', err);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
      console.log('WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [url]);

  const sendMessage = useCallback((message) => {
    if (socket && isConnected) {
      socket.send(JSON.stringify(message));
    }
  }, [socket, isConnected]);

  return { socket, isConnected, lastMessage, sendMessage };
};
