import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// Menu
export const getMenuItems = (category = '') => {
  const params = category ? { category } : {}
  return api.get('/menu/', { params })
}

export const getFeaturedItems = () => api.get('/menu/featured/')

// Reservations
export const createReservation = (data) => api.post('/reservations/', data)

// Contact
export const createContact = (data) => api.post('/contact/', data)

export default api