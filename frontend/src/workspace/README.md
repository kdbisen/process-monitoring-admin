# Dashboard Workspace

A comprehensive dashboard creation and management system designed to be extracted into a standalone application.

## 🏗️ Architecture

The workspace is organized into modular components that can be easily extracted:

```
workspace/
├── components/          # React components
│   ├── Dashboard.jsx    # Main dashboard component
│   └── DashboardBuilder.jsx # Drag & drop builder
├── widgets/            # Widget library
│   └── index.jsx       # Widget registry and factory
├── ui/                 # Base UI components
│   └── BaseComponents.jsx
├── hooks/              # Custom React hooks
│   └── useApi.jsx      # API integration hooks
├── services/           # API services
│   └── api.jsx         # API client
├── types/              # TypeScript definitions
│   └── index.ts        # All type definitions
├── styles/             # CSS styles
│   ├── workspace.css   # Core workspace styles
│   └── dashboard-builder.css # Builder-specific styles
└── index.js            # Main export file
```

## 🚀 Features

### Core Dashboard Features
- **Statistics Cards**: Display key metrics with trends
- **Charts**: Pie, Bar, and Line charts with real-time data
- **Data Tables**: Sortable, filterable data tables
- **Process Lists**: Real-time process monitoring
- **Error Tracking**: Error monitoring and alerting
- **Alert Management**: System alerts and notifications

### Dashboard Builder Features
- **Drag & Drop**: Visual widget placement
- **Widget Palette**: Pre-built widget library
- **Configuration Panel**: Real-time widget configuration
- **Grid System**: Responsive grid layout
- **Data Binding**: Connect widgets to data sources
- **Live Preview**: Real-time dashboard updates

## 📦 Widget Library

### Available Widgets

| Widget Type | Description | Use Case |
|-------------|-------------|----------|
| `STATISTICS_CARD` | Key metrics display | KPIs, counters |
| `PIE_CHART` | Circular data visualization | Status distribution |
| `BAR_CHART` | Vertical bar visualization | Performance metrics |
| `LINE_CHART` | Trend line visualization | Time series data |
| `TABLE` | Data table with sorting | Detailed data view |
| `PROCESS_LIST` | Process monitoring | Real-time process status |
| `ERROR_LIST` | Error monitoring | Error tracking |
| `ALERT_LIST` | Alert management | System alerts |

### Widget Configuration

Each widget supports:
- **Title**: Custom widget title
- **Data Source**: Connect to API endpoints
- **Filters**: Data filtering options
- **Refresh Interval**: Auto-refresh timing
- **Styling**: Custom colors and themes
- **Position**: Grid placement and sizing

## 🔌 API Integration

### Supported Endpoints
- `/api/processes` - Process management
- `/api/errors` - Error tracking
- `/api/statistics` - Dashboard statistics
- `/api/alerts` - Alert management

### Data Format
All widgets expect data in standardized formats:
```javascript
// Chart data
[
  { name: 'Label', value: 100, color: '#6366f1' }
]

// Table data
[
  { id: '1', name: 'Item', status: 'active' }
]
```

## 🎨 Theming

The workspace uses CSS custom properties for easy theming:

```css
:root {
  --primary-color: #6366f1;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  /* ... more variables */
}
```

## 📱 Responsive Design

- **Desktop**: Full grid layout with sidebar
- **Tablet**: Collapsible sidebar, adjusted grid
- **Mobile**: Single column layout, touch-friendly

## 🔧 Usage

### Basic Dashboard
```jsx
import { Dashboard } from './workspace';

function App() {
  return <Dashboard />;
}
```

### Dashboard Builder
```jsx
import { DashboardBuilder } from './workspace/components/DashboardBuilder';

function App() {
  return (
    <DashboardBuilder
      dashboard={dashboard}
      onDashboardChange={handleChange}
      availableData={data}
    />
  );
}
```

### Custom Widget
```jsx
import { createWidget, WIDGET_REGISTRY } from './workspace/widgets';

const CustomWidget = createWidget('STATISTICS_CARD', {
  title: 'Custom Metric',
  value: 42,
  color: '#10b981'
});
```

## 🚀 Extraction to Standalone App

The workspace is designed for easy extraction:

1. **Copy workspace folder** to new project
2. **Install dependencies**: React, Recharts, etc.
3. **Update imports** to match new structure
4. **Configure API endpoints** for your backend
5. **Customize themes** and branding

### Dependencies
```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "react-router-dom": "^6.0.0",
  "recharts": "^2.0.0"
}
```

## 🔮 Future Enhancements

- **Real-time WebSocket** integration
- **Custom widget SDK** for third-party widgets
- **Dashboard templates** and presets
- **Export/Import** dashboard configurations
- **Multi-user** collaboration features
- **Advanced filtering** and search
- **Dashboard sharing** and permissions

## 📄 License

This workspace is part of the Process Monitoring Admin system and follows the same licensing terms.
