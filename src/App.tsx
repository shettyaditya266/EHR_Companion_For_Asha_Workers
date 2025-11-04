import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { Dashboard } from "./components/Dashboard";
import { ProfileSetup } from "./components/ProfileSetup";
import { LanguageProvider } from "./contexts/LanguageContext";
import { OfflineProvider } from "./contexts/OfflineContext";
import { LanguageSelector } from "./components/LanguageSelector";
import { useLanguage } from "./contexts/LanguageContext";

function AppContent() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md h-16 flex justify-between items-center border-b border-slate-200/50 shadow-sm px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-400 via-purple-400 to-indigo-400 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">EHR</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800">{t('app.title')}</h2>
          </div>
          <LanguageSelector />
        </div>
        <Authenticated>
          <SignOutButton />
        </Authenticated>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-7xl mx-auto">
          <Content />
        </div>
      </main>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <OfflineProvider>
        <AppContent />
      </OfflineProvider>
    </LanguageProvider>
  );
}

function Content() {
  const { t } = useLanguage();
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const userProfile = useQuery(api.userProfiles.getUserProfile);

  if (loggedInUser === undefined || userProfile === undefined) {
    return (
      <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Unauthenticated>
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-br from-rose-400 via-purple-400 to-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <span className="text-white font-bold text-2xl">EHR</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 mb-4">
              {t('app.subtitle')}
            </h1>
            <p className="text-lg text-slate-600">
              {t('app.description')}
            </p>
          </div>
          <SignInForm />
        </div>
      </Unauthenticated>

      <Authenticated>
        {!userProfile ? (
          <ProfileSetup />
        ) : (
          <Dashboard userProfile={userProfile} />
        )}
      </Authenticated>
    </div>
  );
}
