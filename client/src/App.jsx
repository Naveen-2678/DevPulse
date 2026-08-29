import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { RepoProvider } from './context/RepoContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { AuthModal } from './components/modals/AuthModal';
import { AddRepoModal } from './components/modals/AddRepoModal';
import { ContributorModal } from './components/modals/ContributorModal';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RepoProvider>
          <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col antialiased selection:bg-brand-500 selection:text-white">
            <Navbar />
            
            <div className="flex flex-1 overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#0B0F19] via-[#0D1322] to-[#0B0F19]">
                <DashboardPage />
              </main>
            </div>

            {/* Global Modals */}
            <AuthModal />
            <AddRepoModal />
            <ContributorModal />
          </div>
        </RepoProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
