export type Document = {
  id: string;
  filename: string;
  type: 'passport' | 'transcript' | 'bank_statement' | 'lor' | 'sop' | 'other';
  category: string;
  uploaderName: string;
  uploadedAt: string;
  size: string;
  versionNumber: number;
  isFinal: boolean;
  validityStatus: 'valid' | 'expiring_soon' | 'expired' | 'outdated' | 'none';
  verificationStatus: 'verified' | 'needs_verification' | 'mismatch' | 'none';
  approvalStatus: 'approved' | 'pending' | 'rejected' | 'not_required';
  linkedUniversities: Array<{
    id: string;
    name: string;
    required: boolean;
  }>;
};

export type Student = {
  id: string;
  name: string;
  photo: string;
  grade: string;
  lastActive: string;
  completionProgress: number;
  readiness: number;
  status: 'on_track' | 'needs_help' | 'critical';
  nextCriticalDoc?: string;
  isFavorite: boolean;
};
