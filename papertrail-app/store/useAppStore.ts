/**
 * PaperTrail AI — Global State Management (Zustand)
 * 
 * Single source of truth for all app state including user profile,
 * documents, compliance data, and collaboration threads.
 */

import { create } from 'zustand';

// ─── Type Definitions ───────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  gstNumber: string;
  panNumber: string;
  plan: 'starter' | 'pro' | 'ca_team';
  planActive: boolean;
  connectedPortals: {
    gstn: boolean;
    mca21: boolean;
    epfo: boolean;
  };
  notificationsEnabled: boolean;
  documentCount: number;
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'jpg' | 'png' | 'invoice' | 'form';
  uploadDate: string;
  status: 'processed' | 'pending' | 'flagged';
  size: string;
  extractedFields?: ExtractedField[];
  anomalies?: string[];
  hash?: string;
}

export interface ExtractedField {
  key: string;
  value: string;
  editable: boolean;
  confidence: number;
}

export interface Deadline {
  id: string;
  title: string;
  dueDate: string;
  daysRemaining: number;
  urgency: 'red' | 'amber' | 'green';
  category: string;
  description: string;
  penalty: string;
  completed: boolean;
}

export interface GovernmentForm {
  id: string;
  name: string;
  lastFilled: string;
  progress: number;
  status: 'complete' | 'partial' | 'not_started';
  fields: FormField[];
}

export interface FormField {
  key: string;
  label: string;
  value: string;
  source: 'ai' | 'manual' | 'empty';
  required: boolean;
}

export interface CollaborationThread {
  id: string;
  documentName: string;
  lastActivity: string;
  messageCount: number;
  unread: boolean;
  direction: 'sent' | 'received';
  status: 'pending' | 'approved' | 'changes_requested' | 'signed_off';
  messages: ThreadMessage[];
}

export interface ThreadMessage {
  id: string;
  sender: 'client' | 'ca';
  text: string;
  timestamp: string;
}

export interface AuditEntry {
  id: string;
  documentName: string;
  action: 'uploaded' | 'edited' | 'exported' | 'verified';
  user: string;
  timestamp: string;
  hash: string;
  blockchainAnchored: boolean;
  blockNumber?: string;
  tampered: boolean;
}

// ─── Store Interface ────────────────────────────────────────

interface AppState {
  // Auth
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  authMode: 'login' | 'signup';

  // User
  user: User;

  // Documents
  documents: Document[];
  currentUpload: {
    status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error';
    progress: number;
    extractedFields: ExtractedField[];
    anomalies: string[];
  };

  // Compliance
  complianceScore: number;
  deadlines: Deadline[];
  governmentForms: GovernmentForm[];

  // Collaboration
  threads: CollaborationThread[];

  // Audit
  auditEntries: AuditEntry[];

  // Actions
  setAuthenticated: (value: boolean) => void;
  setOnboardingComplete: () => void;
  setAuthMode: (mode: 'login' | 'signup') => void;
  updateUser: (updates: Partial<User>) => void;
  togglePortal: (portal: 'gstn' | 'mca21' | 'epfo') => void;
  addDocument: (doc: Document) => void;
  updateDocumentStatus: (id: string, status: Document['status']) => void;
  setUploadStatus: (status: AppState['currentUpload']['status']) => void;
  setExtractedFields: (fields: ExtractedField[]) => void;
  toggleDeadline: (id: string) => void;
  updateFormField: (formId: string, fieldKey: string, value: string) => void;
  addThreadMessage: (threadId: string, message: ThreadMessage) => void;
  updateThreadStatus: (threadId: string, status: CollaborationThread['status']) => void;
  logout: () => void;
}

// ─── Mock Data ──────────────────────────────────────────────

const mockUser: User = {
  id: '1',
  name: 'Arjun Mehta',
  email: 'arjun@mehtaenterprises.in',
  avatarInitials: 'AM',
  gstNumber: '27AABCU9603R1ZM',
  panNumber: 'AABCU9603R',
  plan: 'pro',
  planActive: true,
  connectedPortals: {
    gstn: true,
    mca21: true,
    epfo: false,
  },
  notificationsEnabled: true,
  documentCount: 47,
};

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'GST Invoice #4872',
    type: 'pdf',
    uploadDate: '2025-01-15',
    status: 'processed',
    size: '2.4 MB',
    hash: 'a7f3b2c1d4e5',
  },
  {
    id: '2',
    name: 'Bank Statement Q4',
    type: 'pdf',
    uploadDate: '2025-01-14',
    status: 'processed',
    size: '1.8 MB',
    hash: 'b8e4c3d2f6a7',
  },
  {
    id: '3',
    name: 'PAN Card - Updated',
    type: 'jpg',
    uploadDate: '2025-01-13',
    status: 'pending',
    size: '640 KB',
    hash: 'c9f5d4e3g7b8',
  },
  {
    id: '4',
    name: 'MSME Certificate',
    type: 'pdf',
    uploadDate: '2025-01-12',
    status: 'processed',
    size: '3.1 MB',
    hash: 'd0g6e5f4h8c9',
  },
  {
    id: '5',
    name: 'ITR-4 FY2024',
    type: 'pdf',
    uploadDate: '2025-01-10',
    status: 'flagged',
    size: '4.7 MB',
    anomalies: ['GST turnover mismatch with ITR reported income'],
    hash: 'e1h7f6g5i9d0',
  },
];

const mockDeadlines: Deadline[] = [
  {
    id: '1',
    title: 'GSTR-3B Filing',
    dueDate: '2025-01-20',
    daysRemaining: 2,
    urgency: 'red',
    category: 'GST',
    description: 'Monthly GST return for December 2024. Includes summary of outward and inward supplies.',
    penalty: 'Late fee of ₹50/day (CGST + SGST). Interest at 18% p.a. on outstanding tax.',
    completed: false,
  },
  {
    id: '2',
    title: 'TDS Return Q4',
    dueDate: '2025-01-25',
    daysRemaining: 5,
    urgency: 'amber',
    category: 'TDS',
    description: 'Quarterly TDS return for Q3 (Oct-Dec). Form 26Q for non-salary deductions.',
    penalty: 'Late filing fee of ₹200/day u/s 234E. Maximum penalty equal to TDS amount.',
    completed: false,
  },
  {
    id: '3',
    title: 'MCA AOC-4 Filing',
    dueDate: '2025-02-01',
    daysRemaining: 14,
    urgency: 'green',
    category: 'MCA',
    description: 'Annual filing of financial statements with Registrar of Companies.',
    penalty: 'Additional fee of ₹100/day of delay. No maximum cap.',
    completed: false,
  },
  {
    id: '4',
    title: 'GSTR-1 Filing',
    dueDate: '2025-02-11',
    daysRemaining: 24,
    urgency: 'green',
    category: 'GST',
    description: 'Monthly statement of outward supplies for January 2025.',
    penalty: 'Late fee of ₹50/day (CGST + SGST). Capped at ₹5,000 per return.',
    completed: false,
  },
  {
    id: '5',
    title: 'EPF Monthly Return',
    dueDate: '2025-01-22',
    daysRemaining: 4,
    urgency: 'amber',
    category: 'EPFO',
    description: 'Monthly EPF/EPS contribution for December 2024 employees.',
    penalty: 'Damages ranging from 5% to 25% of arrears depending on delay period.',
    completed: false,
  },
];

const mockForms: GovernmentForm[] = [
  {
    id: '1',
    name: 'GSTR-1',
    lastFilled: '2024-12-11',
    progress: 85,
    status: 'partial',
    fields: [
      { key: 'gstin', label: 'GSTIN', value: '27AABCU9603R1ZM', source: 'ai', required: true },
      { key: 'legal_name', label: 'Legal Name', value: 'Mehta Enterprises Pvt Ltd', source: 'ai', required: true },
      { key: 'period', label: 'Return Period', value: 'January 2025', source: 'ai', required: true },
      { key: 'b2b_invoices', label: 'B2B Invoices', value: '₹12,45,000', source: 'ai', required: true },
      { key: 'b2c_invoices', label: 'B2C Invoices', value: '₹3,72,000', source: 'ai', required: true },
      { key: 'credit_debit', label: 'Credit/Debit Notes', value: '', source: 'empty', required: false },
      { key: 'hsn_summary', label: 'HSN Summary', value: '', source: 'empty', required: true },
    ],
  },
  {
    id: '2',
    name: 'GSTR-3B',
    lastFilled: '2024-12-20',
    progress: 100,
    status: 'complete',
    fields: [
      { key: 'gstin', label: 'GSTIN', value: '27AABCU9603R1ZM', source: 'ai', required: true },
      { key: 'outward_taxable', label: 'Outward Taxable Supplies', value: '₹16,17,000', source: 'ai', required: true },
      { key: 'outward_zero', label: 'Zero Rated Supplies', value: '₹0', source: 'ai', required: true },
      { key: 'itc_igst', label: 'ITC Available - IGST', value: '₹1,24,500', source: 'ai', required: true },
      { key: 'itc_cgst', label: 'ITC Available - CGST', value: '₹62,250', source: 'ai', required: true },
      { key: 'itc_sgst', label: 'ITC Available - SGST', value: '₹62,250', source: 'ai', required: true },
      { key: 'tax_payable', label: 'Tax Payable', value: '₹42,060', source: 'ai', required: true },
    ],
  },
  {
    id: '3',
    name: 'MSME Registration',
    lastFilled: '2024-06-15',
    progress: 60,
    status: 'partial',
    fields: [
      { key: 'aadhaar', label: 'Aadhaar Number', value: '****-****-4521', source: 'ai', required: true },
      { key: 'pan', label: 'PAN', value: 'AABCU9603R', source: 'ai', required: true },
      { key: 'enterprise_name', label: 'Enterprise Name', value: 'Mehta Enterprises Pvt Ltd', source: 'ai', required: true },
      { key: 'classification', label: 'Classification', value: '', source: 'empty', required: true },
      { key: 'investment', label: 'Investment in Plant & Machinery', value: '', source: 'empty', required: true },
      { key: 'turnover', label: 'Annual Turnover', value: '₹4.2 Cr', source: 'ai', required: true },
    ],
  },
  {
    id: '4',
    name: 'EPFO ECR',
    lastFilled: '2024-12-15',
    progress: 90,
    status: 'partial',
    fields: [
      { key: 'establishment_id', label: 'Establishment ID', value: 'MHBAN0012345', source: 'ai', required: true },
      { key: 'wage_month', label: 'Wage Month', value: 'December 2024', source: 'ai', required: true },
      { key: 'total_employees', label: 'Total Employees', value: '24', source: 'ai', required: true },
      { key: 'gross_wages', label: 'Gross Wages', value: '₹8,40,000', source: 'ai', required: true },
      { key: 'epf_contribution', label: 'EPF Contribution', value: '₹1,00,800', source: 'ai', required: true },
      { key: 'eps_contribution', label: 'EPS Contribution', value: '', source: 'empty', required: true },
    ],
  },
  {
    id: '5',
    name: 'MCA AOC-4',
    lastFilled: '2024-10-30',
    progress: 40,
    status: 'partial',
    fields: [
      { key: 'cin', label: 'CIN', value: 'U74999MH2019PTC123456', source: 'ai', required: true },
      { key: 'company_name', label: 'Company Name', value: 'Mehta Enterprises Pvt Ltd', source: 'ai', required: true },
      { key: 'financial_year', label: 'Financial Year', value: '2024-25', source: 'ai', required: true },
      { key: 'revenue', label: 'Revenue from Operations', value: '', source: 'empty', required: true },
      { key: 'net_profit', label: 'Net Profit/Loss', value: '', source: 'empty', required: true },
      { key: 'total_assets', label: 'Total Assets', value: '', source: 'empty', required: true },
    ],
  },
  {
    id: '6',
    name: 'GSTR-9',
    lastFilled: '2024-03-31',
    progress: 20,
    status: 'not_started',
    fields: [
      { key: 'gstin', label: 'GSTIN', value: '27AABCU9603R1ZM', source: 'ai', required: true },
      { key: 'legal_name', label: 'Legal Name', value: 'Mehta Enterprises Pvt Ltd', source: 'ai', required: true },
      { key: 'total_outward', label: 'Total Outward Supplies', value: '', source: 'empty', required: true },
      { key: 'total_inward', label: 'Total Inward Supplies', value: '', source: 'empty', required: true },
      { key: 'tax_paid', label: 'Tax Paid During Year', value: '', source: 'empty', required: true },
      { key: 'itc_claimed', label: 'ITC Claimed', value: '', source: 'empty', required: true },
    ],
  },
];

const mockThreads: CollaborationThread[] = [
  {
    id: '1',
    documentName: 'GSTR-3B Dec 2024',
    lastActivity: '2 hours ago',
    messageCount: 5,
    unread: true,
    direction: 'sent',
    status: 'changes_requested',
    messages: [
      { id: '1', sender: 'client', text: 'Hi Rajesh, please review the GSTR-3B for December. I\'ve uploaded all invoices.', timestamp: '10:30 AM' },
      { id: '2', sender: 'ca', text: 'Thanks Arjun. I see a discrepancy in the B2B section — invoice #4872 shows ₹1,24,500 but your purchase register has ₹1,22,000.', timestamp: '11:15 AM' },
      { id: '3', sender: 'client', text: 'Let me check that. It might be the revised invoice from Patel Trading.', timestamp: '11:45 AM' },
      { id: '4', sender: 'ca', text: 'Please upload the revised invoice. I\'ll hold filing until then.', timestamp: '12:00 PM' },
      { id: '5', sender: 'client', text: 'Uploaded. Please check now.', timestamp: '2:30 PM' },
    ],
  },
  {
    id: '2',
    documentName: 'ITR-4 FY2024',
    lastActivity: '1 day ago',
    messageCount: 3,
    unread: false,
    direction: 'sent',
    status: 'approved',
    messages: [
      { id: '1', sender: 'client', text: 'Rajesh, the ITR-4 is ready for your review.', timestamp: 'Yesterday, 9:00 AM' },
      { id: '2', sender: 'ca', text: 'Reviewed and everything looks good. The turnover matches GST returns. Approved for filing.', timestamp: 'Yesterday, 3:00 PM' },
      { id: '3', sender: 'client', text: 'Great, filing now. Thanks!', timestamp: 'Yesterday, 3:15 PM' },
    ],
  },
  {
    id: '3',
    documentName: 'TDS Certificates',
    lastActivity: '3 days ago',
    messageCount: 2,
    unread: true,
    direction: 'received',
    status: 'pending',
    messages: [
      { id: '1', sender: 'ca', text: 'Arjun, I need Form 16A from your major clients for Q3. Can you collect and upload them?', timestamp: '3 days ago' },
      { id: '2', sender: 'client', text: 'Will get them by Friday.', timestamp: '3 days ago' },
    ],
  },
];

const mockAuditEntries: AuditEntry[] = [
  {
    id: '1',
    documentName: 'GST Invoice #4872',
    action: 'uploaded',
    user: 'Arjun Mehta',
    timestamp: '2025-01-15 10:30 AM',
    hash: 'a7f3b2c1d4e5f6a8b9c0d1e2f3a4b5c6',
    blockchainAnchored: true,
    blockNumber: '18,492,304',
    tampered: false,
  },
  {
    id: '2',
    documentName: 'GST Invoice #4872',
    action: 'verified',
    user: 'System',
    timestamp: '2025-01-15 10:31 AM',
    hash: 'a7f3b2c1d4e5f6a8b9c0d1e2f3a4b5c6',
    blockchainAnchored: true,
    blockNumber: '18,492,304',
    tampered: false,
  },
  {
    id: '3',
    documentName: 'Bank Statement Q4',
    action: 'uploaded',
    user: 'Arjun Mehta',
    timestamp: '2025-01-14 02:15 PM',
    hash: 'b8e4c3d2f6a7g8h9i0j1k2l3m4n5o6p7',
    blockchainAnchored: true,
    blockNumber: '18,491,287',
    tampered: false,
  },
  {
    id: '4',
    documentName: 'Bank Statement Q4',
    action: 'edited',
    user: 'Arjun Mehta',
    timestamp: '2025-01-14 03:00 PM',
    hash: 'x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4',
    blockchainAnchored: false,
    tampered: false,
  },
  {
    id: '5',
    documentName: 'ITR-4 FY2024',
    action: 'exported',
    user: 'Arjun Mehta',
    timestamp: '2025-01-10 11:00 AM',
    hash: 'e1h7f6g5i9d0j1k2l3m4n5o6p7q8r9s0',
    blockchainAnchored: true,
    blockNumber: '18,488,912',
    tampered: true,
  },
  {
    id: '6',
    documentName: 'MSME Certificate',
    action: 'uploaded',
    user: 'Arjun Mehta',
    timestamp: '2025-01-12 09:45 AM',
    hash: 'd0g6e5f4h8c9i0j1k2l3m4n5o6p7q8r9',
    blockchainAnchored: true,
    blockNumber: '18,490,156',
    tampered: false,
  },
];

// ─── Store Creation ─────────────────────────────────────────

export const useAppStore = create<AppState>((set) => ({
  // Auth
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  authMode: 'login',

  // User
  user: mockUser,

  // Documents
  documents: mockDocuments,
  currentUpload: {
    status: 'idle',
    progress: 0,
    extractedFields: [],
    anomalies: [],
  },

  // Compliance
  complianceScore: 82,
  deadlines: mockDeadlines,
  governmentForms: mockForms,

  // Collaboration
  threads: mockThreads,

  // Audit
  auditEntries: mockAuditEntries,

  // Actions
  setAuthenticated: (value) => set({ isAuthenticated: value }),

  setOnboardingComplete: () => set({ hasCompletedOnboarding: true }),

  setAuthMode: (mode) => set({ authMode: mode }),

  updateUser: (updates) =>
    set((state) => ({ user: { ...state.user, ...updates } })),

  togglePortal: (portal) =>
    set((state) => ({
      user: {
        ...state.user,
        connectedPortals: {
          ...state.user.connectedPortals,
          [portal]: !state.user.connectedPortals[portal],
        },
      },
    })),

  addDocument: (doc) =>
    set((state) => ({ documents: [doc, ...state.documents] })),

  updateDocumentStatus: (id, status) =>
    set((state) => ({
      documents: state.documents.map((d) =>
        d.id === id ? { ...d, status } : d
      ),
    })),

  setUploadStatus: (status) =>
    set((state) => ({
      currentUpload: { ...state.currentUpload, status },
    })),

  setExtractedFields: (fields) =>
    set((state) => ({
      currentUpload: { ...state.currentUpload, extractedFields: fields, status: 'complete' },
    })),

  toggleDeadline: (id) =>
    set((state) => ({
      deadlines: state.deadlines.map((d) =>
        d.id === id ? { ...d, completed: !d.completed } : d
      ),
    })),

  updateFormField: (formId, fieldKey, value) =>
    set((state) => ({
      governmentForms: state.governmentForms.map((f) =>
        f.id === formId
          ? {
              ...f,
              fields: f.fields.map((field) =>
                field.key === fieldKey ? { ...field, value, source: 'manual' as const } : field
              ),
            }
          : f
      ),
    })),

  addThreadMessage: (threadId, message) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId
          ? { ...t, messages: [...t.messages, message], messageCount: t.messageCount + 1, lastActivity: 'Just now' }
          : t
      ),
    })),

  updateThreadStatus: (threadId, status) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, status } : t
      ),
    })),

  logout: () =>
    set({ isAuthenticated: false }),
}));
