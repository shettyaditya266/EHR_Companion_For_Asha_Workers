import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi' | 'kn' | 'ta' | 'bn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Auth
    'auth.signIn': 'Sign In',
    'auth.signUp': 'Sign Up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.resetPassword': 'Reset Password',
    'auth.sendResetLink': 'Send Reset Link',
    'auth.backToSignIn': 'Back to Sign In',
    'auth.signOut': 'Sign Out',
    
    // Profile Setup
    'profile.setup': 'Complete Your Profile',
    'profile.name': 'Full Name',
    'profile.phone': 'Phone Number',
    'profile.area': 'Area/Village',
    'profile.role': 'Role',
    'profile.language': 'Preferred Language',
    'profile.save': 'Save Profile',
    
    // Roles
    'role.asha': 'ASHA Worker',
    'role.phc_staff': 'PHC Staff',
    'role.admin': 'Administrator',
    
    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.todaySchedule': "Today's Schedule",
    'dashboard.recentVisits': 'Recent Visits',
    'dashboard.quickActions': 'Quick Actions',
    'dashboard.stats': 'Statistics',
    
    // Navigation
    'nav.patients': 'Patients',
    'nav.visits': 'Visits',
    'nav.schedule': 'Schedule',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    
    // Patients
    'patients.add': 'Add Patient',
    'patients.search': 'Search Patients',
    'patients.name': 'Patient Name',
    'patients.age': 'Age',
    'patients.gender': 'Gender',
    'patients.phone': 'Phone Number',
    'patients.address': 'Address',
    'patients.village': 'Village',
    'patients.emergency': 'Emergency Contact',
    'patients.bloodGroup': 'Blood Group',
    'patients.allergies': 'Allergies',
    'patients.conditions': 'Chronic Conditions',
    'patients.save': 'Save Patient',
    'patients.edit': 'Edit Patient',
    'patients.view': 'View Details',
    'patients.id': 'Patient ID',
    'patients.selectBloodGroup': 'Select Blood Group',
    'patients.addAllergy': 'Add allergy',
    'patients.addCondition': 'Add chronic condition',
    
    // Gender
    'gender.male': 'Male',
    'gender.female': 'Female',
    'gender.other': 'Other',
    
    // Visits
    'visits.new': 'New Visit',
    'visits.type': 'Visit Type',
    'visits.date': 'Visit Date',
    'visits.symptoms': 'Symptoms',
    'visits.vitals': 'Vitals',
    'visits.diagnosis': 'Diagnosis',
    'visits.treatment': 'Treatment',
    'visits.medications': 'Medications',
    'visits.referral': 'Referral',
    'visits.followUp': 'Follow-up Date',
    'visits.notes': 'Notes',
    'visits.save': 'Save Visit',
    'visits.id': 'Visit ID',
    'visits.patient': 'Patient',
    'visits.selectPatient': 'Select Patient',
    'visits.addSymptom': 'Add symptom',
    'visits.addMedication': 'Add Medication',
    'visits.medicineName': 'Medicine name',
    'visits.dosage': 'Dosage',
    'visits.frequency': 'Frequency',
    'visits.duration': 'Duration',
    'visits.remove': 'Remove',
    'visits.facility': 'Facility',
    'visits.urgency': 'Urgency',
    'visits.reason': 'Reason',
    'visits.urgencyLow': 'Low',
    'visits.urgencyMedium': 'Medium',
    'visits.urgencyHigh': 'High',
    
    // Visit Types
    'visitType.routine_checkup': 'Routine Checkup',
    'visitType.follow_up': 'Follow-up',
    'visitType.emergency': 'Emergency',
    'visitType.vaccination': 'Vaccination',
    'visitType.antenatal': 'Antenatal Care',
    'visitType.postnatal': 'Postnatal Care',
    
    // Vitals
    'vitals.temperature': 'Temperature (°F)',
    'vitals.bloodPressure': 'Blood Pressure',
    'vitals.pulse': 'Pulse Rate',
    'vitals.weight': 'Weight (kg)',
    'vitals.height': 'Height (cm)',
    'vitals.bpPlaceholder': '120/80',
    
    // Schedule
    'schedule.new': 'New Appointment',
    'schedule.title': 'Title',
    'schedule.date': 'Date',
    'schedule.time': 'Time',
    'schedule.location': 'Location',
    'schedule.description': 'Description',
    'schedule.save': 'Save Schedule',
    'schedule.today': 'Today',
    'schedule.upcoming': 'Upcoming',
    'schedule.completed': 'Completed',
    'schedule.type': 'Type',
    'schedule.noSchedules': 'No schedules for',
    'schedule.complete': 'Complete',
    'schedule.cancel': 'Cancel',
    'schedule.edit': 'Edit',
    'schedule.patient': 'Patient',
    
    // Schedule Types
    'scheduleType.patient_visit': 'Patient Visit',
    'scheduleType.vaccination_drive': 'Vaccination Drive',
    'scheduleType.health_camp': 'Health Camp',
    'scheduleType.training': 'Training',
    'scheduleType.meeting': 'Meeting',
    
    // Schedule Status
    'scheduleStatus.scheduled': 'Scheduled',
    'scheduleStatus.completed': 'Completed',
    'scheduleStatus.cancelled': 'Cancelled',
    'scheduleStatus.rescheduled': 'Rescheduled',
    
    // Reports
    'reports.visitStats': 'Visit Statistics',
    'reports.totalVisits': 'Total Visits',
    'reports.referrals': 'Referrals',
    'reports.followUps': 'Follow-ups',
    'reports.visitTypes': 'Visit Types',
    'reports.noDiagnosis': 'No diagnosis',
    
    // App Title
    'app.title': 'ASHA Companion',
    'app.subtitle': 'EHR Companion for ASHA Workers',
    'app.description': 'Empowering healthcare delivery in rural communities',
    
    // Languages
    'language.english': 'English',
    'language.hindi': 'हिन्दी',
    'language.kannada': 'ಕನ್ನಡ',
    'language.tamil': 'தமிழ்',
    'language.bengali': 'বাংলা',
    
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.offline': 'Offline Mode',
    'common.online': 'Online',
    'common.sync': 'Sync',
    'common.syncing': 'Syncing...',
    'common.pendingOperations': 'pending operations',
    'common.required': 'Required',
  },
  
  hi: {
    // Auth
    'auth.signIn': 'साइन इन करें',
    'auth.signUp': 'साइन अप करें',
    'auth.email': 'ईमेल',
    'auth.password': 'पासवर्ड',
    'auth.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'auth.forgotPassword': 'पासवर्ड भूल गए?',
    'auth.resetPassword': 'पासवर्ड रीसेट करें',
    'auth.sendResetLink': 'रीसेट लिंक भेजें',
    'auth.backToSignIn': 'साइन इन पर वापस जाएं',
    'auth.signOut': 'साइन आउट',
    
    // Profile Setup
    'profile.setup': 'अपनी प्रोफ़ाइल पूरी करें',
    'profile.name': 'पूरा नाम',
    'profile.phone': 'फोन नंबर',
    'profile.area': 'क्षेत्र/गांव',
    'profile.role': 'भूमिका',
    'profile.language': 'पसंदीदा भाषा',
    'profile.save': 'प्रोफ़ाइल सेव करें',
    
    // Roles
    'role.asha': 'आशा कार्यकर्ता',
    'role.phc_staff': 'पीएचसी स्टाफ',
    'role.admin': 'प्रशासक',
    
    // Dashboard
    'dashboard.welcome': 'स्वागत है',
    'dashboard.todaySchedule': 'आज का कार्यक्रम',
    'dashboard.recentVisits': 'हाल की यात्राएं',
    'dashboard.quickActions': 'त्वरित कार्य',
    'dashboard.stats': 'आंकड़े',
    
    // Navigation
    'nav.patients': 'मरीज़',
    'nav.visits': 'यात्राएं',
    'nav.schedule': 'कार्यक्रम',
    'nav.reports': 'रिपोर्ट',
    'nav.settings': 'सेटिंग्स',
    
    // Patients
    'patients.add': 'मरीज़ जोड़ें',
    'patients.search': 'मरीज़ खोजें',
    'patients.name': 'मरीज़ का नाम',
    'patients.age': 'उम्र',
    'patients.gender': 'लिंग',
    'patients.phone': 'फोन नंबर',
    'patients.address': 'पता',
    'patients.village': 'गांव',
    'patients.emergency': 'आपातकालीन संपर्क',
    'patients.bloodGroup': 'रक्त समूह',
    'patients.allergies': 'एलर्जी',
    'patients.conditions': 'पुरानी बीमारियां',
    'patients.save': 'मरीज़ सेव करें',
    'patients.edit': 'मरीज़ संपादित करें',
    'patients.view': 'विवरण देखें',
    'patients.id': 'मरीज़ आईडी',
    'patients.selectBloodGroup': 'रक्त समूह चुनें',
    'patients.addAllergy': 'एलर्जी जोड़ें',
    'patients.addCondition': 'पुरानी बीमारी जोड़ें',
    
    // Gender
    'gender.male': 'पुरुष',
    'gender.female': 'महिला',
    'gender.other': 'अन्य',
    
    // Visits
    'visits.new': 'नई यात्रा',
    'visits.type': 'यात्रा का प्रकार',
    'visits.date': 'यात्रा की तारीख',
    'visits.symptoms': 'लक्षण',
    'visits.vitals': 'जीवन संकेत',
    'visits.diagnosis': 'निदान',
    'visits.treatment': 'उपचार',
    'visits.medications': 'दवाएं',
    'visits.referral': 'रेफरल',
    'visits.followUp': 'फॉलो-अप तारीख',
    'visits.notes': 'नोट्स',
    'visits.save': 'यात्रा सेव करें',
    'visits.id': 'यात्रा आईडी',
    'visits.patient': 'मरीज़',
    'visits.selectPatient': 'मरीज़ चुनें',
    'visits.addSymptom': 'लक्षण जोड़ें',
    'visits.addMedication': 'दवा जोड़ें',
    'visits.medicineName': 'दवा का नाम',
    'visits.dosage': 'खुराक',
    'visits.frequency': 'आवृत्ति',
    'visits.duration': 'अवधि',
    'visits.remove': 'हटाएं',
    'visits.facility': 'सुविधा',
    'visits.urgency': 'तात्कालिकता',
    'visits.reason': 'कारण',
    'visits.urgencyLow': 'कम',
    'visits.urgencyMedium': 'मध्यम',
    'visits.urgencyHigh': 'उच्च',
    
    // Visit Types
    'visitType.routine_checkup': 'नियमित जांच',
    'visitType.follow_up': 'फॉलो-अप',
    'visitType.emergency': 'आपातकाल',
    'visitType.vaccination': 'टीकाकरण',
    'visitType.antenatal': 'प्रसवपूर्व देखभाल',
    'visitType.postnatal': 'प्रसवोत्तर देखभाल',
    
    // Vitals
    'vitals.temperature': 'तापमान (°F)',
    'vitals.bloodPressure': 'रक्तचाप',
    'vitals.pulse': 'नाड़ी दर',
    'vitals.weight': 'वजन (किग्रा)',
    'vitals.height': 'ऊंचाई (सेमी)',
    'vitals.bpPlaceholder': '120/80',
    
    // Schedule
    'schedule.new': 'नई अपॉइंटमेंट',
    'schedule.title': 'शीर्षक',
    'schedule.date': 'तारीख',
    'schedule.time': 'समय',
    'schedule.location': 'स्थान',
    'schedule.description': 'विवरण',
    'schedule.save': 'कार्यक्रम सेव करें',
    'schedule.today': 'आज',
    'schedule.upcoming': 'आगामी',
    'schedule.completed': 'पूर्ण',
    'schedule.type': 'प्रकार',
    'schedule.noSchedules': 'कोई कार्यक्रम नहीं',
    'schedule.complete': 'पूर्ण करें',
    'schedule.cancel': 'रद्द करें',
    'schedule.edit': 'संपादित करें',
    'schedule.patient': 'मरीज़',
    
    // Schedule Types
    'scheduleType.patient_visit': 'मरीज़ की यात्रा',
    'scheduleType.vaccination_drive': 'टीकाकरण अभियान',
    'scheduleType.health_camp': 'स्वास्थ्य शिविर',
    'scheduleType.training': 'प्रशिक्षण',
    'scheduleType.meeting': 'बैठक',
    
    // Schedule Status
    'scheduleStatus.scheduled': 'निर्धारित',
    'scheduleStatus.completed': 'पूर्ण',
    'scheduleStatus.cancelled': 'रद्द',
    'scheduleStatus.rescheduled': 'पुनर्निर्धारित',
    
    // Reports
    'reports.visitStats': 'यात्रा आंकड़े',
    'reports.totalVisits': 'कुल यात्राएं',
    'reports.referrals': 'रेफरल',
    'reports.followUps': 'फॉलो-अप',
    'reports.visitTypes': 'यात्रा के प्रकार',
    'reports.noDiagnosis': 'कोई निदान नहीं',
    
    // App Title
    'app.title': 'आशा साथी',
    'app.subtitle': 'आशा कार्यकर्ताओं के लिए ईएचआर साथी',
    'app.description': 'ग्रामीण समुदायों में स्वास्थ्य सेवा वितरण को सशक्त बनाना',
    
    // Languages
    'language.english': 'English',
    'language.hindi': 'हिन्दी',
    'language.kannada': 'ಕನ್ನಡ',
    'language.tamil': 'தமிழ்',
    'language.bengali': 'বাংলা',
    
    // Common
    'common.save': 'सेव करें',
    'common.cancel': 'रद्द करें',
    'common.edit': 'संपादित करें',
    'common.delete': 'हटाएं',
    'common.view': 'देखें',
    'common.add': 'जोड़ें',
    'common.search': 'खोजें',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफलता',
    'common.offline': 'ऑफ़लाइन मोड',
    'common.online': 'ऑनलाइन',
    'common.sync': 'सिंक',
    'common.syncing': 'सिंक हो रहा है...',
    'common.pendingOperations': 'लंबित कार्य',
    'common.required': 'आवश्यक',
  },
  
  kn: {
    // Auth
    'auth.signIn': 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
    'auth.signUp': 'ಸೈನ್ ಅಪ್ ಮಾಡಿ',
    'auth.email': 'ಇಮೇಲ್',
    'auth.password': 'ಪಾಸ್‌ವರ್ಡ್',
    'auth.confirmPassword': 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
    'auth.forgotPassword': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?',
    'auth.resetPassword': 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ',
    'auth.sendResetLink': 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ',
    'auth.backToSignIn': 'ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    'auth.signOut': 'ಸೈನ್ ಔಟ್',
    
    // Profile Setup
    'profile.setup': 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ',
    'profile.name': 'ಪೂರ್ಣ ಹೆಸರು',
    'profile.phone': 'ಫೋನ್ ಸಂಖ್ಯೆ',
    'profile.area': 'ಪ್ರದೇಶ/ಗ್ರಾಮ',
    'profile.role': 'ಪಾತ್ರ',
    'profile.language': 'ಆದ್ಯತೆಯ ಭಾಷೆ',
    'profile.save': 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
    
    // Roles
    'role.asha': 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ',
    'role.phc_staff': 'ಪಿಎಚ್‌ಸಿ ಸಿಬ್ಬಂದಿ',
    'role.admin': 'ನಿರ್ವಾಹಕ',
    
    // Dashboard
    'dashboard.welcome': 'ಸ್ವಾಗತ',
    'dashboard.todaySchedule': 'ಇಂದಿನ ವೇಳಾಪಟ್ಟಿ',
    'dashboard.recentVisits': 'ಇತ್ತೀಚಿನ ಭೇಟಿಗಳು',
    'dashboard.quickActions': 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    'dashboard.stats': 'ಅಂಕಿಅಂಶಗಳು',
    
    // Navigation
    'nav.patients': 'ರೋಗಿಗಳು',
    'nav.visits': 'ಭೇಟಿಗಳು',
    'nav.schedule': 'ವೇಳಾಪಟ್ಟಿ',
    'nav.reports': 'ವರದಿಗಳು',
    'nav.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    
    // Patients
    'patients.add': 'ರೋಗಿಯನ್ನು ಸೇರಿಸಿ',
    'patients.search': 'ರೋಗಿಗಳನ್ನು ಹುಡುಕಿ',
    'patients.name': 'ರೋಗಿಯ ಹೆಸರು',
    'patients.age': 'ವಯಸ್ಸು',
    'patients.gender': 'ಲಿಂಗ',
    'patients.phone': 'ಫೋನ್ ಸಂಖ್ಯೆ',
    'patients.address': 'ವಿಳಾಸ',
    'patients.village': 'ಗ್ರಾಮ',
    'patients.emergency': 'ತುರ್ತು ಸಂಪರ್ಕ',
    'patients.bloodGroup': 'ರಕ್ತದ ಗುಂಪು',
    'patients.allergies': 'ಅಲರ್ಜಿಗಳು',
    'patients.conditions': 'ದೀರ್ಘಕಾಲಿಕ ಕಾಯಿಲೆಗಳು',
    'patients.save': 'ರೋಗಿಯನ್ನು ಉಳಿಸಿ',
    'patients.edit': 'ರೋಗಿಯನ್ನು ಸಂಪಾದಿಸಿ',
    'patients.view': 'ವಿವರಗಳನ್ನು ನೋಡಿ',
    'patients.id': 'ರೋಗಿ ಐಡಿ',
    'patients.selectBloodGroup': 'ರಕ್ತದ ಗುಂಪು ಆಯ್ಕೆಮಾಡಿ',
    'patients.addAllergy': 'ಅಲರ್ಜಿ ಸೇರಿಸಿ',
    'patients.addCondition': 'ದೀರ್ಘಕಾಲಿಕ ಕಾಯಿಲೆ ಸೇರಿಸಿ',
    
    // Gender
    'gender.male': 'ಪುರುಷ',
    'gender.female': 'ಮಹಿಳೆ',
    'gender.other': 'ಇತರೆ',
    
    // Visits
    'visits.new': 'ಹೊಸ ಭೇಟಿ',
    'visits.type': 'ಭೇಟಿಯ ಪ್ರಕಾರ',
    'visits.date': 'ಭೇಟಿಯ ದಿನಾಂಕ',
    'visits.symptoms': 'ಲಕ್ಷಣಗಳು',
    'visits.vitals': 'ಜೀವನ ಚಿಹ್ನೆಗಳು',
    'visits.diagnosis': 'ರೋಗನಿರ್ಣಯ',
    'visits.treatment': 'ಚಿಕಿತ್ಸೆ',
    'visits.medications': 'ಔಷಧಿಗಳು',
    'visits.referral': 'ರೆಫರಲ್',
    'visits.followUp': 'ಫಾಲೋ-ಅಪ್ ದಿನಾಂಕ',
    'visits.notes': 'ಟಿಪ್ಪಣಿಗಳು',
    'visits.save': 'ಭೇಟಿಯನ್ನು ಉಳಿಸಿ',
    'visits.id': 'ಭೇಟಿ ಐಡಿ',
    'visits.patient': 'ರೋಗಿ',
    'visits.selectPatient': 'ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    'visits.addSymptom': 'ಲಕ್ಷಣ ಸೇರಿಸಿ',
    'visits.addMedication': 'ಔಷಧಿ ಸೇರಿಸಿ',
    'visits.medicineName': 'ಔಷಧಿಯ ಹೆಸರು',
    'visits.dosage': 'ಪ್ರಮಾಣ',
    'visits.frequency': 'ಆವರ್ತನ',
    'visits.duration': 'ಅವಧಿ',
    'visits.remove': 'ತೆಗೆದುಹಾಕಿ',
    'visits.facility': 'ಸೌಲಭ್ಯ',
    'visits.urgency': 'ತುರ್ತು',
    'visits.reason': 'ಕಾರಣ',
    'visits.urgencyLow': 'ಕಡಿಮೆ',
    'visits.urgencyMedium': 'ಮಧ್ಯಮ',
    'visits.urgencyHigh': 'ಹೆಚ್ಚು',
    
    // Visit Types
    'visitType.routine_checkup': 'ನಿಯಮಿತ ತಪಾಸಣೆ',
    'visitType.follow_up': 'ಫಾಲೋ-ಅಪ್',
    'visitType.emergency': 'ತುರ್ತು',
    'visitType.vaccination': 'ಲಸಿಕೆ',
    'visitType.antenatal': 'ಪ್ರಸವಪೂರ್ವ ಆರೈಕೆ',
    'visitType.postnatal': 'ಪ್ರಸವಾನಂತರ ಆರೈಕೆ',
    
    // Vitals
    'vitals.temperature': 'ತಾಪಮಾನ (°F)',
    'vitals.bloodPressure': 'ರಕ್ತದೊತ್ತಡ',
    'vitals.pulse': 'ನಾಡಿ ಮಿಡಿತ',
    'vitals.weight': 'ತೂಕ (ಕೆಜಿ)',
    'vitals.height': 'ಎತ್ತರ (ಸೆಮೀ)',
    'vitals.bpPlaceholder': '120/80',
    
    // Schedule
    'schedule.new': 'ಹೊಸ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್',
    'schedule.title': 'ಶೀರ್ಷಿಕೆ',
    'schedule.date': 'ದಿನಾಂಕ',
    'schedule.time': 'ಸಮಯ',
    'schedule.location': 'ಸ್ಥಳ',
    'schedule.description': 'ವಿವರಣೆ',
    'schedule.save': 'ವೇಳಾಪಟ್ಟಿ ಉಳಿಸಿ',
    'schedule.today': 'ಇಂದು',
    'schedule.upcoming': 'ಮುಂಬರುವ',
    'schedule.completed': 'ಪೂರ್ಣಗೊಂಡ',
    'schedule.type': 'ಪ್ರಕಾರ',
    'schedule.noSchedules': 'ಯಾವುದೇ ವೇಳಾಪಟ್ಟಿ ಇಲ್ಲ',
    'schedule.complete': 'ಪೂರ್ಣಗೊಳಿಸಿ',
    'schedule.cancel': 'ರದ್ದುಮಾಡಿ',
    'schedule.edit': 'ಸಂಪಾದಿಸಿ',
    'schedule.patient': 'ರೋಗಿ',
    
    // Schedule Types
    'scheduleType.patient_visit': 'ರೋಗಿ ಭೇಟಿ',
    'scheduleType.vaccination_drive': 'ಲಸಿಕೆ ಅಭಿಯಾನ',
    'scheduleType.health_camp': 'ಆರೋಗ್ಯ ಶಿಬಿರ',
    'scheduleType.training': 'ತರಬೇತಿ',
    'scheduleType.meeting': 'ಸಭೆ',
    
    // Schedule Status
    'scheduleStatus.scheduled': 'ನಿಗದಿಪಡಿಸಲಾಗಿದೆ',
    'scheduleStatus.completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    'scheduleStatus.cancelled': 'ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ',
    'scheduleStatus.rescheduled': 'ಮರುನಿಗದಿಪಡಿಸಲಾಗಿದೆ',
    
    // Reports
    'reports.visitStats': 'ಭೇಟಿ ಅಂಕಿಅಂಶಗಳು',
    'reports.totalVisits': 'ಒಟ್ಟು ಭೇಟಿಗಳು',
    'reports.referrals': 'ರೆಫರಲ್‌ಗಳು',
    'reports.followUps': 'ಫಾಲೋ-ಅಪ್‌ಗಳು',
    'reports.visitTypes': 'ಭೇಟಿ ಪ್ರಕಾರಗಳು',
    'reports.noDiagnosis': 'ಯಾವುದೇ ರೋಗನಿರ್ಣಯ ಇಲ್ಲ',
    
    // App Title
    'app.title': 'ಆಶಾ ಸಹಚರ',
    'app.subtitle': 'ಆಶಾ ಕಾರ್ಯಕರ್ತರಿಗೆ ಇಎಚ್‌ಆರ್ ಸಹಚರ',
    'app.description': 'ಗ್ರಾಮೀಣ ಸಮುದಾಯಗಳಲ್ಲಿ ಆರೋಗ್ಯ ಸೇವೆ ವಿತರಣೆಯನ್ನು ಸಶಕ್ತಗೊಳಿಸುವುದು',
    
    // Languages
    'language.english': 'English',
    'language.hindi': 'हिन्दी',
    'language.kannada': 'ಕನ್ನಡ',
    'language.tamil': 'தமிழ்',
    'language.bengali': 'বাংলা',
    
    // Common
    'common.save': 'ಉಳಿಸಿ',
    'common.cancel': 'ರದ್ದುಮಾಡಿ',
    'common.edit': 'ಸಂಪಾದಿಸಿ',
    'common.delete': 'ಅಳಿಸಿ',
    'common.view': 'ನೋಡಿ',
    'common.add': 'ಸೇರಿಸಿ',
    'common.search': 'ಹುಡುಕಿ',
    'common.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    'common.error': 'ದೋಷ',
    'common.success': 'ಯಶಸ್ಸು',
    'common.offline': 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
    'common.online': 'ಆನ್‌ಲೈನ್',
    'common.sync': 'ಸಿಂಕ್',
    'common.syncing': 'ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...',
    'common.pendingOperations': 'ಬಾಕಿ ಇರುವ ಕಾರ್ಯಾಚರಣೆಗಳು',
    'common.required': 'ಅಗತ್ಯವಿದೆ',
  },
  
  ta: {
    // Auth
    'auth.signIn': 'உள்நுழைக',
    'auth.signUp': 'பதிவு செய்க',
    'auth.email': 'மின்னஞ்சல்',
    'auth.password': 'கடவுச்சொல்',
    'auth.confirmPassword': 'கடவுச்சொல்லை உறுதிப்படுத்தவும்',
    'auth.forgotPassword': 'கடவுச்சொல்லை மறந்துவிட்டீர்களா?',
    'auth.resetPassword': 'கடவுச்சொல்லை மீட்டமைக்கவும்',
    'auth.sendResetLink': 'மீட்டமைப்பு இணைப்பை அனுப்பவும்',
    'auth.backToSignIn': 'உள்நுழைவுக்கு திரும்பவும்',
    'auth.signOut': 'வெளியேறு',
    
    // Profile Setup
    'profile.setup': 'உங்கள் சுயவிவரத்தை முடிக்கவும்',
    'profile.name': 'முழு பெயர்',
    'profile.phone': 'தொலைபேசி எண்',
    'profile.area': 'பகுதி/கிராமம்',
    'profile.role': 'பங்கு',
    'profile.language': 'விருப்பமான மொழி',
    'profile.save': 'சுயவிவரத்தை சேமிக்கவும்',
    
    // Roles
    'role.asha': 'ஆஷா பணியாளர்',
    'role.phc_staff': 'பிஎச்சி ஊழியர்கள்',
    'role.admin': 'நிர்வாகி',
    
    // Dashboard
    'dashboard.welcome': 'வரவேற்கிறோம்',
    'dashboard.todaySchedule': 'இன்றைய அட்டவணை',
    'dashboard.recentVisits': 'சமீபத்திய வருகைகள்',
    'dashboard.quickActions': 'விரைவு செயல்கள்',
    'dashboard.stats': 'புள்ளிவிவரங்கள்',
    
    // Navigation
    'nav.patients': 'நோயாளிகள்',
    'nav.visits': 'வருகைகள்',
    'nav.schedule': 'அட்டவணை',
    'nav.reports': 'அறிக்கைகள்',
    'nav.settings': 'அமைப்புகள்',
    
    // Patients
    'patients.add': 'நோயாளியை சேர்க்கவும்',
    'patients.search': 'நோயாளிகளை தேடவும்',
    'patients.name': 'நோயாளியின் பெயர்',
    'patients.age': 'வயது',
    'patients.gender': 'பாலினம்',
    'patients.phone': 'தொலைபேசி எண்',
    'patients.address': 'முகவரி',
    'patients.village': 'கிராமம்',
    'patients.emergency': 'அவசர தொடர்பு',
    'patients.bloodGroup': 'இரத்த வகை',
    'patients.allergies': 'ஒவ்வாமைகள்',
    'patients.conditions': 'நாள்பட்ட நோய்கள்',
    'patients.save': 'நோயாளியை சேமிக்கவும்',
    'patients.edit': 'நோயாளியை திருத்தவும்',
    'patients.view': 'விவரங்களை பார்க்கவும்',
    'patients.id': 'நோயாளி ஐடி',
    'patients.selectBloodGroup': 'இரத்த வகையை தேர்ந்தெடுக்கவும்',
    'patients.addAllergy': 'ஒவ்வாமை சேர்க்கவும்',
    'patients.addCondition': 'நாள்பட்ட நோய் சேர்க்கவும்',
    
    // Gender
    'gender.male': 'ஆண்',
    'gender.female': 'பெண்',
    'gender.other': 'மற்றவை',
    
    // Visits
    'visits.new': 'புதிய வருகை',
    'visits.type': 'வருகை வகை',
    'visits.date': 'வருகை தேதி',
    'visits.symptoms': 'அறிகுறிகள்',
    'visits.vitals': 'உயிர் அறிகுறிகள்',
    'visits.diagnosis': 'நோய் கண்டறிதல்',
    'visits.treatment': 'சிகிச்சை',
    'visits.medications': 'மருந்துகள்',
    'visits.referral': 'பரிந்துரை',
    'visits.followUp': 'பின்தொடர்தல் தேதி',
    'visits.notes': 'குறிப்புகள்',
    'visits.save': 'வருகையை சேமிக்கவும்',
    'visits.id': 'வருகை ஐடி',
    'visits.patient': 'நோயாளி',
    'visits.selectPatient': 'நோயாளியை தேர்ந்தெடுக்கவும்',
    'visits.addSymptom': 'அறிகுறி சேர்க்கவும்',
    'visits.addMedication': 'மருந்து சேர்க்கவும்',
    'visits.medicineName': 'மருந்தின் பெயர்',
    'visits.dosage': 'அளவு',
    'visits.frequency': 'அதிர்வெண்',
    'visits.duration': 'காலம்',
    'visits.remove': 'அகற்று',
    'visits.facility': 'வசதி',
    'visits.urgency': 'அவசரம்',
    'visits.reason': 'காரணம்',
    'visits.urgencyLow': 'குறைவு',
    'visits.urgencyMedium': 'நடுத்தர',
    'visits.urgencyHigh': 'அதிக',
    
    // Visit Types
    'visitType.routine_checkup': 'வழக்கமான பரிசோதனை',
    'visitType.follow_up': 'பின்தொடர்தல்',
    'visitType.emergency': 'அவசரம்',
    'visitType.vaccination': 'தடுப்பூசி',
    'visitType.antenatal': 'பிரசவத்திற்கு முந்தைய பராமரிப்பு',
    'visitType.postnatal': 'பிரசவத்திற்கு பிந்தைய பராமரிப்பு',
    
    // Vitals
    'vitals.temperature': 'வெப்பநிலை (°F)',
    'vitals.bloodPressure': 'இரத்த அழுத்தம்',
    'vitals.pulse': 'நாடித்துடிப்பு',
    'vitals.weight': 'எடை (கிலோ)',
    'vitals.height': 'உயரம் (செமீ)',
    'vitals.bpPlaceholder': '120/80',
    
    // Schedule
    'schedule.new': 'புதிய சந்திப்பு',
    'schedule.title': 'தலைப்பு',
    'schedule.date': 'தேதி',
    'schedule.time': 'நேரம்',
    'schedule.location': 'இடம்',
    'schedule.description': 'விளக்கம்',
    'schedule.save': 'அட்டவணையை சேமிக்கவும்',
    'schedule.today': 'இன்று',
    'schedule.upcoming': 'வரவிருக்கும்',
    'schedule.completed': 'முடிந்தது',
    'schedule.type': 'வகை',
    'schedule.noSchedules': 'அட்டவணைகள் இல்லை',
    'schedule.complete': 'முடிக்கவும்',
    'schedule.cancel': 'ரத்து செய்யவும்',
    'schedule.edit': 'திருத்தவும்',
    'schedule.patient': 'நோயாளி',
    
    // Schedule Types
    'scheduleType.patient_visit': 'நோயாளி வருகை',
    'scheduleType.vaccination_drive': 'தடுப்பூசி இயக்கம்',
    'scheduleType.health_camp': 'சுகாதார முகாம்',
    'scheduleType.training': 'பயிற்சி',
    'scheduleType.meeting': 'கூட்டம்',
    
    // Schedule Status
    'scheduleStatus.scheduled': 'திட்டமிடப்பட்டது',
    'scheduleStatus.completed': 'முடிந்தது',
    'scheduleStatus.cancelled': 'ரத்து செய்யப்பட்டது',
    'scheduleStatus.rescheduled': 'மீண்டும் திட்டமிடப்பட்டது',
    
    // Reports
    'reports.visitStats': 'வருகை புள்ளிவிவரங்கள்',
    'reports.totalVisits': 'மொத்த வருகைகள்',
    'reports.referrals': 'பரிந்துரைகள்',
    'reports.followUps': 'பின்தொடர்தல்கள்',
    'reports.visitTypes': 'வருகை வகைகள்',
    'reports.noDiagnosis': 'நோய் கண்டறிதல் இல்லை',
    
    // App Title
    'app.title': 'ஆஷா துணைவர்',
    'app.subtitle': 'ஆஷா பணியாளர்களுக்கான ஈஎச்ஆர் துணைவர்',
    'app.description': 'கிராமப்புற சமுதாயங்களில் சுகாதார சேவை வழங்கலை வலுப்படுத்துதல்',
    
    // Languages
    'language.english': 'English',
    'language.hindi': 'हिन्दी',
    'language.kannada': 'ಕನ್ನಡ',
    'language.tamil': 'தமிழ்',
    'language.bengali': 'বাংলা',
    
    // Common
    'common.save': 'சேமிக்கவும்',
    'common.cancel': 'ரத்து செய்யவும்',
    'common.edit': 'திருத்தவும்',
    'common.delete': 'நீக்கவும்',
    'common.view': 'பார்க்கவும்',
    'common.add': 'சேர்க்கவும்',
    'common.search': 'தேடவும்',
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'பிழை',
    'common.success': 'வெற்றி',
    'common.offline': 'ஆஃப்லைன் பயன்முறை',
    'common.online': 'ஆன்லைன்',
    'common.sync': 'ஒத்திசைவு',
    'common.syncing': 'ஒத்திசைக்கிறது...',
    'common.pendingOperations': 'நிலுவையில் உள்ள செயல்பாடுகள்',
    'common.required': 'தேவையான',
  },
  
  bn: {
    // Auth
    'auth.signIn': 'সাইন ইন করুন',
    'auth.signUp': 'সাইন আপ করুন',
    'auth.email': 'ইমেইল',
    'auth.password': 'পাসওয়ার্ড',
    'auth.confirmPassword': 'পাসওয়ার্ড নিশ্চিত করুন',
    'auth.forgotPassword': 'পাসওয়ার্ড ভুলে গেছেন?',
    'auth.resetPassword': 'পাসওয়ার্ড রিসেট করুন',
    'auth.sendResetLink': 'রিসেট লিঙ্ক পাঠান',
    'auth.backToSignIn': 'সাইন ইনে ফিরে যান',
    'auth.signOut': 'সাইন আউট',
    
    // Profile Setup
    'profile.setup': 'আপনার প্রোফাইল সম্পূর্ণ করুন',
    'profile.name': 'পূর্ণ নাম',
    'profile.phone': 'ফোন নম্বর',
    'profile.area': 'এলাকা/গ্রাম',
    'profile.role': 'ভূমিকা',
    'profile.language': 'পছন্দের ভাষা',
    'profile.save': 'প্রোফাইল সেভ করুন',
    
    // Roles
    'role.asha': 'আশা কর্মী',
    'role.phc_staff': 'পিএইচসি স্টাফ',
    'role.admin': 'প্রশাসক',
    
    // Dashboard
    'dashboard.welcome': 'স্বাগতম',
    'dashboard.todaySchedule': 'আজকের সময়সূচী',
    'dashboard.recentVisits': 'সাম্প্রতিক ভিজিট',
    'dashboard.quickActions': 'দ্রুত কার্যক্রম',
    'dashboard.stats': 'পরিসংখ্যান',
    
    // Navigation
    'nav.patients': 'রোগীরা',
    'nav.visits': 'ভিজিট',
    'nav.schedule': 'সময়সূচী',
    'nav.reports': 'রিপোর্ট',
    'nav.settings': 'সেটিংস',
    
    // Patients
    'patients.add': 'রোগী যোগ করুন',
    'patients.search': 'রোগী খুঁজুন',
    'patients.name': 'রোগীর নাম',
    'patients.age': 'বয়স',
    'patients.gender': 'লিঙ্গ',
    'patients.phone': 'ফোন নম্বর',
    'patients.address': 'ঠিকানা',
    'patients.village': 'গ্রাম',
    'patients.emergency': 'জরুরি যোগাযোগ',
    'patients.bloodGroup': 'রক্তের গ্রুপ',
    'patients.allergies': 'অ্যালার্জি',
    'patients.conditions': 'দীর্ঘস্থায়ী রোগ',
    'patients.save': 'রোগী সেভ করুন',
    'patients.edit': 'রোগী সম্পাদনা করুন',
    'patients.view': 'বিস্তারিত দেখুন',
    'patients.id': 'রোগী আইডি',
    'patients.selectBloodGroup': 'রক্তের গ্রুপ নির্বাচন করুন',
    'patients.addAllergy': 'অ্যালার্জি যোগ করুন',
    'patients.addCondition': 'দীর্ঘস্থায়ী রোগ যোগ করুন',
    
    // Gender
    'gender.male': 'পুরুষ',
    'gender.female': 'মহিলা',
    'gender.other': 'অন্যান্য',
    
    // Visits
    'visits.new': 'নতুন ভিজিট',
    'visits.type': 'ভিজিটের ধরন',
    'visits.date': 'ভিজিটের তারিখ',
    'visits.symptoms': 'লক্ষণ',
    'visits.vitals': 'জীবন চিহ্ন',
    'visits.diagnosis': 'রোগ নির্ণয়',
    'visits.treatment': 'চিকিৎসা',
    'visits.medications': 'ওষুধ',
    'visits.referral': 'রেফারেল',
    'visits.followUp': 'ফলো-আপ তারিখ',
    'visits.notes': 'নোট',
    'visits.save': 'ভিজিট সেভ করুন',
    'visits.id': 'ভিজিট আইডি',
    'visits.patient': 'রোগী',
    'visits.selectPatient': 'রোগী নির্বাচন করুন',
    'visits.addSymptom': 'লক্ষণ যোগ করুন',
    'visits.addMedication': 'ওষুধ যোগ করুন',
    'visits.medicineName': 'ওষুধের নাম',
    'visits.dosage': 'ডোজ',
    'visits.frequency': 'ফ্রিকোয়েন্সি',
    'visits.duration': 'সময়কাল',
    'visits.remove': 'সরান',
    'visits.facility': 'সুবিধা',
    'visits.urgency': 'জরুরি',
    'visits.reason': 'কারণ',
    'visits.urgencyLow': 'কম',
    'visits.urgencyMedium': 'মাঝারি',
    'visits.urgencyHigh': 'বেশি',
    
    // Visit Types
    'visitType.routine_checkup': 'নিয়মিত পরীক্ষা',
    'visitType.follow_up': 'ফলো-আপ',
    'visitType.emergency': 'জরুরি',
    'visitType.vaccination': 'টিকাদান',
    'visitType.antenatal': 'প্রসবপূর্ব যত্ন',
    'visitType.postnatal': 'প্রসবোত্তর যত্ন',
    
    // Vitals
    'vitals.temperature': 'তাপমাত্রা (°F)',
    'vitals.bloodPressure': 'রক্তচাপ',
    'vitals.pulse': 'নাড়ির গতি',
    'vitals.weight': 'ওজন (কেজি)',
    'vitals.height': 'উচ্চতা (সেমি)',
    'vitals.bpPlaceholder': '120/80',
    
    // Schedule
    'schedule.new': 'নতুন অ্যাপয়েন্টমেন্ট',
    'schedule.title': 'শিরোনাম',
    'schedule.date': 'তারিখ',
    'schedule.time': 'সময়',
    'schedule.location': 'স্থান',
    'schedule.description': 'বিবরণ',
    'schedule.save': 'সময়সূচী সেভ করুন',
    'schedule.today': 'আজ',
    'schedule.upcoming': 'আসন্ন',
    'schedule.completed': 'সম্পন্ন',
    'schedule.type': 'ধরন',
    'schedule.noSchedules': 'কোন সময়সূচী নেই',
    'schedule.complete': 'সম্পন্ন করুন',
    'schedule.cancel': 'বাতিল করুন',
    'schedule.edit': 'সম্পাদনা করুন',
    'schedule.patient': 'রোগী',
    
    // Schedule Types
    'scheduleType.patient_visit': 'রোগী ভিজিট',
    'scheduleType.vaccination_drive': 'টিকাদান কর্মসূচি',
    'scheduleType.health_camp': 'স্বাস্থ্য ক্যাম্প',
    'scheduleType.training': 'প্রশিক্ষণ',
    'scheduleType.meeting': 'সভা',
    
    // Schedule Status
    'scheduleStatus.scheduled': 'নির্ধারিত',
    'scheduleStatus.completed': 'সম্পন্ন',
    'scheduleStatus.cancelled': 'বাতিল',
    'scheduleStatus.rescheduled': 'পুনর্নির্ধারিত',
    
    // Reports
    'reports.visitStats': 'ভিজিট পরিসংখ্যান',
    'reports.totalVisits': 'মোট ভিজিট',
    'reports.referrals': 'রেফারেল',
    'reports.followUps': 'ফলো-আপ',
    'reports.visitTypes': 'ভিজিটের ধরন',
    'reports.noDiagnosis': 'কোন রোগ নির্ণয় নেই',
    
    // App Title
    'app.title': 'আশা সহচর',
    'app.subtitle': 'আশা কর্মীদের জন্য ইএইচআর সহচর',
    'app.description': 'গ্রামীণ সম্প্রদায়ে স্বাস্থ্যসেবা প্রদানকে ক্ষমতায়ন',
    
    // Languages
    'language.english': 'English',
    'language.hindi': 'हिन्दी',
    'language.kannada': 'ಕನ್ನಡ',
    'language.tamil': 'தமிழ்',
    'language.bengali': 'বাংলা',
    
    // Common
    'common.save': 'সেভ করুন',
    'common.cancel': 'বাতিল করুন',
    'common.edit': 'সম্পাদনা করুন',
    'common.delete': 'মুছে ফেলুন',
    'common.view': 'দেখুন',
    'common.add': 'যোগ করুন',
    'common.search': 'খুঁজুন',
    'common.loading': 'লোড হচ্ছে...',
    'common.error': 'ত্রুটি',
    'common.success': 'সফল',
    'common.offline': 'অফলাইন মোড',
    'common.online': 'অনলাইন',
    'common.sync': 'সিঙ্ক',
    'common.syncing': 'সিঙ্ক হচ্ছে...',
    'common.pendingOperations': 'অপেক্ষমাণ অপারেশন',
    'common.required': 'প্রয়োজনীয়',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('ehr-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('ehr-language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
