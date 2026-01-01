
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { Card } from '../components/Card';
import { ApplicationStatus, LoanApplication, RiskLevel } from '../types';
import { 
  CurrencyDollarIcon, 
  DocumentCheckIcon, 
  ExclamationCircleIcon, 
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/outline';

interface DashboardProps {
  applications: LoanApplication[];
  onNavigateToApps: () => void;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const Dashboard: React.FC<DashboardProps> = ({ applications, onNavigateToApps }) => {
  const stats = React.useMemo(() => {
    const total = applications.length;
    const funded = applications.filter(a => a.status === ApplicationStatus.FUNDED).length;
    const pending = applications.filter(a => [ApplicationStatus.PENDING_REVIEW, ApplicationStatus.UNDERWRITING].includes(a.status)).length;
    const amount = applications.reduce((sum, a) => sum + a.amountRequested, 0);
    
    return {
      total,
      amount,
      approvalRate: total > 0 ? ((funded / total) * 100).toFixed(1) : 0,
      pending
    };
  }, [applications]);

  const statusData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach(app => {
      const s = app.status.replace(/_/g, ' ');
      counts[s] = (counts[s] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [applications]);

  const loanTypeData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach(app => {
      counts[app.loanType] = (counts[app.loanType] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [applications]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          label="Total Applications" 
          value={stats.total.toString()} 
          icon={<DocumentCheckIcon className="w-6 h-6 text-blue-500" />} 
          trend="+12% from last month"
        />
        <MetricCard 
          label="Total Volume" 
          value={`$${(stats.amount / 1000000).toFixed(1)}M`} 
          icon={<CurrencyDollarIcon className="w-6 h-6 text-emerald-500" />} 
          trend="+5.4% growth"
        />
        <MetricCard 
          label="Approval Rate" 
          value={`${stats.approvalRate}%`} 
          icon={<ArrowTrendingUpIcon className="w-6 h-6 text-amber-500" />} 
          trend="+2% improvement"
        />
        <MetricCard 
          label="Pending Decisions" 
          value={stats.pending.toString()} 
          icon={<ExclamationCircleIcon className="w-6 h-6 text-purple-500" />} 
          trend="Action required"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Application Status Distribution">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Loan Portfolio Mix">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={loanTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.1)'}}
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Alerts / Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card title="Urgent Underwriting Tasks">
            <div className="space-y-4">
              {applications.slice(0, 4).map((app, i) => (
                <div key={app.id} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold text-blue-500">
                      {app.applicantName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">{app.applicantName}</p>
                      <p className="text-xs text-gray-500">{app.id} • ${app.amountRequested.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2 py-1 rounded bg-amber-900/20 text-amber-500 text-[10px] font-bold uppercase mb-1">
                      {app.status.replace(/_/g, ' ')}
                    </span>
                    <p className="text-[10px] text-gray-600">Applied {new Date(app.applicationDate).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
              <button 
                onClick={onNavigateToApps}
                className="w-full py-3 text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors border-t border-gray-700 mt-2"
              >
                View all applications
              </button>
            </div>
          </Card>
        </div>

        <Card title="System Alerts">
          <div className="space-y-4">
            <AlertItem 
              type="error" 
              title="Fraud Flag Triggered" 
              desc="APP-1024 showing multiple identity hits." 
              time="12m ago" 
            />
            <AlertItem 
              type="warning" 
              title="High Risk Drift" 
              desc="Portfolio risk level up by 0.4% this week." 
              time="2h ago" 
            />
            <AlertItem 
              type="info" 
              title="AI Model Update" 
              desc="LendFlow v2.4 successfully deployed." 
              time="5h ago" 
            />
            <AlertItem 
              type="success" 
              title="Closing Target Met" 
              desc="Daily funding goal reached ($2.4M)." 
              time="1d ago" 
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, icon, trend }: { label: string, value: string, icon: React.ReactNode, trend: string }) => (
  <Card className="hover:scale-[1.02] transition-transform">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-400 mb-1">{label}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="p-3 bg-gray-900 rounded-xl">
        {icon}
      </div>
    </div>
    <p className="mt-4 text-xs text-gray-500 flex items-center gap-1 font-medium">
      {trend}
    </p>
  </Card>
);

const AlertItem = ({ type, title, desc, time }: { type: 'error' | 'warning' | 'info' | 'success', title: string, desc: string, time: string }) => (
  <div className="flex gap-4 items-start pb-4 border-b border-gray-700 last:border-0 last:pb-0">
    <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
      type === 'error' ? 'bg-red-500' : 
      type === 'warning' ? 'bg-amber-500' : 
      type === 'info' ? 'bg-blue-500' : 'bg-emerald-500'
    }`}></div>
    <div className="min-w-0">
      <div className="flex items-center justify-between mb-0.5">
        <p className="text-xs font-bold uppercase tracking-wider">{title}</p>
        <span className="text-[10px] text-gray-600">{time}</span>
      </div>
      <p className="text-xs text-gray-400 truncate">{desc}</p>
    </div>
  </div>
);

export default Dashboard;
