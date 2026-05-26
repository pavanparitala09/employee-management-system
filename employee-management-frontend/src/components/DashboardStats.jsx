import React from 'react';
import { Users, ShieldCheck, Database } from 'lucide-react';

const DashboardStats = ({ totalEmployees, dbConnected }) => {
  return (
    <div className="row g-4 mb-4 mx-2">
      {/* Total Staff */}
      <div className="col-12 col-md-6 col-lg-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="glass-panel p-4 h-100 border-0">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-semibold text-uppercase tracking-wider">Total Staff</span>
              <h2 className="display-6 fw-bold mt-1 mb-0">{totalEmployees}</h2>
            </div>
            <div className="stat-icon-wrapper bg-primary bg-opacity-10 text-primary">
              <Users size={28} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-success small fw-medium">
              <i className="bi bi-arrow-up-right me-1"></i>Active Directory
            </span>
          </div>
        </div>
      </div>

      {/* Database Connection */}
      <div className="col-12 col-md-6 col-lg-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="glass-panel p-4 h-100 border-0">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-semibold text-uppercase tracking-wider">Database Status</span>
              <h2 className="display-6 fw-bold mt-1 mb-0 fs-3">{dbConnected ? 'Online' : 'Offline'}</h2>
            </div>
            <div className={`stat-icon-wrapper ${dbConnected ? 'bg-success' : 'bg-danger'} bg-opacity-10 ${dbConnected ? 'text-success' : 'text-danger'}`}>
              <Database size={28} />
            </div>
          </div>
          <div className="mt-3">
            <span className={`${dbConnected ? 'text-success' : 'text-danger'} small fw-medium`}>
              <span className={`d-inline-block rounded-circle bg-${dbConnected ? 'success' : 'danger'} me-1`} style={{ width: '8px', height: '8px' }}></span>
              Connected to MySQL
            </span>
          </div>
        </div>
      </div>

      {/* API Endpoint status */}
      <div className="col-12 col-md-6 col-lg-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div className="glass-panel p-4 h-100 border-0">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-semibold text-uppercase tracking-wider">API Port</span>
              <h2 className="display-6 fw-bold mt-1 mb-0">8085</h2>
            </div>
            <div className="stat-icon-wrapper bg-warning bg-opacity-10 text-warning">
              <ShieldCheck size={28} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-muted small fw-medium">
              REST Controller Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
