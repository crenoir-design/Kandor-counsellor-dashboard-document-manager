import { Users, FileUp, AlertTriangle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useStyle } from './StyleProvider';

type StatCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: string;
  color: string;
  onClick?: () => void;
};

function StatCard({ icon, label, value, trend, color, onClick }: StatCardProps) {
  const style = useStyle();
  
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] dark:${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-4 md:p-6 ${style.borderHover} ${style.shadow.card} transition-all w-full text-left cursor-pointer`}
      style={{ backdropFilter: style.backdropBlur }}
    >
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className={`p-2 md:p-3 ${style.borderRadius.button} ${color}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs ${style.textSecondary}`}>{trend}</span>
        )}
      </div>
      <div>
        <p className={`${style.textSecondary} text-xs md:text-sm mb-1`}>{label}</p>
        <p className={`${style.textPrimary} text-2xl md:text-3xl`}>{value}</p>
      </div>
    </motion.button>
  );
}

export default function DashboardStats() {
  const style = useStyle();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
    {
      icon: <Users className={`w-5 h-5 ${style.textAccent}`} />,
      label: 'Total Students',
      value: 156,
      trend: '+12 this month',
      color: `${style.accentPrimary}/20`,
      onClick: () => scrollToSection('students-section'),
    },
    {
      icon: <FileUp className={`w-5 h-5 ${style.statusInfo.replace('bg-', 'text-')}`} />,
      label: 'Documents Uploaded',
      value: '2,347',
      trend: '+89 this week',
      color: `${style.statusInfo}/20`,
      onClick: () => scrollToSection('recent-uploads-section'),
    },
    {
      icon: <Clock className={`w-5 h-5 ${style.statusWarning.replace('bg-', 'text-')}`} />,
      label: 'Expiring This Week',
      value: 23,
      trend: 'Needs attention',
      color: `${style.statusWarning}/20`,
      onClick: () => scrollToSection('docs-need-action-section'),
    },
    {
      icon: <AlertTriangle className={`w-5 h-5 ${style.statusError.replace('bg-', 'text-')}`} />,
      label: 'Alerts',
      value: 8,
      trend: '3 critical',
      color: `${style.statusError}/20`,
      onClick: () => scrollToSection('docs-need-action-section'),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}