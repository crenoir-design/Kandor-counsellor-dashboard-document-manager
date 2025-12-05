import { AlertTriangle, School, Activity, Lock, Send } from 'lucide-react';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { useStyle } from './StyleProvider';

type StudentInsightsPanelProps = {
  studentId: string;
};

const alerts = [
  {
    id: '1',
    type: 'critical',
    message: 'Passport expires in 15 days',
    action: 'Request new passport upload',
  },
  {
    id: '2',
    type: 'warning',
    message: 'Bank statement is 4 months old',
    action: 'Request updated statement',
  },
  {
    id: '3',
    type: 'info',
    message: 'Harvard requires additional LOR',
    action: 'Upload document',
  },
];

const universities = [
  { id: 'u1', name: 'Harvard University', required: 12, uploaded: 12, missing: 0 },
  { id: 'u2', name: 'MIT', required: 10, uploaded: 9, missing: 1 },
  { id: 'u3', name: 'Stanford', required: 11, uploaded: 10, missing: 1 },
];

const auditLog = [
  { action: 'Approved Passport', user: 'Angel Noah', time: '2h ago' },
  { action: 'Uploaded Transcript v3', user: 'Aisha Khan', time: '5h ago' },
  { action: 'Verified Bank Statement', user: 'Angel Noah', time: '1d ago' },
  { action: 'Uploaded LOR from Dr. Smith', user: 'Aisha Khan', time: '2d ago' },
  { action: 'Approved SOP', user: 'Angel Noah', time: '3d ago' },
];

export default function StudentInsightsPanel({ studentId }: StudentInsightsPanelProps) {
  const style = useStyle();
  const [selectedUni, setSelectedUni] = useState('');

  return (
    <div className={`hidden lg:block w-80 xl:w-96 ${style.bgTertiary} border-l ${style.borderDefault} overflow-y-auto flex-shrink-0`}>
      <div className="p-6 space-y-6">
        {/* Alerts */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            Alerts
          </h3>
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 ${style.borderRadius.card} ${style.bgSecondary} border ${style.borderDefault}`}
              >
                <div className="flex items-start gap-2 mb-2">
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      alert.type === 'critical'
                        ? 'bg-red-500'
                        : alert.type === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                    }`}
                  />
                  <p className={`text-sm ${style.textPrimary} flex-1`}>{alert.message}</p>
                </div>
                <button className={`w-full px-3 py-1.5 ${style.borderRadius.button} ${style.accentPrimary}/20 hover:${style.accentPrimary}/30 ${style.textAccent} text-xs transition-colors`}>
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* University Mapping */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <School className={`w-5 h-5 ${style.textAccent}`} />
            University Mapping
          </h3>
          <div className="space-y-2">
            {universities.map((uni) => (
              <div
                key={uni.id}
                className={`p-3 ${style.borderRadius.card} ${style.bgSecondary} border ${style.borderDefault}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm ${style.textPrimary} truncate`}>{uni.name}</span>
                  {uni.missing > 0 && (
                    <Badge variant="destructive" className="text-xs flex-shrink-0 ml-2">
                      {uni.missing} missing
                    </Badge>
                  )}
                </div>
                <div className={`flex items-center gap-2 text-xs ${style.textSecondary}`}>
                  <span>{uni.uploaded} / {uni.required}</span>
                  <div className={`flex-1 h-1.5 ${style.bgPrimary} rounded-full overflow-hidden`}>
                    <div
                      className={`h-full ${style.accentPrimary} rounded-full`}
                      style={{ width: `${(uni.uploaded / uni.required) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Send Bundle */}
        <div className={`p-4 ${style.borderRadius.card} ${style.accentPrimary}/10 border border-[#573B76]/30`}>
          <h4 className={`${style.textPrimary} mb-3 flex items-center gap-2`}>
            <Send className="w-4 h-4" />
            Send Document Bundle
          </h4>
          <select
            value={selectedUni}
            onChange={(e) => setSelectedUni(e.target.value)}
            className={`w-full ${style.bgSecondary} ${style.textPrimary} ${style.borderRadius.input} px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3 border ${style.borderDefault}`}
          >
            <option value="">Select university...</option>
            {universities.map((uni) => (
              <option key={uni.id} value={uni.id}>
                {uni.name}
              </option>
            ))}
          </select>
          <button
            disabled={!selectedUni}
            className={`w-full px-4 py-2 ${style.borderRadius.button} ${style.accentPrimary} ${style.accentHover} disabled:${style.accentPrimary}/50 ${style.accentText} transition-colors text-sm`}
          >
            Validate & Send
          </button>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <button className={`w-full flex items-center gap-2 px-4 py-2.5 ${style.borderRadius.card} ${style.bgSecondary} ${style.bgHover} ${style.textPrimary} transition-colors border ${style.borderDefault} text-sm`}>
            <Lock className="w-4 h-4" />
            Lock All Final Versions
          </button>
        </div>

        {/* Audit Log */}
        <div>
          <h3 className={`${style.textPrimary} mb-4 flex items-center gap-2`}>
            <Activity className={`w-5 h-5 ${style.textAccent}`} />
            Recent Activity
          </h3>
          <div className="space-y-2">
            {auditLog.map((entry, index) => (
              <div
                key={index}
                className={`p-3 ${style.borderRadius.card} ${style.bgSecondary} border ${style.borderDefault}`}
              >
                <p className={`text-sm ${style.textPrimary} mb-1`}>{entry.action}</p>
                <div className={`flex items-center justify-between text-xs ${style.textSecondary}`}>
                  <span>{entry.user}</span>
                  <span>{entry.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}