import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOffline } from '../contexts/OfflineContext';
import { toast } from 'sonner';

export function ProfileSetup() {
  const { t, setLanguage } = useLanguage();
  const { executeOfflineOperation, isOnline } = useOffline();
  
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    area: '',
    role: 'asha' as 'asha' | 'phc_staff' | 'admin',
    language: 'en',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLanguageChange = (newLanguage: string) => {
    setFormData({ ...formData, language: newLanguage });
    setLanguage(newLanguage as any);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await executeOfflineOperation('createProfile', formData);
      toast.success(isOnline ? t('common.success') : 'Profile saved offline - will sync when online');
    } catch (error) {
      console.error('Profile creation error:', error);
      toast.error(t('common.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-rose-400 via-purple-400 to-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-3">{t('profile.setup')}</h2>
          <p className="text-slate-600">{t('app.description')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t('profile.name')} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-slate-50 hover:bg-white"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t('profile.phone')} <span className="text-rose-400">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-slate-50 hover:bg-white"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t('profile.area')} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-slate-50 hover:bg-white"
              placeholder="Enter your area or village"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t('profile.role')} <span className="text-rose-400">*</span>
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-slate-50 hover:bg-white"
            >
              <option value="asha">{t('role.asha')}</option>
              <option value="phc_staff">{t('role.phc_staff')}</option>
              <option value="admin">{t('role.admin')}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t('profile.language')} <span className="text-rose-400">*</span>
            </label>
            <select
              value={formData.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-slate-50 hover:bg-white"
            >
              <option value="en">{t('language.english')}</option>
              <option value="hi">{t('language.hindi')}</option>
              <option value="kn">{t('language.kannada')}</option>
              <option value="ta">{t('language.tamil')}</option>
              <option value="bn">{t('language.bengali')}</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 text-white py-4 px-6 rounded-xl font-semibold hover:from-rose-500 hover:via-purple-500 hover:to-indigo-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {isSubmitting ? t('common.loading') : t('profile.save')}
          </button>
        </form>
      </div>
    </div>
  );
}
