
import React, { useMemo, useState } from 'react';
import { LoanApplication, ApplicationStatus, RiskLevel } from '../types';
import { 
  ChevronRightIcon, 
  EllipsisVerticalIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { Card } from '../components/Card';

interface ListProps {
  applications: LoanApplication[];
  searchQuery: string;
  onViewApp: (id: string) => void;
}

const ApplicationsList: React.FC<ListProps> = ({ applications, searchQuery, onViewApp }) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredApps = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = 
        app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.applicantName.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = filterStatus === 'ALL' || app.status === filterStatus;

      return matchesSearch && matchesFilter;
    });
  }, [applications, searchQuery, filterStatus]);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Loan Applications</h2>
          <p className="text-sm text-gray-500">Managing {filteredApps.length} records</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-gray-800 p-1 rounded-lg border border-gray-700">
            {['ALL', 'PENDING_REVIEW', 'APPROVED', 'REJECTED'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  filterStatus === s ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {s.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Card className="p-0 border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700 bg-gray-900/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Application ID</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Applicant</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Risk Level</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredApps.map((app) => (
                <tr 
                  key={app.id} 
                  className="hover:bg-gray-800/40 transition-colors group cursor-pointer"
                  onClick={() => onViewApp(app.id)}
                >
                  <td className="px-6 py-5">
                    <span className="font-mono text-xs text-blue-400 font-bold">{app.id}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-semibold text-sm">{app.applicantName}</p>
                      <p className="text-xs text-gray-500">{app.loanType}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold text-sm text-gray-100">${app.amountRequested.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-500">{app.termMonths} Months</p>
                  </td>
                  <td className="px-6 py-5">
                    <RiskBadge level={app.riskLevel} />
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
                      <ChevronRightIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-500 transition-colors" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-gray-500">
                    <div className="flex flex-col items-center">
                      <FunnelIcon className="w-12 h-12 mb-4 opacity-20" />
                      <p className="text-lg">No applications found matches your criteria</p>
                      <p className="text-sm">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const StatusBadge = ({ status }: { status: ApplicationStatus }) => {
  const styles: Record<string, string> = {
    PENDING_REVIEW: 'bg-indigo-900/30 text-indigo-400 border-indigo-800/50',
    AI_PRE_SCREEN: 'bg-purple-900/30 text-purple-400 border-purple-800/50',
    DOCUMENT_VERIFICATION: 'bg-blue-900/30 text-blue-400 border-blue-800/50',
    UNDERWRITING: 'bg-amber-900/30 text-amber-400 border-amber-800/50',
    APPROVED: 'bg-emerald-900/30 text-emerald-400 border-emerald-800/50',
    FUNDED: 'bg-emerald-600 text-white border-emerald-500',
    REJECTED: 'bg-rose-900/30 text-rose-400 border-rose-800/50',
    WITHDRAWN: 'bg-gray-800 text-gray-500 border-gray-700',
  };

  return (
    <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded border ${styles[status] || styles.WITHDRAWN}`}>
      {status.replace(/_/g, ' ')}
    </span>
  );
};

const RiskBadge = ({ level }: { level: RiskLevel }) => {
  const styles: Record<string, string> = {
    LOW: 'text-emerald-500',
    MEDIUM: 'text-amber-500',
    HIGH: 'text-orange-500',
    CRITICAL: 'text-rose-500',
    UNKNOWN: 'text-gray-600',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${styles[level].replace('text', 'bg')}`}></div>
      <span className={`text-[10px] font-bold uppercase ${styles[level]}`}>{level}</span>
    </div>
  );
};

export default ApplicationsList;
