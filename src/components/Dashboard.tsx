import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';
import { useOffline } from '../contexts/OfflineContext';
import { PatientList } from './PatientList';
import { VisitList } from './VisitList';
import { ScheduleView } from './ScheduleView';
import { AddPatientForm } from './AddPatientForm';
import { AddVisitForm } from './AddVisitForm';
import { OfflineTestingPanel } from './OfflineTestingPanel';

interface DashboardProps {
  userProfile: any;
}

export function Dashboard({ userProfile }: DashboardProps) {
  const { t } = useLanguage();
  const { isOnline, syncStatus, pendingOperations, sync } = useOffline();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showAddVisit, setShowAddVisit] = useState(false);

  const todaySchedules = useQuery(api.schedules.getTodaySchedules);
  const recentVisits = useQuery(api.visits.getRecentVisits, { limit: 5 });
  const visitStats = useQuery(api.visits.getVisitStats, {});

  const tabs = [
    { id: 'dashboard', label: t('dashboard.welcome'), icon: '🏠' },
    { id: 'patients', label: t('nav.patients'), icon: '👥' },
    { id: 'visits', label: t('nav.visits'), icon: '🏥' },
    { id: 'schedule', label: t('nav.schedule'), icon: '📅' },
    { id: 'reports', label: t('nav.reports'), icon: '📊' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return <PatientList onAddPatient={() => setShowAddPatient(true)} />;
      case 'visits':
        return <VisitList onAddVisit={() => setShowAddVisit(true)} />;
      case 'schedule':
        return <ScheduleView />;
      case 'reports':
        return <ReportsView />;
      default:
        return <DashboardHome />;
    }
  };

  const DashboardHome = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          {t('dashboard.welcome')}, {userProfile.name}!
        </h1>
        <p className="opacity-90">
          {t('role.' + userProfile.role)} • {userProfile.area}
        </p>
      </div>

      {/* Status Bar */}
      <div className={`rounded-lg p-4 shadow-sm border ${!isOnline ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${isOnline ? 'text-green-600' : 'text-orange-600'}`}>
              <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
              <span className="font-medium">
                {isOnline ? t('common.online') : t('common.offline')}
              </span>
            </div>
            {pendingOperations > 0 && (
              <div className="text-sm text-gray-600 bg-yellow-100 px-2 py-1 rounded-full">
                {pendingOperations} {t('common.pendingOperations')}
              </div>
            )}
            {syncStatus === 'syncing' && (
              <div className="text-sm text-blue-600 flex items-center gap-1">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                {t('common.syncing')}
              </div>
            )}
          </div>
          {pendingOperations > 0 && isOnline && (
            <button
              onClick={sync}
              disabled={syncStatus === 'syncing'}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {syncStatus === 'syncing' ? t('common.syncing') : t('common.sync')}
            </button>
          )}
        </div>
        {!isOnline && (
          <div className="mt-2 text-sm text-orange-700">
            📱 You can continue working offline. Data will be saved locally and synced when you're back online.
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('dashboard.todaySchedule')}</p>
              <p className="text-2xl font-bold text-blue-600">
                {todaySchedules?.length || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              📅
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('dashboard.recentVisits')}</p>
              <p className="text-2xl font-bold text-green-600">
                {visitStats?.totalVisits || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              🏥
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Referrals</p>
              <p className="text-2xl font-bold text-orange-600">
                {visitStats?.referrals || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              🚑
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">{t('dashboard.quickActions')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => setShowAddPatient(true)}
            className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-2">
              <span className="text-white text-xl">👤</span>
            </div>
            <span className="text-sm font-medium">{t('patients.add')}</span>
          </button>

          <button
            onClick={() => setShowAddVisit(true)}
            className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-2">
              <span className="text-white text-xl">🏥</span>
            </div>
            <span className="text-sm font-medium">{t('visits.new')}</span>
          </button>

          <button
            onClick={() => setActiveTab('schedule')}
            className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-2">
              <span className="text-white text-xl">📅</span>
            </div>
            <span className="text-sm font-medium">{t('schedule.new')}</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className="flex flex-col items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
          >
            <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-2">
              <span className="text-white text-xl">📊</span>
            </div>
            <span className="text-sm font-medium">{t('nav.reports')}</span>
          </button>
        </div>
      </div>

      {/* Today's Schedule */}
      {todaySchedules && todaySchedules.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">{t('dashboard.todaySchedule')}</h3>
          <div className="space-y-3">
            {todaySchedules.slice(0, 3).map((schedule) => (
              <div key={schedule._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{schedule.title}</p>
                  <p className="text-sm text-gray-600">
                    {schedule.scheduledTime} • {schedule.location}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  schedule.status === 'completed' ? 'bg-green-100 text-green-800' :
                  schedule.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {schedule.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Visits */}
      {recentVisits && recentVisits.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">{t('dashboard.recentVisits')}</h3>
          <div className="space-y-3">
            {recentVisits.slice(0, 3).map((visit) => (
              <div key={visit._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{visit.patient?.name}</p>
                  <p className="text-sm text-gray-600">
                    {t('visitType.' + visit.visitType)} • {new Date(visit.visitDate).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm text-gray-500">
                  {visit.diagnosis || 'No diagnosis'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const ReportsView = () => (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">{t('nav.reports')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Visit Statistics</h3>
          {visitStats && (
            <div className="space-y-2">
              <p>Total Visits: {visitStats.totalVisits}</p>
              <p>Referrals: {visitStats.referrals}</p>
              <p>Follow-ups: {visitStats.followUps}</p>
            </div>
          )}
        </div>
        <div className="p-4 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-2">Visit Types</h3>
          {visitStats?.visitTypes && (
            <div className="space-y-2">
              {Object.entries(visitStats.visitTypes).map(([type, count]) => (
                <p key={type}>{t('visitType.' + type)}: {count}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Sidebar Navigation */}
      <div className="lg:w-64 bg-white rounded-lg shadow-sm border p-4">
        <nav className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {renderContent()}
      </div>

      {/* Modals */}
      {showAddPatient && (
        <AddPatientForm onClose={() => setShowAddPatient(false)} />
      )}
      
      {showAddVisit && (
        <AddVisitForm onClose={() => setShowAddVisit(false)} />
      )}

      {/* Offline Testing Panel - Only show in development */}
      {process.env.NODE_ENV === 'development' && <OfflineTestingPanel />}
    </div>
  );
}
