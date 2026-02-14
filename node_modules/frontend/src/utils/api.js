import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Opportunities endpoints
export const opportunitiesAPI = {
  // Get all opportunities with optional filtering
  getAll: (type = null, search = null, limit = 50, page = 1) => {
    const params = { limit, page };
    if (type) params.type = type;
    if (search) params.search = search;
    return api.get('/opportunities', { params });
  },

  // Get opportunities by type (internship, hackathon, course)
  getByType: (type, limit = 50, page = 1, search = null) => {
    const params = { limit, page };
    if (search) params.search = search;
    return api.get(`/opportunities/type/${type}`, { params });
  },

  // Get single opportunity
  getById: (id) => api.get(`/opportunities/${id}`),

  // Get trending opportunities
  getTrending: () => api.get('/opportunities/trending/list'),

  // Add new opportunity (admin only)
  add: (opportunityData) => api.post('/opportunities/add', opportunityData),

  // Search opportunities
  search: (query, limit = 50, page = 1) => {
    return api.get('/opportunities', {
      params: { search: query, limit, page }
    });
  }
};

// Events endpoints
export const eventsAPI = {
  // Get user events
  getByUser: (userId) => api.get(`/opportunities/events/${userId}`),

  // Create event
  create: (eventData) => api.post('/opportunities/events', eventData),

  // Update event
  update: (eventId, eventData) => api.put(`/opportunities/events/${eventId}`, eventData),

  // Delete event
  delete: (eventId) => api.delete(`/opportunities/events/${eventId}`)
};

// Notifications endpoints
export const notificationsAPI = {
  // Get user notifications
  getByUser: (userId) => api.get(`/opportunities/notifications/${userId}`),

  // Mark as read
  markAsRead: (notificationId) => api.put(`/opportunities/notifications/${notificationId}/read`)
};

export default api;
