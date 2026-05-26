import React, { useState, useEffect } from 'react';
import { UserPlus, UserCheck, X } from 'lucide-react';

const EmployeeModal = ({ isOpen, onClose, onSave, employee }) => {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        firstname: employee.firstname || '',
        lastname: employee.lastname || '',
        email: employee.email || ''
      });
    } else {
      setFormData({
        firstname: '',
        lastname: '',
        email: ''
      });
    }
    setErrors({});
  }, [employee, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstname.trim()) {
      newErrors.firstname = 'First name is required';
    }
    if (!formData.lastname.trim()) {
      newErrors.lastname = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const dataToSave = employee ? { ...employee, ...formData } : formData;
      onSave(dataToSave);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(4px)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content modal-content-custom glass-panel border-0 animate-fade-in">
          
          {/* Header */}
          <div className="modal-header border-0 pb-0 px-4 pt-4 d-flex justify-content-between align-items-center">
            <h5 className="modal-title d-flex align-items-center gap-2">
              <div className="bg-gradient-primary rounded-3 p-2 d-flex align-items-center justify-content-center text-white">
                {employee ? <UserCheck size={18} /> : <UserPlus size={18} />}
              </div>
              <span className="fw-bold">{employee ? 'Modify Profile' : 'Register Colleague'}</span>
            </h5>
            <button type="button" className="btn-close d-none" onClick={onClose}></button>
            <button onClick={onClose} className="theme-toggle-btn border-0 shadow-none m-0" style={{ width: '32px', height: '32px' }}>
              <X size={16} />
            </button>
          </div>
          
          {/* Body */}
          <form onSubmit={handleSubmit}>
            <div className="modal-body px-4 py-3">
              {/* First Name */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">First Name</label>
                <input 
                  type="text" 
                  name="firstname" 
                  value={formData.firstname}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.firstname ? 'is-invalid' : ''}`}
                  placeholder="e.g. Charlotte"
                  autoFocus
                />
                {errors.firstname && <div className="invalid-feedback">{errors.firstname}</div>}
              </div>

              {/* Last Name */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Last Name</label>
                <input 
                  type="text" 
                  name="lastname" 
                  value={formData.lastname}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.lastname ? 'is-invalid' : ''}`}
                  placeholder="e.g. Miller"
                />
                {errors.lastname && <div className="invalid-feedback">{errors.lastname}</div>}
              </div>

              {/* Email Address */}
              <div className="mb-2">
                <label className="form-label small fw-semibold text-muted">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="e.g. charlotte.miller@staff.com"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer border-0 px-4 pb-4 pt-0 gap-2 justify-content-end">
              <button type="button" className="btn btn-premium-outline" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-premium">{employee ? 'Save Changes' : 'Add Employee'}</button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
