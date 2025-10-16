import React, { useState, useEffect } from 'react';
import PatientCard from '../components/PatientCard';
import PatientModal from '../components/PatientModal';
import SearchBar from '../components/SearchBar';
import AddPatientForm from '../components/AddPatientForm';
import patientsData from '../data/mockPatients.json';
import '../styles/Patients.css';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    const filtered = patients.filter(patient =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchQuery, patients]);

  const fetchPatients = () => {
    setIsLoading(true);
    try {
      setTimeout(() => {
        setPatients(patientsData);
        setFilteredPatients(patientsData);
        setIsLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to load patient data');
      setIsLoading(false);
    }
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
  };

  const handleCloseModal = () => {
    setSelectedPatient(null);
  };

  const handleAddPatient = (newPatient) => {
    const patientWithId = {
      ...newPatient,
      id: patients.length + 1
    };
    setPatients(prev => [...prev, patientWithId]);
    setShowAddForm(false);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading patient records...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchPatients} className="retry-btn">Retry</button>
      </div>
    );
  }

  return (
    <div className="patients-container">
      <div className="patients-header">
        <h2>Patient Records</h2>
        <button 
          className="add-patient-btn" 
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : '+ Add New Patient'}
        </button>
      </div>

      {showAddForm && (
        <AddPatientForm 
          onAddPatient={handleAddPatient}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="patients-count">
        Showing {filteredPatients.length} of {patients.length} patients
      </div>

      <div className="patients-grid">
        {filteredPatients.length > 0 ? (
          filteredPatients.map(patient => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onViewDetails={handleViewDetails}
            />
          ))
        ) : (
          <p className="no-results">No patients found matching your search</p>
        )}
      </div>

      {selectedPatient && (
        <PatientModal
          patient={selectedPatient}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Patients;
