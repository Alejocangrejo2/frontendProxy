import { useState } from 'react';
import { simulateLoad } from '../services/api.js';
import './Header.css';

export default function Header({ onRefresh }) {
  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      await simulateLoad();
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error('Error simulating load:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="header-icon">⚡</div>
          <div>
            <h1 className="header-title">Microservice Monitor</h1>
            <p className="header-subtitle">Proxy de Logging &amp; Auditoría</p>
          </div>
        </div>
        <div className="header-actions">
          <span className="status-dot" title="Sistema activo"></span>
          <button
            id="btn-simulate-load"
            className="btn-simulate"
            onClick={handleSimulate}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Simulando...
              </>
            ) : (
              <>🚀 Simular Carga</>
            )}
          </button>
          <button
            id="btn-refresh"
            className="btn-refresh"
            onClick={onRefresh}
          >
            🔄 Refrescar
          </button>
        </div>
      </div>
    </header>
  );
}
