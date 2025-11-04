import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';

interface PatientListProps {
  onAddPatient: () => void;
}

export function PatientList({ onAddPatient }: PatientListProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');

  const patients = useQuery(api.patients.getPatients, { 
    village: selectedVillage || undefined,
    limit: 50 
  });

  const searchResults = useQuery(
    api.patients.searchPatients,
    searchTerm.length > 2 ? { 
      searchTerm, 
      village: selectedVillage || undefined 
    } : "skip"
  );

  const displayPatients = searchTerm.length > 2 ? searchResults : patients;

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-semibold">{t('nav.patients')}</h2>
          <button
            onClick={onAddPatient}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('patients.add')}
          </button>
        </div>

        {/* Search and Filters */}
        <div className="mt-4 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder={t('patients.search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="sm:w-48">
            <select
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{t('patients.village')} - All</option>
              {/* Add village options dynamically */}
            </select>
          </div>
        </div>
      </div>

      <div className="p-6">
        {displayPatients === undefined ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : displayPatients.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No patients found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayPatients.map((patient) => (
              <div key={patient._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{patient.name}</h3>
                    <p className="text-sm text-gray-600">ID: {patient.patientId}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    patient.gender === 'male' ? 'bg-blue-100 text-blue-800' :
                    patient.gender === 'female' ? 'bg-pink-100 text-pink-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {t('gender.' + patient.gender)}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Age:</span>
                    <span>{patient.age} years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">{t('patients.village')}:</span>
                    <span>{patient.village}</span>
                  </div>
                  {patient.phoneNumber && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{t('patients.phone')}:</span>
                      <span>{patient.phoneNumber}</span>
                    </div>
                  )}
                  {patient.bloodGroup && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{t('patients.bloodGroup')}:</span>
                      <span>{patient.bloodGroup}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                    {t('patients.view')}
                  </button>
                  <button className="flex-1 bg-gray-600 text-white py-2 px-3 rounded text-sm hover:bg-gray-700 transition-colors">
                    {t('patients.edit')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
