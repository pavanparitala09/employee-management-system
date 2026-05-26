import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import EmployeeList from './components/EmployeeList';
import EmployeeModal from './components/EmployeeModal';
import employeeService from './api/employeeService';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [dbConnected, setDbConnected] = useState(false);
  const [theme, setTheme] = useState('light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  
  // Toast notifications state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Load initial theme and fetch data
  useEffect(() => {
    // Check local storage or prefers-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    fetchEmployees();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const showNotification = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  const fetchEmployees = async () => {
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setDbConnected(true);
    } catch (error) {
      console.error('Could not load employees from API:', error);
      setDbConnected(false);
      showNotification('Unable to connect to database/server. Running in offline view.', 'danger');
    }
  };

  const handleSaveEmployee = async (employeeData) => {
    try {
      if (employeeData.id) {
        // Update employee
        const updated = await employeeService.updateEmployee(employeeData.id, {
          firstname: employeeData.firstname,
          lastname: employeeData.lastname,
          email: employeeData.email
        });
        setEmployees(prev => prev.map(emp => emp.id === updated.id ? updated : emp));
        showNotification(`Colleague ${updated.firstname} updated successfully!`, 'success');
      } else {
        // Create employee (Generate id locally or backend handles it. In this case, backend takes DtoEmployee, let's auto-generate a unique ID for request)
        const nextId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
        const newEmp = await employeeService.createEmployee({
          id: nextId,
          firstname: employeeData.firstname,
          lastname: employeeData.lastname,
          email: employeeData.email
        });
        setEmployees(prev => [...prev, newEmp]);
        showNotification(`Colleague ${newEmp.firstname} registered successfully!`, 'success');
      }
      setIsModalOpen(false);
      setSelectedEmployee(null);
    } catch (error) {
      showNotification('Failed to save employee. Check server connection.', 'danger');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this colleague from the directory?')) {
      try {
        await employeeService.deleteEmployee(id);
        setEmployees(prev => prev.filter(emp => emp.id !== id));
        showNotification('Colleague removed from directory.', 'warning');
      } catch (error) {
        showNotification('Failed to delete colleague. Server error.', 'danger');
      }
    }
  };

  const handleEditClick = (employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };

  return (
    <div className="container-lg px-0 pb-5" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Toast Notification */}
      {toast.show && (
        <div 
          className="position-fixed top-0 end-0 p-4" 
          style={{ zIndex: 1080 }}
        >
          <div 
            className={`glass-panel d-flex align-items-center gap-3 px-4 py-3 border-0 animate-fade-in bg-${toast.type} bg-opacity-10`}
            style={{ 
              boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
              borderLeft: `5px solid var(--${toast.type}-color) !important`
            }}
          >
            <div className={`text-${toast.type}`}>
              {toast.type === 'success' && <CheckCircle size={20} />}
              {toast.type === 'danger' && <AlertCircle size={20} />}
              {toast.type === 'warning' && <AlertCircle size={20} />}
              {toast.type === 'info' && <Info size={20} />}
            </div>
            <div>
              <span className="fw-semibold text-heading small">{toast.message}</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content Area */}
      <main className="container-fluid px-3 flex-grow-1">
        <div className="text-center py-4 mb-3">
          <span className="badge bg-gradient-primary bg-opacity-10 text-gradient px-3 py-2 rounded-pill fw-semibold small mb-2">StaffSphere Console</span>
          <h1 className="display-5 fw-bold text-heading tracking-tight mb-2">
            Company HR Directory
          </h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            Seamlessly view, register, edit, and organize staff details with local persistence.
          </p>
        </div>

        {/* Dashboard Statistics */}
        <DashboardStats 
          totalEmployees={employees.length} 
          dbConnected={dbConnected} 
        />

        {/* Colleagues Directory List */}
        <EmployeeList 
          employees={employees}
          onEdit={handleEditClick}
          onDelete={handleDeleteEmployee}
          onAddClick={handleAddClick}
        />
      </main>

      {/* Modal Dialog */}
      <EmployeeModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEmployee}
        employee={selectedEmployee}
      />
    </div>
  );
};

export default App;
