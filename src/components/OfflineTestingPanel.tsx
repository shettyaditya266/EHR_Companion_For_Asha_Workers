import React from 'react';
import { useOffline } from '../contexts/OfflineContext';
import { useLanguage } from '../contexts/LanguageContext';

export function OfflineTestingPanel() {
  const { isOnline, syncStatus, pendingOperations, sync } = useOffline();
  const { t } = useLanguage();

  const simulateOffline = () => {
    // Simulate going offline by dispatching offline event
    window.dispatchEvent(new Event('offline'));
  };

  const simulateOnline = () => {
    // Simulate going online by dispatching online event
    window.dispatchEvent(new Event('online'));
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border p-4 max-w-sm z-50">
      <h3 className="font-semibold text-sm mb-3 text-gray-800">🧪 Offline Testing</h3>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span>Status:</span>
          <span className={`font-medium ${isOnline ? 'text-green-600' : 'text-orange-600'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span>Pending:</span>
          <span className="font-medium text-blue-600">{pendingOperations}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span>Sync:</span>
          <span className={`font-medium ${
            syncStatus === 'syncing' ? 'text-blue-600' :
            syncStatus === 'error' ? 'text-red-600' : 'text-gray-600'
          }`}>
            {syncStatus}
          </span>
        </div>
        
        <div className="border-t pt-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={simulateOffline}
              disabled={!isOnline}
              className="px-3 py-1 bg-orange-500 text-white rounded text-xs hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go Offline
            </button>
            <button
              onClick={simulateOnline}
              disabled={isOnline}
              className="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go Online
            </button>
          </div>
          
          {pendingOperations > 0 && isOnline && (
            <button
              onClick={sync}
              disabled={syncStatus === 'syncing'}
              className="w-full px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 disabled:opacity-50"
            >
              {syncStatus === 'syncing' ? 'Syncing...' : 'Force Sync'}
            </button>
          )}
        </div>
        
        <div className="text-xs text-gray-500 border-t pt-2">
          <p>💡 Try adding patients/visits while offline!</p>
        </div>
      </div>
    </div>
  );
}
