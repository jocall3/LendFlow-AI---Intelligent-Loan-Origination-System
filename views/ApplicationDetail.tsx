
import React, { useState } from 'react';
import { LoanApplication, ApplicationStatus } from '../types';
import { Card } from '../components/Card';
import { 
  ArrowLeftIcon, 
  SparklesIcon, 
  DocumentIcon, 
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { getUnderwritingInsight } from '../services/geminiService';

interface DetailProps {
  application: LoanApplication;
  onClose: () => void;
  onUpdate: (updated: LoanApplication) => void;
}

const ApplicationDetail: React.FC<DetailProps> = ({ application, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'audit'>('overview');
  const [loadingAI, setLoadingAI] = useState(false);

  const runAIAnalysis = async () => {
    setLoadingAI(true);
    const insight = await getUnderwritingInsight(application);
    onUpdate({ ...application, aiInsight: insight });
    setLoadingAI(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold">{application.applicantName}</h2>
              <span className="px-3 py-1 bg-blue-900/30 text-blue-400 border border-blue-800/50 rounded-full text-xs font-bold">
                {application.id}
              </span>
            </div>
            <p className="text-gray-500">Submitted on {new Date(application.applicationDate).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 transition-colors text-sm font-semibold text-rose-500">
            Reject Loan
          </button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors text-sm font-semibold shadow-lg shadow-blue-600/20">
            Approve Loan
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 border-b border-gray-800">
        {(['overview', 'documents', 'audit'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${
              activeTab === tab ? 'text-blue-500' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"></div>}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'overview' && (
            <>
              <Card title="Loan Details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                  <DataField label="Loan Type" value={application.loanType} />
                  <DataField label="Requested Amount" value={`$${application.amountRequested.toLocaleString()}`} highlight />
                  <DataField label="Term Duration" value={`${application.termMonths} Months`} />
                  <DataField label="Loan Purpose" value={application.purpose} fullWidth />
                </div>
              </Card>

              <Card title="AI Underwriting Insight">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-500">
                      <SparklesIcon className="w-6 h-6" />
                      <span className="font-bold uppercase tracking-wider text-xs">Proprietary AI Score</span>
                    </div>
                    <div className="text-2xl font-black text-white">
                      {application.aiScore}<span className="text-gray-600 text-sm font-normal">/1000</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-700 relative overflow-hidden">
                    {loadingAI ? (
                      <div className="py-12 flex flex-col items-center justify-center gap-4">
                        <ArrowPathIcon className="w-8 h-8 text-blue-500 animate-spin" />
                        <p className="text-sm text-gray-400 font-medium">Underwriting model processing data...</p>
                      </div>
                    ) : application.aiInsight ? (
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed text-gray-300 italic">
                          "{application.aiInsight}"
                        </p>
                        <div className="flex items-center gap-2">
                          <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Analysis verified by Gemini 3.0</span>
                        </div>
                      </div>
                    ) : (
                      <div className="py-8 text-center space-y-4">
                        <p className="text-sm text-gray-500">No AI insight generated for this application yet.</p>
                        <button 
                          onClick={runAIAnalysis}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-bold transition-colors"
                        >
                          Run AI Underwriting
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </>
          )}

          {activeTab === 'documents' && (
            <Card title="Required Documentation">
              <div className="space-y-4">
                {[
                  { name: 'Driver License', status: 'VERIFIED', size: '2.4 MB' },
                  { name: 'Bank Statements (3mo)', status: 'PENDING', size: '12.1 MB' },
                  { name: 'W2 Forms', status: 'REJECTED', size: '1.1 MB' },
                ].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-xl border border-gray-700 group hover:border-gray-600 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-gray-800 rounded-lg">
                        <DocumentIcon className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{doc.name}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{doc.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        doc.status === 'VERIFIED' ? 'text-emerald-500' : 
                        doc.status === 'PENDING' ? 'text-amber-500' : 'text-rose-500'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'audit' && (
             <Card title="Activity Trail">
               <div className="space-y-6 pl-4 border-l border-gray-800">
                  <AuditLogItem 
                    icon={<ClockIcon className="w-4 h-4" />}
                    title="Application Created"
                    user="System"
                    time="Oct 24, 2024 • 10:24 AM"
                  />
                  <AuditLogItem 
                    icon={<SparklesIcon className="w-4 h-4 text-purple-500" />}
                    title="AI Risk Assessment Run"
                    user="Auto-Processor"
                    time="Oct 24, 2024 • 10:26 AM"
                  />
                  <AuditLogItem 
                    icon={<ChatBubbleLeftRightIcon className="w-4 h-4 text-blue-500" />}
                    title="Internal Note Added"
                    user="John Underwriter"
                    time="Oct 25, 2024 • 02:45 PM"
                    desc="Waiting on secondary income verification."
                  />
               </div>
             </Card>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <Card title="Applicant Quick Profile">
            <div className="space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-700">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-2xl font-black">
                  {application.applicantName.charAt(0)}
                </div>
                <div>
                  <p className="text-lg font-bold">{application.applicantName}</p>
                  <p className="text-xs text-gray-500">Member since 2021</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Credit Score</span>
                  <span className="font-bold text-emerald-500">742 (Excellent)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Annual Income</span>
                  <span className="font-bold">$124,000</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Debt-to-Income</span>
                  <span className="font-bold">24%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Employment</span>
                  <span className="font-bold">Full-Time</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Current Status" className="bg-blue-600/5 border-blue-500/30">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <ClockIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">In Stage</p>
                  <p className="font-bold text-blue-400 uppercase">{application.status.replace(/_/g, ' ')}</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">Application has been in the current stage for 3 business days. Average stage time: 4.2 days.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const DataField = ({ label, value, highlight = false, fullWidth = false }: { label: string, value: string, highlight?: boolean, fullWidth?: boolean }) => (
  <div className={fullWidth ? 'sm:col-span-2' : ''}>
    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</p>
    <p className={`text-sm font-semibold ${highlight ? 'text-emerald-500 text-lg' : 'text-gray-100'}`}>{value}</p>
  </div>
);

const AuditLogItem = ({ icon, title, user, time, desc }: { icon: React.ReactNode, title: string, user: string, time: string, desc?: string }) => (
  <div className="relative">
    <div className="absolute -left-[21px] top-1 p-1 bg-gray-950 border border-gray-800 rounded-full z-10">
      {icon}
    </div>
    <div className="mb-1 flex items-center justify-between">
      <p className="text-sm font-bold">{title}</p>
      <span className="text-[10px] text-gray-500">{time}</span>
    </div>
    <p className="text-xs text-gray-500 mb-2">Performed by <span className="text-gray-300 font-medium">{user}</span></p>
    {desc && <p className="text-xs text-gray-400 bg-gray-900 p-3 rounded-lg border border-gray-800">{desc}</p>}
  </div>
);

export default ApplicationDetail;
