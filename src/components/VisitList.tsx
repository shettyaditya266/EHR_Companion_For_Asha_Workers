import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';

interface VisitListProps {
  onAddVisit: () => void;
}

export function VisitList({ onAddVisit }: VisitListProps) {
  const { t } = useLanguage();
  const [selectedPatient, setSelectedPatient] = useState('');
  
  const recentVisits = useQuery(api.visits.getRecentVisits, { limit: 20 });
  const patients = useQuery(api.patients.getPatients, { limit: 100 });

  const filteredVisits = selectedPatient 
    ? recentVisits?.filter(visit => visit.patientId === selectedPatient)
    : recentVisits;

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-semibold">{t('nav.visits')}</h2>
          <button
            onClick={onAddVisit}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            {t('visits.new')}
          </button>
        </div>

        {/* Filter */}
        <div className="mt-4">
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Patients</option>
            {patients?.map((patient) => (
              <option key={patient._id} value={patient.patientId}>
                {patient.name} ({patient.patientId})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-6">
        {filteredVisits === undefined ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredVisits.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No visits found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredVisits.map((visit) => (
              <div key={visit._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{visit.patient?.name}</h3>
                    <p className="text-sm text-gray-600">
                      {visit.patient?.patientId} • {new Date(visit.visitDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    visit.visitType === 'emergency' ? 'bg-red-100 text-red-800' :
                    visit.visitType === 'routine_checkup' ? 'bg-blue-100 text-blue-800' :
                    visit.visitType === 'follow_up' ? 'bg-yellow-100 text-yellow-800' :
                    visit.visitType === 'vaccination' ? 'bg-green-100 text-green-800' :
                    visit.visitType === 'antenatal' ? 'bg-pink-100 text-pink-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {t('visitType.' + visit.visitType)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  {visit.symptoms && visit.symptoms.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700">Symptoms:</span>
                      <div className="mt-1">
                        {visit.symptoms.slice(0, 3).map((symptom, index) => (
                          <span key={index} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs mr-1 mb-1">
                            {symptom}
                          </span>
                        ))}
                        {visit.symptoms.length > 3 && (
                          <span className="text-gray-500 text-xs">+{visit.symptoms.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  )}

                  {visit.vitals && (
                    <div>
                      <span className="font-medium text-gray-700">Vitals:</span>
                      <div className="mt-1 space-y-1">
                        {visit.vitals.temperature && (
                          <div className="text-xs">Temp: {visit.vitals.temperature}°F</div>
                        )}
                        {visit.vitals.bloodPressure && (
                          <div className="text-xs">BP: {visit.vitals.bloodPressure}</div>
                        )}
                        {visit.vitals.pulse && (
                          <div className="text-xs">Pulse: {visit.vitals.pulse} bpm</div>
                        )}
                      </div>
                    </div>
                  )}

                  {visit.diagnosis && (
                    <div>
                      <span className="font-medium text-gray-700">Diagnosis:</span>
                      <p className="mt-1 text-xs text-gray-600 line-clamp-2">{visit.diagnosis}</p>
                    </div>
                  )}

                  {visit.medications && visit.medications.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700">Medications:</span>
                      <div className="mt-1">
                        {visit.medications.slice(0, 2).map((med, index) => (
                          <div key={index} className="text-xs text-gray-600">
                            {med.name} - {med.dosage}
                          </div>
                        ))}
                        {visit.medications.length > 2 && (
                          <span className="text-gray-500 text-xs">+{visit.medications.length - 2} more</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {visit.referral && (
                  <div className="mt-3 p-2 bg-orange-50 rounded border-l-4 border-orange-400">
                    <div className="flex items-center gap-2">
                      <span className="text-orange-800 font-medium text-sm">Referral:</span>
                      <span className="text-orange-700 text-sm">{visit.referral.facility}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        visit.referral.urgency === 'high' ? 'bg-red-100 text-red-800' :
                        visit.referral.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {visit.referral.urgency} priority
                      </span>
                    </div>
                  </div>
                )}

                {visit.followUpDate && (
                  <div className="mt-3 text-sm">
                    <span className="font-medium text-gray-700">Follow-up:</span>
                    <span className="ml-2 text-blue-600">
                      {new Date(visit.followUpDate).toLocaleDateString()}
                    </span>
                  </div>
                )}

                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                    View Details
                  </button>
                  <button className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors">
                    Edit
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
