
const API_BASE_URL = 'https://week9-blog-api-xx0n.onrender.com';

// Send requests to the Blog API
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

// Register a new user
export function signup(userData) {
  return apiRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

// Login an existing user
export async function login(credentials) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });

  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));

  return data;
}

// Search articles
export function searchArticles(keyword) {
  return apiRequest(
    `/api/articles/search?keyword=${encodeURIComponent(keyword)}`
  );
}

// Retrieve articles with pagination
export function getArticles(page = 1, limit = 6) {
  return apiRequest(`/api/articles?page=${page}&limit=${limit}`);
}
// Retrieve a single article
export function getArticle(id) {
  return apiRequest(`/api/articles/${id}`);
}

// Create an article
export function createArticle(articleData) {
  return apiRequest('/api/articles', {
    method: 'POST',
    body: JSON.stringify(articleData)
  });
}

// Fully update an article
export function updateArticle(id, articleData) {
  return apiRequest(`/api/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(articleData)
  });
}

// Partially update an article
export function patchArticle(id, articleData) {
  return apiRequest(`/api/articles/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(articleData)
  });
}

// Delete an article
export function deleteArticle(id) {
  return apiRequest(`/api/articles/${id}`, {
    method: 'DELETE'
  });
}

// Log out
export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}