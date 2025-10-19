// Dashboard Builder Component
import React, { useState, useCallback } from 'react';
import { WIDGET_REGISTRY, WIDGET_TEMPLATES, createWidget } from './widgets';
import { WORKSPACE_UTILS } from './index';

const DashboardBuilder = ({ 
  dashboard, 
  onDashboardChange, 
  onWidgetAdd, 
  onWidgetRemove, 
  onWidgetUpdate,
  availableData = {} 
}) => {
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [isDragMode, setIsDragMode] = useState(false);

  // Handle widget selection
  const handleWidgetSelect = useCallback((widget) => {
    setSelectedWidget(widget);
  }, []);

  // Handle widget configuration update
  const handleWidgetConfigUpdate = useCallback((widgetId, config) => {
    onWidgetUpdate?.(widgetId, config);
  }, [onWidgetUpdate]);

  // Handle widget removal
  const handleWidgetRemove = useCallback((widgetId) => {
    onWidgetRemove?.(widgetId);
    if (selectedWidget?.id === widgetId) {
      setSelectedWidget(null);
    }
  }, [selectedWidget, onWidgetRemove]);

  // Handle adding new widget
  const handleAddWidget = useCallback((widgetType) => {
    const template = WIDGET_TEMPLATES[widgetType];
    if (!template) return;

    const newWidget = {
      id: WORKSPACE_UTILS.generateWidgetId(widgetType),
      type: widgetType,
      title: template.title,
      position: WORKSPACE_UTILS.getDefaultPosition(widgetType),
      config: { ...template.config },
      dataSource: null,
      filters: {}
    };

    onWidgetAdd?.(newWidget);
  }, [onWidgetUpdate]);

  // Render widget in builder mode
  const renderWidget = useCallback((widget) => {
    const WidgetComponent = WIDGET_REGISTRY[widget.type];
    if (!WidgetComponent) return null;

    const isSelected = selectedWidget?.id === widget.id;
    
    return (
      <div
        key={widget.id}
        className={`widget-container ${isSelected ? 'selected' : ''}`}
        onClick={() => handleWidgetSelect(widget)}
        style={{
          gridColumn: `span ${widget.position.w}`,
          gridRow: `span ${widget.position.h}`,
          position: 'relative'
        }}
      >
        <div className="widget-controls">
          <button
            className="btn btn-sm btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              handleWidgetRemove(widget.id);
            }}
          >
            ×
          </button>
          <button
            className="btn btn-sm btn-secondary"
            onClick={(e) => {
              e.stopPropagation();
              // Open configuration modal
            }}
          >
            ⚙️
          </button>
        </div>
        
        <div className="widget-content">
          {createWidget(widget.type, {
            ...widget.config,
            data: getWidgetData(widget)
          })}
        </div>
      </div>
    );
  }, [selectedWidget, handleWidgetSelect, handleWidgetRemove]);

  // Get data for widget based on its configuration
  const getWidgetData = useCallback((widget) => {
    if (!widget.dataSource || !availableData[widget.dataSource]) {
      return widget.config.data || [];
    }

    let data = availableData[widget.dataSource];
    
    // Apply filters if any
    if (widget.filters) {
      Object.entries(widget.filters).forEach(([key, value]) => {
        if (value) {
          data = data.filter(item => item[key] === value);
        }
      });
    }

    // Format data based on widget type
    return WORKSPACE_UTILS.formatChartData(data, widget.type);
  }, [availableData]);

  return (
    <div className="dashboard-builder">
      {/* Widget Palette */}
      <div className="widget-palette">
        <h3>Widgets</h3>
        <div className="widget-palette-grid">
          {Object.entries(WIDGET_TEMPLATES).map(([type, template]) => (
            <div
              key={type}
              className="widget-palette-item"
              onClick={() => handleAddWidget(type)}
              title={template.title}
            >
              <div className="widget-icon">
                {WORKSPACE_UTILS.getWidgetIcon(type)}
              </div>
              <div className="widget-name">{template.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Canvas */}
      <div className="dashboard-canvas">
        <div className="canvas-header">
          <h2>{dashboard?.name || 'Untitled Dashboard'}</h2>
          <div className="canvas-controls">
            <button
              className={`btn btn-sm ${isDragMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setIsDragMode(!isDragMode)}
            >
              {isDragMode ? 'Exit Drag' : 'Drag Mode'}
            </button>
            <button className="btn btn-sm btn-success">
              Save Dashboard
            </button>
          </div>
        </div>

        <div className={`canvas-grid ${isDragMode ? 'drag-mode' : ''}`}>
          {dashboard?.widgets?.map(renderWidget) || (
            <div className="empty-dashboard">
              <p>No widgets added yet. Drag widgets from the palette to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Widget Configuration Panel */}
      {selectedWidget && (
        <div className="widget-config-panel">
          <h3>Widget Configuration</h3>
          <div className="config-form">
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={selectedWidget.title}
                onChange={(e) => handleWidgetConfigUpdate(selectedWidget.id, {
                  ...selectedWidget.config,
                  title: e.target.value
                })}
              />
            </div>
            
            <div className="form-group">
              <label>Data Source</label>
              <select
                value={selectedWidget.dataSource || ''}
                onChange={(e) => handleWidgetConfigUpdate(selectedWidget.id, {
                  ...selectedWidget.config,
                  dataSource: e.target.value
                })}
              >
                <option value="">Select Data Source</option>
                {Object.keys(availableData).map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Refresh Interval (seconds)</label>
              <input
                type="number"
                value={selectedWidget.config.refreshInterval || 30}
                onChange={(e) => handleWidgetConfigUpdate(selectedWidget.id, {
                  ...selectedWidget.config,
                  refreshInterval: parseInt(e.target.value)
                })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardBuilder;
