import './Dashboard.css';

export default function Dashboard({ summary, loading }) {
  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-loading">
          <div className="spinner-lg"></div>
          <span>Cargando métricas...</span>
        </div>
      </div>
    );
  }

  if (!summary || summary.totalCalls === 0) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h3>Sin datos todavía</h3>
          <p>Haz clic en &quot;Simular Carga&quot; para generar métricas de prueba y poblar el dashboard.</p>
        </div>
      </div>
    );
  }

  const { totalCalls, totalErrors, errorRate, avgResponseTimeMs, services } = summary;

  return (
    <div className="dashboard">
      <p className="dashboard-title">Resumen General</p>

      <div className="metrics-grid">
        <div className="metric-card blue">
          <div className="metric-header">
            <span className="metric-label">Total Llamadas</span>
            <div className="metric-icon blue">📡</div>
          </div>
          <div className="metric-value blue">{totalCalls.toLocaleString()}</div>
          <p className="metric-sub">Llamadas interceptadas por el proxy</p>
        </div>

        <div className="metric-card red">
          <div className="metric-header">
            <span className="metric-label">Tasa de Error</span>
            <div className="metric-icon red">⚠️</div>
          </div>
          <div className="metric-value red">{errorRate}%</div>
          <p className="metric-sub">{totalErrors} errores de {totalCalls} llamadas</p>
        </div>

        <div className="metric-card emerald">
          <div className="metric-header">
            <span className="metric-label">Tiempo Promedio</span>
            <div className="metric-icon emerald">⚡</div>
          </div>
          <div className="metric-value emerald">{avgResponseTimeMs} ms</div>
          <p className="metric-sub">Tiempo promedio de respuesta global</p>
        </div>

        <div className="metric-card amber">
          <div className="metric-header">
            <span className="metric-label">Servicios Activos</span>
            <div className="metric-icon amber">🔧</div>
          </div>
          <div className="metric-value amber">{services ? services.length : 0}</div>
          <p className="metric-sub">Microservicios monitoreados</p>
        </div>
      </div>

      {services && services.length > 0 && (
        <div className="services-section">
          <p className="dashboard-title">Detalle por Servicio</p>
          <div className="services-grid">
            {services.map((svc) => (
              <div className="service-card" key={svc.serviceId}>
                <div className="service-name">
                  <span className={`badge ${svc.serviceId}`}>{svc.serviceId}</span>
                </div>
                <div className="service-stats">
                  <div className="service-stat">
                    <div className="service-stat-value">{svc.totalCalls}</div>
                    <div className="service-stat-label">Llamadas</div>
                  </div>
                  <div className="service-stat">
                    <div className="service-stat-value">{svc.errors}</div>
                    <div className="service-stat-label">Errores</div>
                  </div>
                  <div className="service-stat">
                    <div className="service-stat-value">{svc.avgResponseTimeMs} ms</div>
                    <div className="service-stat-label">Avg Tiempo</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
