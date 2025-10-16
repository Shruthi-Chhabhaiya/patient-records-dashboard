import React, { useState } from 'react';

const AddPatientForm = ({ onAddPatient, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    contact: '',
    gender: '',
    bloodGroup: '',
    address: '',
    diagnosis: '',
    lastVisit: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddPatient(formData);
    setFormData({
      name: '',
      age: '',
      contact: '',
      gender: '',
      bloodGroup: '',
      address: '',
      diagnosis: '',
      lastVisit: ''
    });
  };

  return (
    <div className="form-container">
      <h3>Add New Patient</h3>
      <form onSubmit={handleSubmit} className="patient-form">
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Contact:</label>
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Gender:</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Blood Group:</label>
          <input
            type="text"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="2"
          />
        </div>
        <div className="form-group">
          <label>Diagnosis:</label>
          <input
            type="text"
            name="diagnosis"
            value={formData.diagnosis}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Last Visit:</label>
          <input
            type="date"
            name="lastVisit"
            value={formData.lastVisit}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="submit-btn">Add Patient</button>
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddPatientForm;
