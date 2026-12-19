import axios from 'axios'

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('sipustaka_token')
  const headers = {
    Accept: 'application/json',
    ...(options.headers || {}),
  }

  if (token) headers.Authorization = `Bearer ${token}`

  try {
    const response = await axios.request({
      url: `${API_BASE_URL}${path}`,
      method: options.method || 'GET',
      headers,
      data: options.body,
      params: options.params,
    })
    return response.data
  } catch (error) {
    if (error.response) {
      const data = error.response.data || {}
      throw new ApiError(
        data.message || 'Permintaan tidak dapat diproses.',
        error.response.status,
        data.errors || {},
      )
    }
    throw new ApiError(
      'Server tidak dapat dihubungi. Periksa apakah backend Laravel sudah aktif.',
      0,
      {},
    )
  }
}
