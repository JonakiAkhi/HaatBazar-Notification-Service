import axiosClient from './axiosClient'

export function getAllProducts() {
  return axiosClient.get('/api/products')
}

export function getProductById(id) {
  return axiosClient.get(`/api/products/${id}`)
}
