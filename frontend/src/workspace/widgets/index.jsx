// Widget Library for Dashboard Workspace
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

// Statistics Card Widget
export const StatisticsCardWidget = ({ title, value, color, icon, trend }) => (
  <div className="stats-card">
    <div className="stats-number" style={{ color }}>
      {value}
    </div>
    <div className="stats-label">{title}</div>
    {trend && (
      <div className="stats-trend" style={{ color: trend > 0 ? '#10b981' : '#ef4444' }}>
        {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}%
      </div>
    )}
  </div>
);

// Pie Chart Widget
export const PieChartWidget = ({ title, data, height = 200 }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={60}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Bar Chart Widget
export const BarChartWidget = ({ title, data, height = 200 }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" fontSize={11} />
          <YAxis fontSize={11} />
          <Tooltip />
          <Bar dataKey="value" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Line Chart Widget
export const LineChartWidget = ({ title, data, height = 200 }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" fontSize={11} />
          <YAxis fontSize={11} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Table Widget
export const TableWidget = ({ title, columns, data, maxRows = 10 }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, maxRows).map((row, index) => (
            <tr key={index}>
              {columns.map((col, colIndex) => (
                <td key={colIndex}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > maxRows && (
        <div className="text-center mt-2">
          <span className="text-muted">Showing {maxRows} of {data.length} rows</span>
        </div>
      )}
    </div>
  </div>
);

// Process List Widget
export const ProcessListWidget = ({ title, processes, onProcessClick }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <div className="process-list">
        {processes.map((process) => (
          <div 
            key={process.id} 
            className="process-item"
            onClick={() => onProcessClick?.(process)}
          >
            <div className="process-info">
              <div className="process-id">{process.id}</div>
              <div className="process-type">{process.requestType}</div>
            </div>
            <div className="process-status">
              <span className={`status-badge ${process.status.toLowerCase().replace('_', '-')}`}>
                {process.status}
              </span>
            </div>
            <div className="process-time">
              {process.totalExecutionTimeMs > 0 ? `${(process.totalExecutionTimeMs / 1000).toFixed(1)}s` : '-'}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Error List Widget
export const ErrorListWidget = ({ title, errors, onErrorClick }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <div className="error-list">
        {errors.map((error) => (
          <div 
            key={error.id} 
            className="error-item"
            onClick={() => onErrorClick?.(error)}
          >
            <div className="error-info">
              <div className="error-type">{error.errorType}</div>
              <div className="error-message">{error.errorMessage}</div>
            </div>
            <div className="error-severity">
              <span className={`status-badge ${error.severity.toLowerCase()}`}>
                {error.severity}
              </span>
            </div>
            <div className="error-time">
              {new Date(error.timestamp).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Alert List Widget
export const AlertListWidget = ({ title, alerts, onAlertClick }) => (
  <div className="widget">
    <div className="widget-header">
      <h3 className="widget-title">{title}</h3>
    </div>
    <div className="widget-content">
      <div className="alert-list">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className="alert-item"
            onClick={() => onAlertClick?.(alert)}
          >
            <div className="alert-info">
              <div className="alert-title">{alert.title}</div>
              <div className="alert-message">{alert.message}</div>
            </div>
            <div className="alert-severity">
              <span className={`status-badge ${alert.severity.toLowerCase()}`}>
                {alert.severity}
              </span>
            </div>
            <div className="alert-time">
              {new Date(alert.timestamp).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Widget Registry
export const WIDGET_REGISTRY = {
  STATISTICS_CARD: StatisticsCardWidget,
  PIE_CHART: PieChartWidget,
  BAR_CHART: BarChartWidget,
  LINE_CHART: LineChartWidget,
  TABLE: TableWidget,
  PROCESS_LIST: ProcessListWidget,
  ERROR_LIST: ErrorListWidget,
  ALERT_LIST: AlertListWidget
};

// Widget Factory
export const createWidget = (type, props) => {
  const WidgetComponent = WIDGET_REGISTRY[type];
  if (!WidgetComponent) {
    console.warn(`Widget type ${type} not found in registry`);
    return null;
  }
  return <WidgetComponent {...props} />;
};

// Widget Configuration Templates
export const WIDGET_TEMPLATES = {
  STATISTICS_CARD: {
    title: 'Statistics Card',
    type: 'STATISTICS_CARD',
    config: {
      title: 'Total Processes',
      value: 0,
      color: '#6366f1',
      icon: '📊'
    }
  },
  PIE_CHART: {
    title: 'Status Distribution',
    type: 'PIE_CHART',
    config: {
      data: [],
      height: 200
    }
  },
  BAR_CHART: {
    title: 'Performance Metrics',
    type: 'BAR_CHART',
    config: {
      data: [],
      height: 200
    }
  },
  LINE_CHART: {
    title: 'Trend Analysis',
    type: 'LINE_CHART',
    config: {
      data: [],
      height: 200
    }
  },
  TABLE: {
    title: 'Data Table',
    type: 'TABLE',
    config: {
      columns: [],
      data: [],
      maxRows: 10
    }
  },
  PROCESS_LIST: {
    title: 'Recent Processes',
    type: 'PROCESS_LIST',
    config: {
      processes: [],
      maxItems: 10
    }
  },
  ERROR_LIST: {
    title: 'Recent Errors',
    type: 'ERROR_LIST',
    config: {
      errors: [],
      maxItems: 10
    }
  },
  ALERT_LIST: {
    title: 'Active Alerts',
    type: 'ALERT_LIST',
    config: {
      alerts: [],
      maxItems: 10
    }
  }
};

export default {
  WIDGET_REGISTRY,
  createWidget,
  WIDGET_TEMPLATES
};
