// Dashboard Workspace - Main Export File
// This file serves as the main entry point for the dashboard workspace

// Components
export { default as Dashboard } from './components/Dashboard';

// UI Components
export * from './ui/BaseComponents';

// Hooks
export * from './hooks/useApi';

// Services
export * from './services/api';

// Types
export * from './types';

// Styles
import './styles/workspace.css';
import './styles/dashboard-builder.css';

// Workspace Configuration
export const WORKSPACE_CONFIG = {
  name: 'Dashboard Workspace',
  version: '1.0.0',
  description: 'Custom dashboard creation and management system',
  features: [
    'Drag & Drop Widgets',
    'Real-time Data',
    'Custom Charts',
    'Process Monitoring',
    'Error Tracking',
    'Alert Management'
  ],
  supportedWidgets: [
    'STATISTICS_CARD',
    'PIE_CHART',
    'BAR_CHART',
    'LINE_CHART',
    'TABLE',
    'PROCESS_LIST',
    'ERROR_LIST',
    'ALERT_LIST',
    'CUSTOM'
  ],
  apiEndpoints: {
    processes: '/api/processes',
    errors: '/api/errors',
    statistics: '/api/statistics',
    alerts: '/api/alerts'
  }
};

// Workspace Utilities
export const WORKSPACE_UTILS = {
  // Generate unique widget ID
  generateWidgetId: (type: string) => {
    return `widget-${type.toLowerCase()}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },

  // Validate widget configuration
  validateWidgetConfig: (config: any) => {
    const required = ['title', 'type'];
    return required.every(field => config.hasOwnProperty(field));
  },

  // Get default widget position
  getDefaultPosition: (widgetType: string) => {
    const positions = {
      STATISTICS_CARD: { w: 3, h: 2 },
      PIE_CHART: { w: 4, h: 3 },
      BAR_CHART: { w: 6, h: 3 },
      LINE_CHART: { w: 8, h: 4 },
      TABLE: { w: 12, h: 6 },
      PROCESS_LIST: { w: 12, h: 8 },
      ERROR_LIST: { w: 12, h: 6 },
      ALERT_LIST: { w: 12, h: 6 }
    };
    return positions[widgetType] || { w: 4, h: 3 };
  },

  // Format data for charts
  formatChartData: (data: any[], type: string) => {
    switch (type) {
      case 'PIE_CHART':
        return data.map(item => ({
          name: item.name || item.label,
          value: item.value || item.count,
          color: item.color || '#6366f1'
        }));
      case 'BAR_CHART':
        return data.map(item => ({
          name: item.name || item.label,
          value: item.value || item.count
        }));
      default:
        return data;
    }
  },

  // Get widget icon
  getWidgetIcon: (type: string) => {
    const icons = {
      STATISTICS_CARD: '📊',
      PIE_CHART: '🥧',
      BAR_CHART: '📊',
      LINE_CHART: '📈',
      TABLE: '📋',
      PROCESS_LIST: '⚙️',
      ERROR_LIST: '🚨',
      ALERT_LIST: '🔔',
      CUSTOM: '🔧'
    };
    return icons[type] || '📊';
  }
};

// Workspace Constants
export const WORKSPACE_CONSTANTS = {
  GRID_COLUMNS: 12,
  GRID_ROW_HEIGHT: 30,
  WIDGET_MIN_WIDTH: 2,
  WIDGET_MIN_HEIGHT: 2,
  DEFAULT_REFRESH_INTERVAL: 30000, // 30 seconds
  MAX_WIDGETS_PER_DASHBOARD: 50,
  SUPPORTED_CHART_TYPES: ['pie', 'bar', 'line', 'area'],
  SUPPORTED_DATA_FORMATS: ['json', 'csv', 'xml']
};

export default {
  WORKSPACE_CONFIG,
  WORKSPACE_UTILS,
  WORKSPACE_CONSTANTS
};
