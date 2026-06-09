/**
 * PaperTrail AI — API Utility Layer
 * 
 * Handles all HTTP requests with mock data fallbacks
 * for development and demo purposes.
 */

import { ExtractedField } from '../store/useAppStore';

const API_BASE = 'https://api.papertrail.ai/v1';
const MOCK_DELAY = 800;

// ─── Helpers ────────────────────────────────────────────────

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mockResponse = async <T>(data: T, delayMs = MOCK_DELAY): Promise<T> => {
  await delay(delayMs);
  return data;
};

// ─── Auth API ───────────────────────────────────────────────

export const authAPI = {
  login: async (email: string, password: string) => {
    return mockResponse({
      success: true,
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        name: 'Arjun Mehta',
        email,
      },
    });
  },

  signup: async (name: string, email: string, password: string) => {
    return mockResponse({
      success: true,
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        name,
        email,
      },
    });
  },

  loginWithGoogle: async () => {
    return mockResponse({
      success: true,
      token: 'mock-google-jwt-token-' + Date.now(),
      user: {
        id: '1',
        name: 'Arjun Mehta',
        email: 'arjun@mehtaenterprises.in',
      },
    });
  },

  forgotPassword: async (email: string) => {
    return mockResponse({
      success: true,
      message: 'Password reset link sent to ' + email,
    });
  },
};

// ─── Documents API ──────────────────────────────────────────

export const documentsAPI = {
  upload: async (fileUri: string, fileName: string) => {
    return mockResponse({
      success: true,
      documentId: 'doc-' + Date.now(),
      status: 'processing' as const,
    }, 1500);
  },

  extractFields: async (documentId: string): Promise<ExtractedField[]> => {
    const fields: ExtractedField[] = [
      { key: 'GSTIN', value: '27AABCU9603R1ZM', editable: true, confidence: 0.99 },
      { key: 'PAN', value: 'AABCU9603R', editable: true, confidence: 0.98 },
      { key: 'Invoice Number', value: 'INV-2025-04872', editable: true, confidence: 0.97 },
      { key: 'Invoice Date', value: '15-Jan-2025', editable: true, confidence: 0.99 },
      { key: 'Supplier Name', value: 'Patel Trading Co.', editable: true, confidence: 0.96 },
      { key: 'Taxable Amount', value: '₹1,24,500.00', editable: true, confidence: 0.98 },
      { key: 'CGST (9%)', value: '₹11,205.00', editable: true, confidence: 0.97 },
      { key: 'SGST (9%)', value: '₹11,205.00', editable: true, confidence: 0.97 },
      { key: 'Total Amount', value: '₹1,46,910.00', editable: true, confidence: 0.99 },
      { key: 'HSN Code', value: '8471', editable: true, confidence: 0.94 },
      { key: 'Place of Supply', value: 'Maharashtra (27)', editable: true, confidence: 0.95 },
      { key: 'Bank Account', value: 'HDFC ****4521', editable: false, confidence: 0.92 },
    ];

    return mockResponse(fields, 3000);
  },

  checkAnomalies: async (documentId: string) => {
    return mockResponse({
      anomalies: [
        'GST number on invoice doesn\'t match your registered PAN profile. Review before submitting.',
      ],
      severity: 'warning' as const,
    }, 1000);
  },

  getAll: async () => {
    return mockResponse({
      documents: [],
      total: 47,
      page: 1,
    });
  },

  exportToPortal: async (documentId: string, portal: string) => {
    return mockResponse({
      success: true,
      message: `Document exported to ${portal} successfully.`,
      referenceId: 'REF-' + Date.now(),
    }, 2000);
  },
};

// ─── Compliance API ─────────────────────────────────────────

export const complianceAPI = {
  getScore: async () => {
    return mockResponse({
      score: 82,
      breakdown: {
        gst: 90,
        tds: 75,
        mca: 80,
        epfo: 85,
      },
      itemsNeedingAttention: 3,
    });
  },

  getDeadlines: async (month?: number, year?: number) => {
    return mockResponse({
      deadlines: [],
    });
  },

  setReminder: async (deadlineId: string, reminderDate: string) => {
    return mockResponse({
      success: true,
      message: 'Reminder set successfully.',
    });
  },
};

// ─── Forms API ──────────────────────────────────────────────

export const formsAPI = {
  getAvailable: async () => {
    return mockResponse({
      forms: [],
    });
  },

  autofill: async (formId: string) => {
    return mockResponse({
      success: true,
      filledFields: 12,
      totalFields: 15,
      progress: 80,
    }, 2000);
  },

  exportToGSTN: async (formId: string) => {
    return mockResponse({
      success: true,
      message: 'Form exported to GSTN portal.',
      arn: 'ARN-' + Date.now(),
    }, 3000);
  },
};

// ─── Collaboration API ──────────────────────────────────────

export const collaborationAPI = {
  getThreads: async () => {
    return mockResponse({
      threads: [],
    });
  },

  sendMessage: async (threadId: string, message: string) => {
    return mockResponse({
      success: true,
      messageId: 'msg-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  },

  updateStatus: async (threadId: string, status: string) => {
    return mockResponse({
      success: true,
    });
  },
};

// ─── Audit API ──────────────────────────────────────────────

export const auditAPI = {
  getEntries: async (documentId?: string) => {
    return mockResponse({
      entries: [],
    });
  },

  verifyIntegrity: async (documentId: string) => {
    return mockResponse({
      verified: true,
      hash: 'a7f3b2c1d4e5f6a8b9c0d1e2f3a4b5c6',
      blockchainStatus: 'anchored',
      blockNumber: '18,492,304',
      network: 'Ethereum',
      timestamp: '2025-01-15T10:31:00Z',
    }, 1500);
  },
};

// ─── Notifications API ──────────────────────────────────────

export const notificationsAPI = {
  getUnread: async () => {
    return mockResponse({
      count: 3,
      notifications: [
        {
          id: '1',
          title: 'GSTR-3B due in 2 days',
          body: 'File your December return before Jan 20.',
          timestamp: '1 hour ago',
          read: false,
        },
        {
          id: '2',
          title: 'Document processed',
          body: 'GST Invoice #4872 has been processed successfully.',
          timestamp: '3 hours ago',
          read: false,
        },
        {
          id: '3',
          title: 'CA comment on ITR-4',
          body: 'Rajesh Patel left a comment on your ITR-4.',
          timestamp: '1 day ago',
          read: false,
        },
      ],
    });
  },
};
