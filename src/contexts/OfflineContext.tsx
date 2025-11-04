import React, { createContext, useContext, useState, useEffect } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

interface PendingOperation {
  id: string;
  type: 'createPatient' | 'createVisit' | 'createSchedule' | 'updateSchedule' | 'createProfile';
  data: any;
  timestamp: number;
  retries: number;
}

interface OfflineContextType {
  isOnline: boolean;
  syncStatus: 'idle' | 'syncing' | 'error';
  pendingOperations: number;
  sync: () => Promise<void>;
  queueOperation: (type: PendingOperation['type'], data: any) => Promise<string>;
  executeOfflineOperation: (type: PendingOperation['type'], data: any) => Promise<any>;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export function OfflineProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'error'>('idle');
  const [pendingOperations, setPendingOperations] = useState(0);
  const [operations, setOperations] = useState<PendingOperation[]>([]);

  // Convex mutations for syncing
  const createPatient = useMutation(api.patients.createPatient);
  const createVisit = useMutation(api.visits.createVisit);
  const createSchedule = useMutation(api.schedules.createSchedule);
  const updateScheduleStatus = useMutation(api.schedules.updateScheduleStatus);
  const createProfile = useMutation(api.userProfiles.createUserProfile);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Back online! Syncing data...');
    };
    const handleOffline = () => {
      setIsOnline(false);
      toast.info('You are now offline. Data will be saved locally and synced when online.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load pending operations from localStorage
  useEffect(() => {
    const loadPendingOperations = () => {
      try {
        const pending = localStorage.getItem('ehr-pending-operations');
        if (pending) {
          const ops = JSON.parse(pending);
          setOperations(ops);
          setPendingOperations(ops.length);
        }
      } catch (error) {
        console.error('Error loading pending operations:', error);
      }
    };

    loadPendingOperations();
  }, []);

  // Save operations to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('ehr-pending-operations', JSON.stringify(operations));
      setPendingOperations(operations.length);
    } catch (error) {
      console.error('Error saving pending operations:', error);
    }
  }, [operations]);

  // Auto-sync when coming online
  useEffect(() => {
    if (isOnline && operations.length > 0 && syncStatus === 'idle') {
      // Delay sync slightly to ensure connection is stable
      const timer = setTimeout(() => {
        sync();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, operations.length, syncStatus]);

  const queueOperation = async (type: PendingOperation['type'], data: any): Promise<string> => {
    const operation: PendingOperation = {
      id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      data,
      timestamp: Date.now(),
      retries: 0
    };

    setOperations(prev => [...prev, operation]);
    
    // If online, try to sync immediately
    if (isOnline) {
      setTimeout(() => sync(), 100);
    } else {
      toast.info('Operation saved offline. Will sync when connection is restored.');
    }

    return operation.id;
  };

  const executeOfflineOperation = async (type: PendingOperation['type'], data: any): Promise<any> => {
    if (isOnline) {
      // If online, execute directly
      try {
        return await executeMutation(type, data);
      } catch (error) {
        // If direct execution fails, queue it
        console.warn('Direct execution failed, queuing operation:', error);
        return await queueOperation(type, data);
      }
    } else {
      // If offline, queue the operation
      return await queueOperation(type, data);
    }
  };

  const executeMutation = async (type: PendingOperation['type'], data: any) => {
    switch (type) {
      case 'createPatient':
        return await createPatient(data);
      case 'createVisit':
        return await createVisit(data);
      case 'createSchedule':
        return await createSchedule(data);
      case 'updateSchedule':
        return await updateScheduleStatus(data);
      case 'createProfile':
        return await createProfile(data);
      default:
        throw new Error(`Unknown operation type: ${type}`);
    }
  };

  const sync = async () => {
    if (!isOnline || syncStatus === 'syncing' || operations.length === 0) return;

    setSyncStatus('syncing');
    
    try {
      const successfulOperations: string[] = [];
      const failedOperations: PendingOperation[] = [];

      for (const operation of operations) {
        try {
          await executeMutation(operation.type, operation.data);
          successfulOperations.push(operation.id);
          console.log(`Successfully synced operation: ${operation.type}`);
        } catch (error) {
          console.error(`Failed to sync operation ${operation.type}:`, error);
          
          // Increment retry count
          const updatedOperation = { ...operation, retries: operation.retries + 1 };
          
          // If we've retried too many times, remove the operation
          if (updatedOperation.retries < 3) {
            failedOperations.push(updatedOperation);
          } else {
            console.error(`Operation ${operation.type} failed after 3 retries, removing from queue`);
            toast.error(`Failed to sync ${operation.type} after multiple attempts`);
          }
        }
      }

      // Update operations list - keep only failed operations that haven't exceeded retry limit
      setOperations(failedOperations);
      
      setSyncStatus('idle');
      
      if (successfulOperations.length > 0) {
        toast.success(`Successfully synced ${successfulOperations.length} operation(s)`);
      }
      
      if (failedOperations.length > 0) {
        toast.warning(`${failedOperations.length} operation(s) will be retried later`);
        setSyncStatus('error');
        // Reset to idle after a delay
        setTimeout(() => setSyncStatus('idle'), 3000);
      }
      
    } catch (error) {
      console.error('Sync error:', error);
      setSyncStatus('error');
      toast.error('Sync failed. Will retry automatically.');
      // Reset to idle after a delay
      setTimeout(() => setSyncStatus('idle'), 5000);
    }
  };

  return (
    <OfflineContext.Provider value={{
      isOnline,
      syncStatus,
      pendingOperations,
      sync,
      queueOperation,
      executeOfflineOperation
    }}>
      {children}
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  const context = useContext(OfflineContext);
  if (context === undefined) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
}
