import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus, Mail } from 'lucide-react';

const EmployeeList = ({ employees, onEdit, onDelete, onAddClick }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEmployees = employees.filter(emp => {
    const fullName = `${emp.firstname} ${emp.lastname}`.toLowerCase();
    const email = (emp.email || '').toLowerCase();
    const query = searchQuery.toLowerCase();
    return fullName.includes(query) || email.includes(query);
  });

  return (
    <div className="glass-panel p-4 border-0 mx-2 mb-5 animate-fade-in" style={{ animationDelay: '0.4s' }}>
      
      {/* Table Header Controls */}
      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
        <div>
          <h3 className="h4 mb-1">Colleague Directory</h3>
          <p className="text-muted small">View, update, and manage company employee credentials.</p>
        </div>
        
        <button className="btn btn-premium d-flex align-items-center gap-2 align-self-start align-self-sm-center" onClick={onAddClick}>
          <Plus size={18} />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="position-relative mb-4">
        <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
          <Search size={18} />
        </div>
        <input 
          type="text" 
          placeholder="Search by name or email address..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="form-control form-control-custom ps-5 w-100"
          style={{ maxWidth: '400px' }}
        />
      </div>

      {/* Table Responsive Container */}
      <div className="table-responsive table-responsive-custom">
        {filteredEmployees.length > 0 ? (
          <table className="table table-custom">
            <thead>
              <tr>
                <th scope="col" style={{ width: '80px' }}>ID</th>
                <th scope="col">First Name</th>
                <th scope="col">Last Name</th>
                <th scope="col">Email Address</th>
                <th scope="col" className="text-center" style={{ width: '120px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="align-middle">
                  <td className="fw-semibold">#{emp.id}</td>
                  <td className="fw-medium text-heading">{emp.firstname}</td>
                  <td className="fw-medium text-heading">{emp.lastname}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Mail size={14} className="text-muted" />
                      <span>{emp.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      {/* Edit Button */}
                      <button 
                        onClick={() => onEdit(emp)}
                        className="theme-toggle-btn border-0 shadow-none hover-scale"
                        style={{ width: '34px', height: '34px' }}
                        title="Edit Details"
                      >
                        <Edit size={14} className="text-primary" />
                      </button>
                      {/* Delete Button */}
                      <button 
                        onClick={() => onDelete(emp.id)}
                        className="theme-toggle-btn border-0 shadow-none hover-scale"
                        style={{ width: '34px', height: '34px' }}
                        title="Delete Colleague"
                      >
                        <Trash2 size={14} className="text-danger" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-5">
            <div className="text-muted fs-5 mb-2">No colleagues found</div>
            <p className="text-muted small">Try adjusting your keywords or register a new colleague above.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default EmployeeList;
