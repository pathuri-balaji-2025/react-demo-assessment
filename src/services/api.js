import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000
});

export async function getUsers(signal) {
  const response = await api.get('/users', { signal });

  if (!Array.isArray(response.data)) {
    throw new Error('The users API returned an unexpected response.');
  }

  return response.data;
}

export async function getUserById(id, signal) {
  if (!id) {
    throw new Error('A user id is required.');
  }

  const response = await api.get(`/users/${id}`, { signal });

  if (!response.data || !response.data.id) {
    throw new Error('User not found.');
  }

  return response.data;
}
