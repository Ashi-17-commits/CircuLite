import type { User, Business, Batch, Item, Report } from './types';

export const mockBusinessUser: User = {
  id: 'user-1',
  name: 'Eco Threads Co.',
  email: 'contact@ecothreads.com',
  avatarUrl: 'https://picsum.photos/seed/101/100/100',
  role: 'business',
  businessId: 'business-1',
};

export const mockAdminUser: User = {
  id: 'admin-1',
  name: 'Alex Johnson',
  email: 'alex@circulite.io',
  avatarUrl: 'https://picsum.photos/seed/102/100/100',
  role: 'admin',
};

export const mockBusinesses: Business[] = [
  {
    id: 'business-1',
    name: 'Eco Threads Co.',
    address: '123 Green Way, Eco City',
    contactPerson: 'Sarah Chen',
    email: 'contact@ecothreads.com',
    subscriptionPlan: 'premium',
    csrSponsor: 'GreenVision Inc.',
  },
  {
    id: 'business-2',
    name: 'Tech Reborn',
    address: '456 Circuit Ave, Techville',
    contactPerson: 'Mike Rivera',
    email: 'support@techreborn.com',
    subscriptionPlan: 'basic',
    csrSponsor: null,
  },
  {
    id: 'business-3',
    name: 'The Daily Grind',
    address: '789 Coffee Bean Blvd, Brewtown',
    contactPerson: 'Jessica Lee',
    email: 'manager@dailygrind.com',
    subscriptionPlan: 'premium',
    csrSponsor: 'Earthly Goods',
  },
];

export const mockBatches: Batch[] = [
  {
    id: 'batch-001',
    businessId: 'business-1',
    createdAt: '2024-07-15T10:00:00Z',
    pickupDate: '2024-07-20',
    status: 'completed',
    totalItems: 150,
    circularityPercent: 85,
  },
  {
    id: 'batch-002',
    businessId: 'business-1',
    createdAt: '2024-07-18T14:30:00Z',
    pickupDate: '2024-07-22',
    status: 'in_progress',
    totalItems: 200,
    circularityPercent: 78,
  },
  {
    id: 'batch-003',
    businessId: 'business-1',
    createdAt: '2024-07-25T09:00:00Z',
    pickupDate: '2024-07-28',
    status: 'pending',
    totalItems: 120,
    circularityPercent: 0,
  },
    {
    id: 'batch-004',
    businessId: 'business-2',
    createdAt: '2024-07-26T11:00:00Z',
    pickupDate: '2024-07-30',
    status: 'pending',
    totalItems: 300,
    circularityPercent: 0,
  },
];

export const mockItems: Item[] = [
  // Items for batch-001
  ...Array.from({ length: 50 }, (_, i) => ({
    id: `item-1-${i}`, batchId: 'batch-001', businessId: 'business-1', itemType: 'textiles', category: 'recyclable', status: 'completed', qrCode: `qr-1-${i}`
  }) as Item),
  ...Array.from({ length: 40 }, (_, i) => ({
    id: `item-1-${i+50}`, batchId: 'batch-001', businessId: 'business-1', itemType: 'packaging', category: 'reusable', status: 'completed', qrCode: `qr-1-${i+50}`
  }) as Item),
  ...Array.from({ length: 37 }, (_, i) => ({
    id: `item-1-${i+90}`, batchId: 'batch-001', businessId: 'business-1', itemType: 'other', category: 'repurposable', status: 'completed', qrCode: `qr-1-${i+90}`
  }) as Item),
  ...Array.from({ length: 23 }, (_, i) => ({
    id: `item-1-${i+127}`, batchId: 'batch-001', businessId: 'business-1', itemType: 'textiles', category: 'repairable', status: 'routed', qrCode: `qr-1-${i+127}`
  }) as Item),

  // Items for batch-002
    ...Array.from({ length: 100 }, (_, i) => ({
    id: `item-2-${i}`, batchId: 'batch-002', businessId: 'business-1', itemType: 'electronics', category: 'repairable', status: 'sorted', qrCode: `qr-2-${i}`
  }) as Item),
    ...Array.from({ length: 100 }, (_, i) => ({
    id: `item-2-${i+100}`, batchId: 'batch-002', businessId: 'business-1', itemType: 'packaging', category: 'recyclable', status: 'collected', qrCode: `qr-2-${i+100}`
  }) as Item),
];


export const mockReports: Report[] = [
  {
    id: 'report-1',
    businessId: 'business-1',
    period: '2024-06',
    totalItems: 540,
    repairedCount: 120,
    reusedCount: 150,
    recycledCount: 200,
    repurposedCount: 50,
    circularityPercent: 96,
  },
  {
    id: 'report-2',
    businessId: 'business-1',
    period: '2024-05',
    totalItems: 480,
    repairedCount: 100,
    reusedCount: 130,
    recycledCount: 180,
    repurposedCount: 40,
    circularityPercent: 94,
  },
  {
    id: 'report-3',
    businessId: 'business-1',
    period: '2024-04',
    totalItems: 510,
    repairedCount: 110,
    reusedCount: 140,
    recycledCount: 190,
    repurposedCount: 45,
    circularityPercent: 93,
  },
];


export const mockChartData = [
    { month: 'Jan', repaired: 80, reused: 120, recycled: 220, repurposed: 40 },
    { month: 'Feb', repaired: 90, reused: 130, recycled: 240, repurposed: 45 },
    { month: 'Mar', repaired: 85, reused: 140, recycled: 230, repurposed: 50 },
    { month: 'Apr', repaired: 110, reused: 140, recycled: 190, repurposed: 45 },
    { month: 'May', repaired: 100, reused: 130, recycled: 180, repurposed: 40 },
    { month: 'Jun', repaired: 120, reused: 150, recycled: 200, repurposed: 50 },
];
