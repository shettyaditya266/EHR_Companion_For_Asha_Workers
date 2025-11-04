import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';
import { useOffline } from '../contexts/OfflineContext';
import { toast } from 'sonner';

export function ScheduleView() {
  const { t } = useLanguage();
  const { executeOfflineOperation, isOnline } = useOffline();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const todaySchedules = useQuery(api.schedules.getTodaySchedules);

  const startDate = new Date(selectedDate);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(selectedDate);
  endDate.setHours(23, 59, 59, 999);

  const schedules = useQuery(api.schedules.getSchedules, {
    startDate: startDate.getTime(),
    endDate: endDate.getTime(),
  });

  const handleStatusUpdate = async (scheduleId: string, status: any) => {
    try {
      await executeOfflineOperation('updateSchedule', { scheduleId, status });
      toast.success(isOnline ? 'Schedule updated successfully' : 'Update saved offline - will sync when online');
    } catch (error) {
      console.error('Error updating schedule:', error);
      toast.error('Failed to update schedule');
    }
  };

  const AddScheduleForm = () => {
    const [formData, setFormData] = useState({
      scheduleId: '',
      patientId: '',
      scheduledDate: selectedDate,
      scheduledTime: '',
      type: 'patient_visit' as any,
      title: '',
      description: '',
      location: '',
    });

    const generateScheduleId = () => {
      const timestamp = Date.now().toString().slice(-6);
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      return `S${timestamp}${random}`;
    };

    React.useEffect(() => {
      setFormData(prev => ({ ...prev, scheduleId: generateScheduleId() }));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        await executeOfflineOperation('createSchedule', {
          ...formData,
          scheduledDate: new Date(formData.scheduledDate).getTime(),
          patientId: formData.patientId || undefined,
          description: formData.description || undefined,
        });
        toast.success(isOnline ? 'Schedule created successfully' : 'Schedule saved offline - will sync when online');
        setShowAddForm(false);
      } catch (error) {
        console.error('Error creating schedule:', error);
        toast.error('Failed to create schedule');
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{t('schedule.new')}</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('schedule.title')} *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="patient_visit">{t('scheduleType.patient_visit')}</option>
                <option value="vaccination_drive">{t('scheduleType.vaccination_drive')}</option>
                <option value="health_camp">{t('scheduleType.health_camp')}</option>
                <option value="training">{t('scheduleType.training')}</option>
                <option value="meeting">{t('scheduleType.meeting')}</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('schedule.date')} *
                </label>
                <input
                  type="date"
                  required
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('schedule.time')} *
                </label>
                <input
                  type="time"
                  required
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('schedule.location')} *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('schedule.description')}
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {t('schedule.save')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-semibold">{t('nav.schedule')}</h2>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            {t('schedule.new')}
          </button>
        </div>

        <div className="mt-4">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="p-6">
        {/* Today's Schedule */}
        {selectedDate === new Date().toISOString().split('T')[0] && todaySchedules && todaySchedules.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-blue-600">{t('schedule.today')}</h3>
            <div className="space-y-3">
              {todaySchedules.map((schedule) => (
                <div key={schedule._id} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{schedule.title}</h4>
                      <p className="text-sm text-gray-600">
                        {schedule.scheduledTime} • {schedule.location}
                      </p>
                      {(schedule as any).patient && (
                        <p className="text-sm text-blue-600">Patient: {(schedule as any).patient.name}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {schedule.status === 'scheduled' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(schedule.scheduleId, 'completed')}
                            className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(schedule.scheduleId, 'cancelled')}
                            className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Date Schedule */}
        {schedules === undefined ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : schedules.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No schedules for {new Date(selectedDate).toLocaleDateString()}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              {selectedDate === new Date().toISOString().split('T')[0] 
                ? t('schedule.today') 
                : new Date(selectedDate).toLocaleDateString()}
            </h3>
            {schedules.map((schedule) => (
              <div key={schedule._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-lg">{schedule.title}</h4>
                    <p className="text-sm text-gray-600">
                      {schedule.scheduledTime} • {schedule.location}
                    </p>
                    {(schedule as any).patient && (
                      <p className="text-sm text-blue-600">Patient: {(schedule as any).patient.name}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    schedule.status === 'completed' ? 'bg-green-100 text-green-800' :
                    schedule.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    schedule.status === 'rescheduled' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {schedule.status}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mb-3">
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    schedule.type === 'patient_visit' ? 'bg-blue-100 text-blue-800' :
                    schedule.type === 'vaccination_drive' ? 'bg-green-100 text-green-800' :
                    schedule.type === 'health_camp' ? 'bg-purple-100 text-purple-800' :
                    schedule.type === 'training' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {t('scheduleType.' + schedule.type)}
                  </span>
                </div>

                {schedule.description && (
                  <p className="text-sm text-gray-600 mb-3">{schedule.description}</p>
                )}

                <div className="flex gap-2">
                  {schedule.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(schedule.scheduleId, 'completed')}
                        className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(schedule.scheduleId, 'cancelled')}
                        className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  <button className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddForm && <AddScheduleForm />}
    </div>
  );
}
