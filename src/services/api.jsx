const API_BASE = 'http://localhost:5000';

function authHeader() {
  const t = localStorage.getItem('token');
  return t ? { Authorization: `Bearer ${t}` } : {};
}

export async function register(payload) {
  return fetch(`${API_BASE}/api/auth/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) }).then(r=>r.json());
}

export async function login(payload) {
  return fetch(`${API_BASE}/api/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) }).then(r=>r.json());
}

export async function getSignedUrl(videoId) {
  return fetch(`${API_BASE}/api/sign?videoId=${encodeURIComponent(videoId)}`, { method:'POST', headers: { 'Content-Type':'application/json', ...authHeader() } }).then(r=>r.json());
}

export async function postAnalytics(data) {
  return fetch(`${API_BASE}/api/analytics`, { method:'POST', headers:{ 'Content-Type':'application/json', ...authHeader() }, body: JSON.stringify(data) }).then(()=>{});
}

export async function getProgress(videoId) {
  return fetch(`${API_BASE}/api/progress/${videoId}`, { headers: {...authHeader()} }).then(r=>r.json());
}

export async function saveProgress(videoId, lastTime) {
  return fetch(`${API_BASE}/api/progress/${videoId}`, { method:'PATCH', headers:{ 'Content-Type':'application/json', ...authHeader() }, body: JSON.stringify({ lastTime }) }).then(()=>{});
}
