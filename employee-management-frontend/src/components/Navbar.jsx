import React from 'react';
import { Users, Sun, Moon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="navbar navbar-expand-lg glass-panel sticky-top mx-3 my-3 px-4 py-2 border-0">
      <div className="container-fluid p-0">
        <a className="navbar-brand d-flex align-items-center gap-2 m-0" href="#">
          <div className="bg-gradient-primary rounded-3 p-2 d-flex align-items-center justify-content-center">
            <Users size={20} className="text-white" />
          </div>
          <span className="fs-5 fw-bold text-gradient">StaffSphere</span>
        </a>
        
        <div className="d-flex align-items-center gap-3 ms-auto">
          <span className="d-none d-sm-inline text-muted small">Employee Hub</span>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
