
import React, { useState, useMemo, useEffect } from 'react';
import { 
  HomeIcon, 
  DocumentChartBarIcon, 
  UserGroupIcon, 
  BellIcon, 
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { ApplicationStatus, LoanType, RiskLevel, LoanApplication } from './types';
import Dashboard from './views/Dashboard';
import ApplicationsList from './views/ApplicationsList';
import ApplicationDetail from './views/ApplicationDetail';

// Mock Data Generation
const generateMockApps = (): LoanApplication[] => {
  return Array.from({ length: 25 }, (_, i) => ({
    id: `APP-${1000 + i}`,
    applicantId: `USER-${i}`,
    applicantName: ['James Wilson', 'Sarah Parker', 'Robert Chen', 'Maria Garcia', 'Linda Thompson'][i % 5],
    loanType: [LoanType.PERSONAL, LoanType.BUSINESS, LoanType.MORTGAGE][i % 3],
    amountRequested: 5000 + (Math.random() * 95000),
    termMonths: [12, 24, 36, 48, 60][i % 5],
    purpose: 'Financial expansion and debt restructuring.',
    applicationDate: new Date(Date.now() - (i * 86400000 * 2)).toISOString(),
    status: Object.values(ApplicationStatus)[i % 8],
    aiScore: 400 + Math.floor(Math.random() * 500),
    riskLevel: Object.values(RiskLevel)[i % 4],
    assignedUnderwriterName: 'Underwriter X',
    lastUpdated: new Date().toISOString(),
    documents: [],
    notes: [],
  }));
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  useEffect(() => {
    setApplications(generateMockApps());
  }, []);

  const selectedApplication = useMemo(() => 
    applications.find(a => a.id === selectedAppId), 
  [applications, selectedAppId]);

  return (
    <div className="min-h-screen bg-gray-950 flex text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-500 flex items-center gap-2">
            <DocumentChartBarIcon className="w-8 h-8" />
            LendFlow AI
          </h1>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSelectedAppId(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-gray-800 text-gray-400'}`}
          >
            <HomeIcon className="w-5 h-5" /> Dashboard
          </button>
          <button 
            onClick={() => { setActiveTab('applications'); setSelectedAppId(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'applications' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-gray-800 text-gray-400'}`}
          >
            <UserGroupIcon className="w-5 h-5" /> Applications
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-400">
            <Cog6ToothIcon className="w-5 h-5" /> Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0 h-screen">
        {/* Top Header */}
        <header className="h-16 bg-gray-900/50 backdrop-blur-md border-b border-gray-800 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="relative max-w-md w-full">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search applications, applicants, or IDs..."
              className="w-full bg-gray-800 border-none rounded-full pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 text-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-gray-800 transition-colors">
              <BellIcon className="w-6 h-6 text-gray-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-gray-800">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">JD</div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold">John Doe</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Underwriter</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic View */}
        <div className="flex-grow p-8 overflow-y-auto">
          {selectedAppId && selectedApplication ? (
            <ApplicationDetail 
              application={selectedApplication} 
              onClose={() => setSelectedAppId(null)} 
              onUpdate={(updated) => {
                setApplications(prev => prev.map(a => a.id === updated.id ? updated : a));
              }}
            />
          ) : activeTab === 'dashboard' ? (
            <Dashboard applications={applications} onNavigateToApps={() => setActiveTab('applications')} />
          ) : (
            <ApplicationsList 
              applications={applications} 
              searchQuery={searchQuery} 
              onViewApp={setSelectedAppId} 
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
