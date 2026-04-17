import { useState, useEffect } from 'react';
import { fetchLogs } from '../services/api.js';
import './LogsTable.css';

export default function LogsTable({ refreshKey }) {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [filters, setFilters] = useState({
    service: '',
    status: '',
    from: '',
    to: '',
  });

  const loadLogs = async () => {
    try {
      const params = { ...filters, page, size: 15 };
      // Convert datetime-local format to ISO format
      if (params.from) params.from = new Date(params.from).toISOString();
      if (params.to) params.to = new Date(params.to).toISOString();

      const data = await fetchLogs(params);
      setLogs(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      console.error('Error loading logs:', err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [page, filters, refreshKey]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(0);
  };

  const getDurationClass = (ms) => {
    if (ms < 80) return 'fast';
    if (ms < 200) return 'medium';
    return 'slow';
  };

  const formatTimestamp = (ts) => {
    if (!ts) return '—';
    const d = new Date(ts);
    return d.toLocaleString('es-CO', {
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <section className="logs-section">
      <div className="logs-header">
        <p className="logs-title">Registro de Actividad</p>
        <div className="filters">
          <select
            id="filter-service"
            className="filter-select"
            value={filters.service}
            onChange={(e) => handleFilterChange('service', e.target.value)}
          >
            <option value="">Todos los servicios</option>
            <option value="inventory">Inventory</option>
            <option value="orders">Orders</option>
            <option value="payments">Payments</option>
          </select>

          <select
            id="filter-status"
            className="filter-select"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="SUCCESS">Success</option>
            <option value="ERROR">Error</option>
          </select>

          <input
            id="filter-from"
            type="datetime-local"
            className="filter-input"
            value={filters.from}
            onChange={(e) => handleFilterChange('from', e.target.value)}
            title="Desde"
          />

          <input
            id="filter-to"
            type="datetime-local"
            className="filter-input"
            value={filters.to}
            onChange={(e) => handleFilterChange('to', e.target.value)}
            title="Hasta"
          />
        </div>
      </div>

      <div className="table-container">
        {logs.length === 0 ? (
          <div className="logs-empty">
            <p>No hay registros que mostrar. Usa &quot;Simular Carga&quot; para generar datos.</p>
          </div>
        ) : (
          <>
            <table className="logs-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Servicio</th>
                  <th>Operación</th>
                  <th>Estado</th>
                  <th>Duración</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, idx) => (
                  <tr key={log.requestId || idx}>
                    <td>
                      <span className="request-id" title={log.requestId}>
                        {log.requestId ? log.requestId.substring(0, 8) + '…' : '—'}
                      </span>
                    </td>
                    <td>
                      <span className={`service-tag ${log.serviceId}`}>
                        {log.serviceId}
                      </span>
                    </td>
                    <td>{log.operation}</td>
                    <td>
                      <span className={`status-badge ${log.status === 'SUCCESS' ? 'success' : 'error'}`}>
                        {log.status === 'SUCCESS' ? '✓' : '✕'} {log.status}
                      </span>
                    </td>
                    <td>
                      <span className={`duration ${getDurationClass(log.durationMs)}`}>
                        {log.durationMs} ms
                      </span>
                    </td>
                    <td>{formatTimestamp(log.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pagination">
              <span className="pagination-info">
                Mostrando {logs.length} de {totalElements} registros — Página {page + 1} de {Math.max(totalPages, 1)}
              </span>
              <div className="pagination-buttons">
                <button
                  className="pagination-btn"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  ← Anterior
                </button>
                <button
                  className="pagination-btn"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Siguiente →
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
