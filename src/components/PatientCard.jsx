import React from 'react';
import '../styles/PatientCard.css';

const PatientCard = ({ patient, onViewDetails }) => {
  return (
    <div className="patient-card">
      <div className="patient-avatar">
        {patient.name.charAt(0).toUpperCase()}
      </div>
      <div className="patient-info">
        <h3 className="patient-name">{patient.name}</h3>
        <p className="patient-detail">
          <span className="detail-label">Age:</span> {patient.age}
        </p>
        <p className="patient-detail">
          <span className="detail-label">Contact:</span> {patient.contact}
        </p>
      </div>
      <button 
        className="view-details-btn" 
        onClick={() => onViewDetails(patient)}
      >
        View Details
      </button>
    </div>
  );
};

export default PatientCard;
