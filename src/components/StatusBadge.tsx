import { Clock, Shield, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

type BadgeType = 'validity' | 'verification' | 'approval';
type ValidityStatus = 'valid' | 'expiring_soon' | 'expired' | 'outdated' | 'none';
type VerificationStatus = 'verified' | 'needs_verification' | 'mismatch' | 'none';
type ApprovalStatus = 'approved' | 'pending' | 'rejected' | 'not_required';

type StatusBadgeProps = {
  type: BadgeType;
  status: ValidityStatus | VerificationStatus | ApprovalStatus;
};

export default function StatusBadge({ type, status }: StatusBadgeProps) {
  const getConfig = () => {
    if (type === 'validity') {
      const configs = {
        valid: {
          icon: Shield,
          label: 'Valid',
          color: 'bg-green-500/20 text-white border-green-500/30',
        },
        expiring_soon: {
          icon: Clock,
          label: 'Expiring Soon',
          color: 'bg-yellow-500/20 text-white border-yellow-500/30',
        },
        expired: {
          icon: AlertCircle,
          label: 'Expired',
          color: 'bg-red-500/20 text-white border-red-500/30',
        },
        outdated: {
          icon: Clock,
          label: 'Outdated',
          color: 'bg-orange-500/20 text-white border-orange-500/30',
        },
      };
      return configs[status as ValidityStatus] || configs.valid;
    }

    if (type === 'verification') {
      const configs = {
        verified: {
          icon: CheckCircle,
          label: 'Verified',
          color: 'bg-blue-500/20 text-white border-blue-500/30',
        },
        needs_verification: {
          icon: AlertCircle,
          label: 'Needs Verification',
          color: 'bg-yellow-500/20 text-white border-yellow-500/30',
        },
        mismatch: {
          icon: XCircle,
          label: 'Mismatch',
          color: 'bg-red-500/20 text-white border-red-500/30',
        },
      };
      return configs[status as VerificationStatus] || configs.needs_verification;
    }

    if (type === 'approval') {
      const configs = {
        approved: {
          icon: CheckCircle,
          label: 'Approved',
          color: 'bg-green-500/20 text-white border-green-500/30',
        },
        pending: {
          icon: Clock,
          label: 'Pending',
          color: 'bg-yellow-500/20 text-white border-yellow-500/30',
        },
        rejected: {
          icon: XCircle,
          label: 'Rejected',
          color: 'bg-red-500/20 text-white border-red-500/30',
        },
      };
      return configs[status as ApprovalStatus] || configs.pending;
    }

    return {
      icon: AlertCircle,
      label: 'Unknown',
      color: 'bg-gray-500/20 text-white border-gray-500/30',
    };
  };

  const config = getConfig();
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.15 }}
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs ${config.color}`}
      role="status"
      aria-label={`${type}: ${config.label}`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{config.label}</span>
    </motion.div>
  );
}