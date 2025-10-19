import { useState, useEffect, useCallback } from 'react';
import { processAPI, errorAPI, statisticsAPI } from '../services/api.jsx';

// Generic hook for pagination
export const usePagination = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const goToPage = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const changeLimit = useCallback((newLimit) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  }, []);

  return {
    page,
    limit,
    goToPage,
    changeLimit,
    pagination: { page, limit }
  };
};

// Generic hook for filters
export const useFilters = (initialFilters = {}) => {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    filters,
    updateFilter,
    clearFilters
  };
};

// Debounce hook
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Hook for processes
export const useProcesses = (filters = {}, pagination = {}) => {
  const [processes, setProcesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  const fetchProcesses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await processAPI.getProcesses(filters, pagination);
      setProcesses(response.processes);
      setTotal(response.pagination.totalItems);
    } catch (err) {
      setError(err.message || 'Failed to fetch processes');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters), JSON.stringify(pagination)]);

  useEffect(() => {
    fetchProcesses();
  }, [fetchProcesses]);

  return { processes, loading, error, total, fetchProcesses };
};

// Hook for process detail
export const useProcessDetail = (id) => {
  const [process, setProcess] = useState(null);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProcessDetail = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    try {
      const processData = await processAPI.getProcess(id);
      const stepsData = await processAPI.getProcessSteps(id);
      setProcess(processData);
      setSteps(stepsData);
    } catch (err) {
      setError(err.message || 'Failed to fetch process details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProcessDetail();
  }, [fetchProcessDetail]);

  return { process, steps, loading, error, fetchProcessDetail };
};

// Hook for errors
export const useErrors = (filters = {}) => {
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchErrors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await errorAPI.getErrors(filters);
      setErrors(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch errors');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchErrors();
  }, [fetchErrors]);

  return { errors, loading, error, fetchErrors };
};

// Hook for statistics
export const useStatistics = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStatistics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await statisticsAPI.getStatistics();
      setStatistics(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  return { statistics, loading, error, fetchStatistics };
};

// Hook for creating processes
export const useCreateProcess = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createProcess = useCallback(async (processData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await processAPI.createProcess(processData);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to create process');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { createProcess, loading, error };
};

// Hook for retrying processes
export const useRetryProcess = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const retryProcess = useCallback(async (processId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await processAPI.retryProcess(processId);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to retry process');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { retryProcess, loading, error };
};

// Form hook
export const useForm = (initialValues = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const setValue = useCallback((name, value) => {
    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const setError = useCallback((name, error) => {
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, []);

  const setTouchedField = useCallback((name) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  }, []);

  const handleChange = useCallback((name) => (event) => {
    const value = event.target.value;
    setValue(name, value);
    if (errors[name]) {
      setError(name, '');
    }
  }, [errors, setValue, setError]);

  const handleBlur = useCallback((name) => () => {
    setTouchedField(name);
  }, [setTouchedField]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const validateForm = useCallback((validationRules) => {
    const newErrors = {};
    
    Object.keys(validationRules).forEach(field => {
      const rules = validationRules[field];
      const value = values[field];
      
      if (rules.required && (!value || value.trim() === '')) {
        newErrors[field] = `${field} is required`;
      } else if (rules.minLength && value && value.length < rules.minLength) {
        newErrors[field] = `${field} must be at least ${rules.minLength} characters`;
      } else if (rules.pattern && value && !rules.pattern.test(value)) {
        newErrors[field] = rules.message || `${field} format is invalid`;
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values]);

  return {
    values,
    errors,
    touched,
    setValue,
    setError,
    setTouchedField,
    handleChange,
    handleBlur,
    resetForm,
    validateForm,
    isValid: Object.keys(errors).length === 0
  };
};
