// Dashboard Workspace Types

export interface Process {
  id: string;
  correlationId: string;
  requestType: string;
  status: ProcessStatus;
  tenantId: string;
  userId: string;
  clientId: string;
  businessUnit: string;
  priority: Priority;
  totalExecutionTimeMs: number;
  totalStepsExecuted: number;
  successfulSteps: number;
  failedSteps: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  errorMessage?: string;
  processConfig: ProcessConfig;
}

export interface ProcessStep {
  id: string;
  processId: string;
  stepName: string;
  stepType: string;
  status: ProcessStatus;
  startTime: string;
  endTime?: string;
  duration?: number;
  inputData: Record<string, any>;
  outputData?: Record<string, any>;
  errorMessage?: string;
  retryCount: number;
  maxRetries: number;
}

export interface ProcessConfig {
  retryPolicy: RetryPolicy;
  maxRetries: number;
  timeout: number;
  inputData: Record<string, any>;
}

export interface ErrorEvent {
  id: string;
  correlationId: string;
  processId: string;
  stepId: string;
  errorType: string;
  errorMessage: string;
  stackTrace: string;
  timestamp: string;
  severity: ErrorSeverity;
  resolved: boolean;
  payload: Record<string, any>;
  response: Record<string, any>;
}

export interface Statistics {
  processes: {
    total: number;
    completed: number;
    failed: number;
    inProgress: number;
    retrying: number;
  };
  errors: {
    total: number;
    unresolved: number;
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  performance: {
    successRate: number;
    averageExecutionTimeMs: number;
    averageStepsPerProcess: number;
  };
  trends: {
    processesLast24h: number;
    errorsLast24h: number;
    successRateTrend: number;
  };
}

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
  processId?: string;
  correlationId?: string;
  metadata: Record<string, any>;
}

export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  config: Record<string, any>;
  dataSource?: string;
  filters?: Record<string, any>;
}

export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  widgets: DashboardWidget[];
  layout: 'grid' | 'freeform';
  createdAt: string;
  updatedAt: string;
  isDefault: boolean;
}

// Enums
export enum ProcessStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  RETRYING = 'RETRYING',
  CANCELLED = 'CANCELLED'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum RetryPolicy {
  LINEAR = 'linear',
  EXPONENTIAL = 'exponential',
  FIXED = 'fixed'
}

export enum ErrorSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum AlertType {
  PROCESS_FAILURE = 'PROCESS_FAILURE',
  ERROR_THRESHOLD = 'ERROR_THRESHOLD',
  PERFORMANCE_DEGRADATION = 'PERFORMANCE_DEGRADATION',
  SYSTEM_HEALTH = 'SYSTEM_HEALTH'
}

export enum AlertSeverity {
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  CRITICAL = 'CRITICAL'
}

export enum WidgetType {
  STATISTICS_CARD = 'STATISTICS_CARD',
  PIE_CHART = 'PIE_CHART',
  BAR_CHART = 'BAR_CHART',
  LINE_CHART = 'LINE_CHART',
  TABLE = 'TABLE',
  PROCESS_LIST = 'PROCESS_LIST',
  ERROR_LIST = 'ERROR_LIST',
  ALERT_LIST = 'ALERT_LIST',
  CUSTOM = 'CUSTOM'
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface FilterOptions {
  status?: ProcessStatus;
  requestType?: string;
  tenantId?: string;
  correlationId?: string;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface PaginationOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Hook Return Types
export interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export interface UsePaginationReturn {
  page: number;
  limit: number;
  goToPage: (page: number) => void;
  changeLimit: (limit: number) => void;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface UseFiltersReturn {
  filters: FilterOptions;
  updateFilter: (key: keyof FilterOptions, value: any) => void;
  clearFilters: () => void;
}

// Chart Data Types
export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
  [key: string]: any;
}

export interface PieChartData extends ChartDataPoint {
  color: string;
}

export interface BarChartData extends ChartDataPoint {
  category?: string;
}

export interface LineChartData extends ChartDataPoint {
  timestamp?: string;
  date?: string;
}

// Widget Configuration Types
export interface WidgetConfig {
  title: string;
  dataSource: string;
  refreshInterval?: number;
  filters?: FilterOptions;
  chartOptions?: {
    showLegend?: boolean;
    showTooltip?: boolean;
    colors?: string[];
    height?: number;
  };
  tableOptions?: {
    showPagination?: boolean;
    pageSize?: number;
    sortable?: boolean;
  };
}

// Event Types
export interface DashboardEvent {
  type: 'widget_added' | 'widget_removed' | 'widget_updated' | 'layout_changed';
  payload: {
    widgetId?: string;
    widgetType?: WidgetType;
    position?: { x: number; y: number; w: number; h: number };
    config?: WidgetConfig;
  };
  timestamp: string;
}

// Theme Types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    danger: string;
    info: string;
    background: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    border: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontSize: {
      sm: string;
      md: string;
      lg: string;
    };
    fontWeight: {
      normal: number;
      bold: number;
    };
  };
  shadows: {
    light: string;
    medium: string;
  };
  borderRadius: string;
}
