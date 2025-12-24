/**
 * API Service for Paid Media ROI Calculator
 * Handles all backend API communication
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Handle API response
 * @param {Response} response - Fetch response object
 * @returns {Promise<object>} Parsed JSON response
 */
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || data.message || 'API request failed');
  }
  
  return data;
};

/**
 * Make API request with error handling
 * @param {string} endpoint - API endpoint
 * @param {object} options - Fetch options
 * @returns {Promise<object>} API response
 */
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    return await handleResponse(response);
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// ============================================
// CALCULATION API
// ============================================

/**
 * Save calculation to backend
 * @param {object} calculationData - Calculation data with inputs, results, and prospect info
 * @returns {Promise<object>} Saved calculation with ID and shareable link
 */
export const saveCalculation = async (calculationData) => {
  return await apiRequest('/api/calculations', {
    method: 'POST',
    body: JSON.stringify(calculationData),
  });
};

/**
 * Get calculation by ID
 * @param {string} calculationId - Calculation ID
 * @returns {Promise<object>} Calculation data
 */
export const getCalculation = async (calculationId) => {
  return await apiRequest(`/api/calculations/${calculationId}`, {
    method: 'GET',
  });
};

/**
 * Get all calculations (with pagination)
 * @param {object} params - Query parameters
 * @returns {Promise<object>} List of calculations with pagination
 */
export const getAllCalculations = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/api/calculations${queryString ? `?${queryString}` : ''}`;
  
  return await apiRequest(endpoint, {
    method: 'GET',
  });
};

// ============================================
// EMAIL API
// ============================================

/**
 * Send calculation report via email
 * @param {string} calculationId - Calculation ID
 * @param {object} emailData - Email recipient and message data
 * @returns {Promise<object>} Email send result
 */
export const sendCalculationEmail = async (calculationId, emailData) => {
  return await apiRequest(`/api/calculations/${calculationId}/email`, {
    method: 'POST',
    body: JSON.stringify(emailData),
  });
};

// ============================================
// LEAD API
// ============================================

/**
 * Submit lead information
 * @param {object} leadData - Lead information
 * @returns {Promise<object>} Created lead
 */
export const submitLead = async (leadData) => {
  return await apiRequest('/api/leads', {
    method: 'POST',
    body: JSON.stringify(leadData),
  });
};

/**
 * Get lead by ID
 * @param {string} leadId - Lead ID
 * @returns {Promise<object>} Lead data
 */
export const getLead = async (leadId) => {
  return await apiRequest(`/api/leads/${leadId}`, {
    method: 'GET',
  });
};

/**
 * Get all leads (with pagination)
 * @param {object} params - Query parameters
 * @returns {Promise<object>} List of leads with pagination
 */
export const getAllLeads = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/api/leads${queryString ? `?${queryString}` : ''}`;
  
  return await apiRequest(endpoint, {
    method: 'GET',
  });
};

/**
 * Update lead status
 * @param {string} leadId - Lead ID
 * @param {string} status - New status
 * @returns {Promise<object>} Updated lead
 */
export const updateLeadStatus = async (leadId, status) => {
  return await apiRequest(`/api/leads/${leadId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
};

// ============================================
// ANALYTICS API
// ============================================

/**
 * Track analytics event
 * @param {object} eventData - Event data
 * @returns {Promise<object>} Event tracking result
 */
export const trackEvent = async (eventData) => {
  // Generate or retrieve session ID
  let sessionId = sessionStorage.getItem('p3_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('p3_session_id', sessionId);
  }
  
  return await apiRequest('/api/analytics/event', {
    method: 'POST',
    body: JSON.stringify({
      ...eventData,
      sessionId,
    }),
  });
};

/**
 * Get analytics summary
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Analytics summary
 */
export const getAnalyticsSummary = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/api/analytics/summary${queryString ? `?${queryString}` : ''}`;
  
  return await apiRequest(endpoint, {
    method: 'GET',
  });
};

/**
 * Get popular industries
 * @param {number} limit - Number of industries to return
 * @returns {Promise<object>} Popular industries
 */
export const getPopularIndustries = async (limit = 5) => {
  return await apiRequest(`/api/analytics/industries?limit=${limit}`, {
    method: 'GET',
  });
};

// ============================================
// HEALTH CHECK
// ============================================

/**
 * Check server health
 * @returns {Promise<object>} Health status
 */
export const checkHealth = async () => {
  return await apiRequest('/health', {
    method: 'GET',
  });
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Generate session ID for analytics tracking
 * @returns {string} Session ID
 */
export const getSessionId = () => {
  let sessionId = sessionStorage.getItem('p3_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('p3_session_id', sessionId);
  }
  return sessionId;
};

/**
 * Track page view event
 */
export const trackPageView = async () => {
  try {
    await trackEvent({
      eventType: 'page_view',
      metadata: {
        path: window.location.pathname,
        referrer: document.referrer,
      },
    });
  } catch (error) {
    // Silently fail - analytics should not break the app
    console.warn('Failed to track page view:', error);
  }
};

// Export default object with all API methods
export default {
  // Calculations
  saveCalculation,
  getCalculation,
  getAllCalculations,
  
  // Email
  sendCalculationEmail,
  
  // Leads
  submitLead,
  getLead,
  getAllLeads,
  updateLeadStatus,
  
  // Analytics
  trackEvent,
  getAnalyticsSummary,
  getPopularIndustries,
  trackPageView,
  
  // Utility
  checkHealth,
  getSessionId,
};

