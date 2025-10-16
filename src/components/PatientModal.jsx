import React from 'react';
import '../styles/PatientModal.css';

const PatientModal = ({ patient, onClose }) => {
  if (!patient) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="modal-header">
          <div className="modal-avatar">
            {patient.name.charAt(0).toUpperCase()}
          </div>
          <h2>{patient.name}</h2>
        </div>
        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-key">Patient ID:</span>
            <span className="detail-value">#{patient.id}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Age:</span>
            <span className="detail-value">{patient.age} years</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Gender:</span>
            <span className="detail-value">{patient.gender}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Contact:</span>
            <span className="detail-value">{patient.contact}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Blood Group:</span>
            <span className="detail-value">{patient.bloodGroup}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Address:</span>
            <span className="detail-value">{patient.address}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Diagnosis:</span>
            <span className="detail-value">{patient.diagnosis}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Last Visit:</span>
            <span className="detail-value">{patient.lastVisit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientModal;
