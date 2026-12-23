import axios from 'axios';

const api = axios.create({ baseURL: '/api/people' });

export const peopleApi = {
  getAll: () => api.get(''),
  add: person => api.post('/add', person),
  edit: (id, person) => api.post(`/edit/${id}`, person),
  delete: id => api.post(`/delete/${id}`),
  deleteAll: ids => api.post('/delete-all', { ids }),
};
