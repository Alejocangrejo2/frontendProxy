import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import LogsTable from './components/LogsTable.jsx';
import { fetchSummary } from './services/api.js';
import './App.css';

export default function App() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [toast, setToast] = useState(null);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchSummary();
      setSummary(data);
    } catch (err) {
      console.error('Error loading summary:', err);
      showToast('⚠️ Error al conectar con el backend');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRefresh = useCallback(() => {
    loadSummary();
    setRefreshKey((k) => k + 1);
    showToast('✅ Datos actualizados');
  }, [loadSummary]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Load data on first render
  useState(() => {
    loadSummary();
  });

  return (
    <div className="app">
      <Header onRefresh={handleRefresh} />
      <main className="app-content">
        <Dashboard summary={summary} loading={loading} />
        <LogsTable refreshKey={refreshKey} />
      </main>
      <footer className="app-footer">
        <p>Microservice Monitor — Proxy de Logging &amp; Auditoría</p>
      </footer>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
