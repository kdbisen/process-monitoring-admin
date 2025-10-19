// Framework-agnostic UI Components
// These components can be easily replaced with any UI library

// Base Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  onClick, 
  className = '', 
  type = 'button',
  ...props 
}) => {
  const baseClasses = 'btn'
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    danger: 'btn-danger',
    warning: 'btn-warning',
    info: 'btn-info'
  }
  const sizeClasses = {
    small: 'btn-sm',
    medium: '',
    large: 'btn-lg'
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim()
  
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

// Base Input Component
export const Input = ({ 
  type = 'text', 
  placeholder = '', 
  value = '', 
  onChange, 
  className = '', 
  disabled = false,
  ...props 
}) => {
  const classes = `form-control ${className}`.trim()
  
  return (
    <input
      type={type}
      className={classes}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    />
  )
}

// Base Select Component
export const Select = ({ 
  options = [], 
  value = '', 
  onChange, 
  className = '', 
  disabled = false,
  placeholder = 'Select an option',
  ...props 
}) => {
  const classes = `form-control ${className}`.trim()
  
  return (
    <select
      className={classes}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

// Base Textarea Component
export const Textarea = ({ 
  placeholder = '', 
  value = '', 
  onChange, 
  className = '', 
  disabled = false,
  rows = 3,
  ...props 
}) => {
  const classes = `form-control ${className}`.trim()
  
  return (
    <textarea
      className={classes}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      rows={rows}
      {...props}
    />
  )
}

// Base Card Component
export const Card = ({ 
  children, 
  className = '', 
  title = null,
  subtitle = null,
  ...props 
}) => {
  const classes = `card ${className}`.trim()
  
  return (
    <div className={classes} {...props}>
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && (
            <div className="card-subtitle">
              {subtitle}
            </div>
          )}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  )
}

// Base Badge Component
export const Badge = ({ 
  children, 
  variant = 'secondary', 
  className = '',
  ...props 
}) => {
  const variantClasses = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    danger: 'badge-danger',
    warning: 'badge-warning',
    info: 'badge-info'
  }
  
  const classes = `badge ${variantClasses[variant]} ${className}`.trim()
  
  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}

// Base Table Component
export const Table = ({ 
  columns = [], 
  data = [], 
  className = '',
  onRowClick = null,
  ...props 
}) => {
  const classes = `table ${className}`.trim()
  
  return (
    <table className={classes} {...props}>
      <thead>
        <tr>
          {columns.map((column, index) => (
            <th key={index}>{column.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr 
            key={rowIndex} 
            onClick={() => onRowClick && onRowClick(row)}
            style={{ cursor: onRowClick ? 'pointer' : 'default' }}
          >
            {columns.map((column, colIndex) => (
              <td key={colIndex}>
                {column.render ? column.render(row[column.key], row) : row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Base Loading Component
export const Loading = ({ 
  message = 'Loading...', 
  className = '',
  ...props 
}) => {
  const classes = `loading ${className}`.trim()
  
  return (
    <div className={classes} {...props}>
      <div className="spinner"></div>
      <span>{message}</span>
    </div>
  )
}

// Base Alert Component
export const Alert = ({ 
  children, 
  variant = 'info', 
  className = '',
  dismissible = false,
  onDismiss = null,
  ...props 
}) => {
  const variantClasses = {
    success: 'alert-success',
    danger: 'alert-danger',
    warning: 'alert-warning',
    info: 'alert-info'
  }
  
  const classes = `alert ${variantClasses[variant]} ${className}`.trim()
  
  return (
    <div className={classes} {...props}>
      {children}
      {dismissible && (
        <button 
          type="button" 
          className="alert-dismiss" 
          onClick={onDismiss}
          aria-label="Close"
        >
          ×
        </button>
      )}
    </div>
  )
}

// Base Modal Component
export const Modal = ({ 
  isOpen = false, 
  onClose = null, 
  title = '', 
  children, 
  className = '',
  size = 'medium',
  ...props 
}) => {
  if (!isOpen) return null
  
  const sizeClasses = {
    small: 'modal-sm',
    medium: '',
    large: 'modal-lg',
    xlarge: 'modal-xl'
  }
  
  const classes = `modal ${sizeClasses[size]} ${className}`.trim()
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={classes} onClick={(e) => e.stopPropagation()} {...props}>
        <div className="modal-header">
          {title && <h4 className="modal-title">{title}</h4>}
          {onClose && (
            <button type="button" className="modal-close" onClick={onClose}>
              ×
            </button>
          )}
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  )
}

// Base Form Group Component
export const FormGroup = ({ 
  label = '', 
  children, 
  className = '',
  required = false,
  error = null,
  ...props 
}) => {
  const classes = `form-group ${className}`.trim()
  
  return (
    <div className={classes} {...props}>
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      {children}
      {error && <div className="form-error">{error}</div>}
    </div>
  )
}

// Base Grid Component
export const Grid = ({ 
  children, 
  columns = 1, 
  gap = 'medium',
  className = '',
  ...props 
}) => {
  const gapClasses = {
    small: 'grid-gap-sm',
    medium: 'grid-gap-md',
    large: 'grid-gap-lg'
  }
  
  const classes = `grid grid-${columns} ${gapClasses[gap]} ${className}`.trim()
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

// Base Status Badge Component
export const StatusBadge = ({ 
  status, 
  className = '',
  ...props 
}) => {
  const statusClasses = {
    'COMPLETED': 'status-completed',
    'FAILED': 'status-failed',
    'IN_PROGRESS': 'status-in-progress',
    'RETRYING': 'status-retrying',
    'PENDING': 'status-pending',
    'SKIPPED': 'status-pending',
    'TIMEOUT': 'status-failed'
  }
  
  const classes = `status-badge ${statusClasses[status] || 'status-pending'} ${className}`.trim()
  
  return (
    <span className={classes} {...props}>
      {status}
    </span>
  )
}

// Export all components
export default {
  Button,
  Input,
  Select,
  Textarea,
  Card,
  Badge,
  Table,
  Loading,
  Alert,
  Modal,
  FormGroup,
  Grid,
  StatusBadge
}