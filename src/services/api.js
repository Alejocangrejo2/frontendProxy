const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function fetchSummary() {
  const res = await fetch(`${API_URL}/api/metrics/summary`);
  if (!res.ok) throw new Error('Error fetching summary');
  return res.json();
}

export async function fetchLogs({ service, status, from, to, page = 0, size = 15 }) {
  const params = new URLSearchParams();
  if (service) params.append('service', service);
  if (status) params.append('status', status);
  if (from) params.append('from', from);
  if (to) params.append('to', to);
  params.append('page', page.toString());
  params.append('size', size.toString());

  const res = await fetch(`${API_URL}/api/metrics/logs?${params.toString()}`);
  if (!res.ok) throw new Error('Error fetching logs');
  return res.json();
}

export async function simulateLoad() {
  const res = await fetch(`${API_URL}/api/metrics/simulate-load`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Error simulating load');
  return res.json();
}

export async function executeServiceOperation(serviceType, operation, body = null) {
  const res = await fetch(`${API_URL}/api/services/${serviceType}/${operation}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : '{}',
  });
  if (!res.ok) throw new Error(`Error executing ${serviceType}.${operation}`);
  return res.json();
}
