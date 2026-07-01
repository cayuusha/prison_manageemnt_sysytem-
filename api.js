import axios from 'axios';

export const API_URL = 'http://localhost:5157/api';

function getErrorMessage(error) {
  return (
    error.response?.data?.errors?.FullName?.[0] ||
    error.response?.data?.title ||
    error.message ||
    'Request failed'
  );
}

export function getPrisoners(search = '') {
  return axios
    .get(`${API_URL}/prisoners`, { params: { search } })
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function getPrisoner(id) {
  return axios
    .get(`${API_URL}/prisoners/${id}`)
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function createPrisoner(prisoner) {
  return axios
    .post(`${API_URL}/prisoners`, prisoner)
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function updatePrisoner(id, prisoner) {
  return axios
    .put(`${API_URL}/prisoners/${id}`, prisoner)
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function deletePrisoner(id) {
  return axios
    .delete(`${API_URL}/prisoners/${id}`)
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function getReport(search = '') {
  return axios
    .get(`${API_URL}/reports`, { params: { search } })
    .then((response) => response.data)
    .catch((error) => {
      throw new Error(getErrorMessage(error));
    });
}

export function checkConnection() {
  return axios
    .get(`${API_URL}/prisoners`)
    .then(() => true)
    .catch(() => false);
}
