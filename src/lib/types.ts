export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'business' | 'admin';
  businessId?: string;
};

export type Business = {
  id: string;
  name:string;
  address: string;
  contactPerson: string;
  email: string;
  subscriptionPlan: 'basic' | 'premium';
  csrSponsor: string | null;
};

export type Batch = {
  id: string;
  businessId: string;
  createdAt: string;
  pickupDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  totalItems: number;
  circularityPercent: number;
};

export type Item = {
  id: string;
  batchId: string;
  businessId: string;
  itemType: 'electronics' | 'packaging' | 'textiles' | 'organics' | 'other';
  category: 'repairable' | 'reusable' | 'recyclable' | 'repurposable';
  status: 'collected' | 'sorted' | 'routed' | 'completed';
  qrCode: string;
};

export type Report = {
  id: string;
  businessId: string;
  period: string; // e.g. "2025-01"
  totalItems: number;
  repairedCount: number;
  reusedCount: number;
  recycledCount: number;
  repurposedCount: number;
  circularityPercent: number;
};
