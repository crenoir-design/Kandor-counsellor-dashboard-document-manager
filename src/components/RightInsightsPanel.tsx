import { TrendingUp, AlertTriangle, Upload, FileUp, Users, FileCheck, Clock } from 'lucide-react';
import { Badge } from './ui/badge';
import { useStyle } from './StyleProvider';

const stats = [
  { label: 'Total Students', value: '156', icon: Users, color: 'text-blue-400' },
  { label: 'Docs Uploaded Today', value: '23', icon: FileCheck, color: 'text-green-400' },
  { label: 'Expiring This Week', value: '12', icon: Clock, color: 'text-yellow-400' },
];

const alerts = [
  {
    id: '1',
    type: 'critical',
    message: 'Aisha Khan - Passport expires in 15 days',
    time: '2h ago',
  },
  {
    id: '2',
    type: 'warning',
    message: 'Omar Hassan - Bank statement older than 3 months',
    time: '5h ago',
  },
  {
    id: '3',
    type: 'info',
    message: 'Zara Qureshi - Conditional offer requirements updated',
    time: '1d ago',
  },
];

const uploadInbox = [
  {
    id: '1',
    studentName: 'Maya Patel',
    docType: 'Transcript',
    time: '5m ago',
  },
  {
    id: '2',
    studentName: 'Ali Rahman',
    docType: 'Bank Statement',
    time: '12m ago',
  },
  {
    id: '3',
    studentName: 'Sara Ahmed',
    docType: 'Passport',
    time: '1h ago',
  },
];

export default function RightInsightsPanel() {
  const style = useStyle();
  
  return (
    <div className={`w-96 ${style.bgTertiary} border-l ${style.borderDefault} overflow-y-auto`}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <TrendingUp className={`w-5 h-5 ${style.textAccent}`} />
            Overview
          </h3>
          <div className="space-y-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`${style.bgSecondary} ${style.borderRadius.card} p-4 border ${style.borderDefault} ${style.shadow.card}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 ${style.borderRadius.button} ${style.bgTertiary} ${stat.color}`}>
                      <stat.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm ${style.textSecondary}`}>{stat.label}</span>
                  </div>
                  <span className={`text-2xl ${style.textPrimary}`}>{stat.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <AlertTriangle className={`w-5 h-5 ${style.textAccent}`} />
            Alerts
          </h3>
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`${style.bgSecondary} ${style.borderRadius.button} p-3 border ${style.borderDefault} ${style.borderHover} ${style.shadow.card} transition-colors cursor-pointer`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      alert.type === 'critical'
                        ? style.statusError
                        : alert.type === 'warning'
                        ? style.statusWarning
                        : style.statusInfo
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${style.textPrimary} mb-1`}>{alert.message}</p>
                    <span className={`text-xs ${style.textSecondary}`}>{alert.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Inbox */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <Upload className={`w-5 h-5 ${style.textAccent}`} />
            Upload Inbox
            <Badge variant="secondary" className={`ml-auto ${style.accentPrimary} bg-opacity-20 ${style.textAccent} border ${style.borderDefault}`}>
              {uploadInbox.length}
            </Badge>
          </h3>
          <div className="space-y-2">
            {uploadInbox.map((item) => (
              <div
                key={item.id}
                className={`${style.bgSecondary} ${style.borderRadius.button} p-3 border ${style.borderDefault} ${style.borderHover} ${style.shadow.card} transition-colors`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className={`text-sm ${style.textPrimary}`}>{item.studentName}</p>
                    <p className={`text-xs ${style.textSecondary}`}>{item.docType}</p>
                  </div>
                  <span className={`text-xs ${style.textSecondary}`}>{item.time}</span>
                </div>
                <div className="flex gap-2">
                  <button className={`flex-1 px-3 py-1.5 ${style.borderRadius.button} ${style.accentPrimary} ${style.accentHover} ${style.accentText} text-xs transition-colors`}>
                    Verify
                  </button>
                  <button className={`flex-1 px-3 py-1.5 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} ${style.textSecondary} text-xs transition-colors border ${style.borderDefault}`}>
                    Assign
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 space-y-2">
            <button className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 ${style.borderRadius.button} ${style.accentPrimary} ${style.accentHover} ${style.accentText} ${style.shadow.button} transition-colors`}>
              <FileUp className="w-4 h-4" />
              Quick Import
            </button>
            <button className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 ${style.borderRadius.button} ${style.bgSecondary} ${style.bgHover} ${style.textSecondary} transition-colors border ${style.borderDefault}`}>
              <Upload className="w-4 h-4" />
              Bulk Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}