import { formatDateIN } from './errorDiagnostics';

export type InvoiceStatus = 'approved' | 'pending' | 'rejected' | 'processing';

export interface LineItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  amount: number;
  gstRate: number;
  gstAmount: number;
}

export interface Invoice {
  id: string;
  billNumber: string;
  vendorName: string;
  vendorGSTIN: string;
  vendorAddress: string;
  vendorPhone: string;
  buyerName: string;
  buyerGSTIN: string;
  date: string;
  dueDate: string;
  lineItems: LineItem[];
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
  status: InvoiceStatus;
  hasMathMismatch: boolean;
  isDuplicate: boolean;
  uploadedAt: string;
  approvedAt?: string;
  expiresAt: string;
  imageUrl: string;
  vehicleNumber?: string;
  transportMode?: string;
  poNumber?: string;
  notes?: string;
  exportedFormats: string[];
}

const now = new Date('2026-08-06T00:51:05');

function daysAgo(n: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - n);
  return formatDateIN(d);
}

function expiryDate(uploadedDaysAgo: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - uploadedDaysAgo + 30);
  return formatDateIN(d);
}

export const mockInvoices: Invoice[] = [
{
  id: 'inv-001',
  billNumber: 'GST/2026/08/4471',
  vendorName: 'Mehta Steel Traders',
  vendorGSTIN: '27AAACM1234A1ZX',
  vendorAddress: 'Plot 14, MIDC Industrial Area, Pune 411019',
  vendorPhone: '+91 98765 43210',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(1),
  dueDate: daysAgo(-14),
  lineItems: [
  { id: 'li-001-1', description: 'MS Angle 50x50x6mm', hsn: '7216', qty: 120, unit: 'KG', rate: 78.5, amount: 9420, gstRate: 18, gstAmount: 1695.6 },
  { id: 'li-001-2', description: 'MS Flat Bar 50x6mm', hsn: '7214', qty: 85, unit: 'KG', rate: 76.0, amount: 6460, gstRate: 18, gstAmount: 1162.8 },
  { id: 'li-001-3', description: 'GI Pipe 2 inch SCH40', hsn: '7306', qty: 40, unit: 'MTR', rate: 245.0, amount: 9800, gstRate: 18, gstAmount: 1764 }],

  subtotal: 25680,
  taxAmount: 4622.4,
  grandTotal: 30302.4,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(1),
  approvedAt: daysAgo(1),
  expiresAt: expiryDate(1),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebac49ac-1769450005277.png",
  vehicleNumber: 'MH12-AB-3456',
  transportMode: 'Road',
  poNumber: 'PO/2026/0891',
  exportedFormats: ['PDF', 'Excel'],
  notes: ''
},
{
  id: 'inv-002',
  billNumber: 'INV-2026-0034',
  vendorName: 'Sharma Electricals',
  vendorGSTIN: '09AAHCS9012C1ZT',
  vendorAddress: '22 Nehru Market, Kanpur 208001',
  vendorPhone: '+91 91234 56789',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(2),
  dueDate: daysAgo(-13),
  lineItems: [
  { id: 'li-002-1', description: 'Polycab 4mm Copper Wire (90m)', hsn: '8544', qty: 3, unit: 'ROLL', rate: 2850, amount: 8550, gstRate: 28, gstAmount: 2394 },
  { id: 'li-002-2', description: 'MCB 32A 4-pole', hsn: '8535', qty: 6, unit: 'NOS', rate: 1200, amount: 7200, gstRate: 28, gstAmount: 2016 }],

  subtotal: 15750,
  taxAmount: 4410,
  grandTotal: 20160,
  status: 'pending',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(2),
  expiresAt: expiryDate(2),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1af71a6ad-1765127696113.png",
  exportedFormats: [],
  notes: 'Verify MCB brand before approval'
},
{
  id: 'inv-003',
  billNumber: 'TR/AUG/0089',
  vendorName: 'Kapoor Transport Co.',
  vendorGSTIN: '07AACKK3456D1ZR',
  vendorAddress: 'NH-8, Km 42, Manesar, Gurugram 122051',
  vendorPhone: '+91 99887 65432',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(3),
  dueDate: daysAgo(-12),
  lineItems: [
  { id: 'li-003-1', description: 'Freight Charges Delhi–Mumbai', hsn: '9965', qty: 1, unit: 'TRP', rate: 42000, amount: 42000, gstRate: 5, gstAmount: 2100 },
  { id: 'li-003-2', description: 'Loading/Unloading Labour', hsn: '9985', qty: 1, unit: 'JOB', rate: 3500, amount: 3500, gstRate: 18, gstAmount: 630 }],

  subtotal: 45500,
  taxAmount: 2730,
  grandTotal: 49230,
  status: 'pending',
  hasMathMismatch: true,
  isDuplicate: false,
  uploadedAt: daysAgo(3),
  expiresAt: expiryDate(3),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_119edf84b-1768176091696.png",
  vehicleNumber: 'DL01-CA-7812',
  transportMode: 'Road',
  exportedFormats: [],
  notes: 'AI flagged: grand total mismatch ₹230'
},
{
  id: 'inv-004',
  billNumber: 'PK/2026/1122',
  vendorName: 'Patel Packaging Solutions',
  vendorGSTIN: '24AACCP7890E1ZS',
  vendorAddress: 'GIDC Vatva, Ahmedabad 382445',
  vendorPhone: '+91 98450 11223',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(5),
  dueDate: daysAgo(-10),
  lineItems: [
  { id: 'li-004-1', description: 'Corrugated Box 18x12x10 (200 GSM)', hsn: '4819', qty: 500, unit: 'NOS', rate: 28.5, amount: 14250, gstRate: 12, gstAmount: 1710 },
  { id: 'li-004-2', description: 'Stretch Wrap Film 500mm x 300m', hsn: '3920', qty: 20, unit: 'ROLL', rate: 380, amount: 7600, gstRate: 18, gstAmount: 1368 },
  { id: 'li-004-3', description: 'Bubble Wrap 1m x 50m', hsn: '3921', qty: 10, unit: 'ROLL', rate: 550, amount: 5500, gstRate: 18, gstAmount: 990 }],

  subtotal: 27350,
  taxAmount: 4068,
  grandTotal: 31418,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(5),
  approvedAt: daysAgo(4),
  expiresAt: expiryDate(5),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1fa23e1ce-1775497384390.png",
  exportedFormats: ['PDF'],
  notes: ''
},
{
  id: 'inv-005',
  billNumber: 'GST/2026/08/4471',
  vendorName: 'Mehta Steel Traders',
  vendorGSTIN: '27AAACM1234A1ZX',
  vendorAddress: 'Plot 14, MIDC Industrial Area, Pune 411019',
  vendorPhone: '+91 98765 43210',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(1),
  dueDate: daysAgo(-14),
  lineItems: [
  { id: 'li-005-1', description: 'MS Angle 50x50x6mm', hsn: '7216', qty: 120, unit: 'KG', rate: 78.5, amount: 9420, gstRate: 18, gstAmount: 1695.6 }],

  subtotal: 9420,
  taxAmount: 1695.6,
  grandTotal: 11115.6,
  status: 'rejected',
  hasMathMismatch: false,
  isDuplicate: true,
  uploadedAt: daysAgo(1),
  expiresAt: expiryDate(1),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_19db1887c-1766597834623.png",
  exportedFormats: [],
  notes: 'Duplicate: same bill number and vendor as inv-001'
},
{
  id: 'inv-006',
  billNumber: 'FW/2026/0567',
  vendorName: 'Nair Forwarding Agency',
  vendorGSTIN: '32AACNN2345F1ZQ',
  vendorAddress: 'Port Trust Road, Kochi 682009',
  vendorPhone: '+91 94470 98765',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(7),
  dueDate: daysAgo(-8),
  lineItems: [
  { id: 'li-006-1', description: 'Sea Freight CFS–JNPT', hsn: '9965', qty: 2, unit: 'CNTR', rate: 18500, amount: 37000, gstRate: 5, gstAmount: 1850 },
  { id: 'li-006-2', description: 'Port Handling Charges', hsn: '9967', qty: 2, unit: 'CNTR', rate: 4200, amount: 8400, gstRate: 18, gstAmount: 1512 },
  { id: 'li-006-3', description: 'Documentation Fee', hsn: '9983', qty: 1, unit: 'JOB', rate: 1800, amount: 1800, gstRate: 18, gstAmount: 324 }],

  subtotal: 47200,
  taxAmount: 3686,
  grandTotal: 50886,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(7),
  approvedAt: daysAgo(6),
  expiresAt: expiryDate(7),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1341c9276-1768199925888.png",
  vehicleNumber: '',
  transportMode: 'Sea',
  poNumber: 'PO/2026/0844',
  exportedFormats: ['PDF', 'Tally', 'Excel'],
  notes: ''
},
{
  id: 'inv-007',
  billNumber: 'CHM/2026/0234',
  vendorName: 'Agarwal Chemicals',
  vendorGSTIN: '08AAACA4567G1ZP',
  vendorAddress: 'Sipcot Industrial Park, Chennai 600116',
  vendorPhone: '+91 98400 22334',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(10),
  dueDate: daysAgo(-5),
  lineItems: [
  { id: 'li-007-1', description: 'Acetone (Technical Grade) 200L Drum', hsn: '2914', qty: 5, unit: 'DRM', rate: 8400, amount: 42000, gstRate: 18, gstAmount: 7560 }],

  subtotal: 42000,
  taxAmount: 7560,
  grandTotal: 49560,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(10),
  approvedAt: daysAgo(9),
  expiresAt: expiryDate(10),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_11a8a47aa-1785978089986.png",
  exportedFormats: ['PDF'],
  notes: ''
},
{
  id: 'inv-008',
  billNumber: 'RJ/AUG/0045',
  vendorName: 'Rajput Fuel Station',
  vendorGSTIN: '08AAARR6789H1ZN',
  vendorAddress: 'NH-11, Jaipur Bypass, Jaipur 302012',
  vendorPhone: '+91 94142 33445',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(0),
  dueDate: daysAgo(-15),
  lineItems: [
  { id: 'li-008-1', description: 'HSD (High Speed Diesel)', hsn: '2710', qty: 450, unit: 'LTR', rate: 91.5, amount: 41175, gstRate: 0, gstAmount: 0 }],

  subtotal: 41175,
  taxAmount: 0,
  grandTotal: 41175,
  status: 'pending',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(0),
  expiresAt: expiryDate(0),
  imageUrl: "https://images.unsplash.com/photo-1728890634586-573967d376e4",
  vehicleNumber: 'RJ14-GH-5512',
  transportMode: 'Road',
  exportedFormats: [],
  notes: 'Today upload — awaiting review'
},
{
  id: 'inv-009',
  billNumber: 'OM/2026/0899',
  vendorName: 'Om Enterprises',
  vendorGSTIN: '29AAACO3456I1ZM',
  vendorAddress: 'Bommasandra Industrial Area, Bengaluru 560099',
  vendorPhone: '+91 80400 44556',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(14),
  dueDate: daysAgo(1),
  lineItems: [
  { id: 'li-009-1', description: 'Warehouse Storage (July 2026)', hsn: '9967', qty: 1, unit: 'MONTH', rate: 28000, amount: 28000, gstRate: 18, gstAmount: 5040 },
  { id: 'li-009-2', description: 'Security & Surveillance Fee', hsn: '9985', qty: 1, unit: 'MONTH', rate: 4500, amount: 4500, gstRate: 18, gstAmount: 810 }],

  subtotal: 32500,
  taxAmount: 5850,
  grandTotal: 38350,
  status: 'rejected',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(14),
  expiresAt: expiryDate(14),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1af305acc-1768917882766.png",
  exportedFormats: [],
  notes: 'Rejected: PO number not matching. Resubmit with correct PO.'
},
{
  id: 'inv-010',
  billNumber: 'ST/2026/3344',
  vendorName: 'Singh Tyres & Wheels',
  vendorGSTIN: '03AACSS7890J1ZL',
  vendorAddress: 'GT Road, Ludhiana 141001',
  vendorPhone: '+91 98140 55667',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(4),
  dueDate: daysAgo(-11),
  lineItems: [
  { id: 'li-010-1', description: 'Truck Tyre 10.00R20 (Apollo)', hsn: '4011', qty: 8, unit: 'NOS', rate: 14500, amount: 116000, gstRate: 28, gstAmount: 32480 },
  { id: 'li-010-2', description: 'Rim Assembly 22.5 inch', hsn: '8708', qty: 4, unit: 'NOS', rate: 4800, amount: 19200, gstRate: 28, gstAmount: 5376 }],

  subtotal: 135200,
  taxAmount: 37856,
  grandTotal: 173056,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(4),
  approvedAt: daysAgo(3),
  expiresAt: expiryDate(4),
  imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  exportedFormats: ['PDF', 'Excel'],
  notes: ''
},
{
  id: 'inv-011',
  billNumber: 'GV/2026/0112',
  vendorName: 'Gupta Vehicle Services',
  vendorGSTIN: '06AACGV1234K1ZK',
  vendorAddress: 'Sector 37, Faridabad 121003',
  vendorPhone: '+91 98101 66778',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(6),
  dueDate: daysAgo(-9),
  lineItems: [
  { id: 'li-011-1', description: 'Engine Oil Change (15W40, 7L)', hsn: '2710', qty: 3, unit: 'VEH', rate: 2800, amount: 8400, gstRate: 18, gstAmount: 1512 },
  { id: 'li-011-2', description: 'Brake Pad Replacement (Front)', hsn: '8708', qty: 3, unit: 'SET', rate: 1600, amount: 4800, gstRate: 28, gstAmount: 1344 },
  { id: 'li-011-3', description: 'Air Filter Replacement', hsn: '8421', qty: 3, unit: 'NOS', rate: 850, amount: 2550, gstRate: 28, gstAmount: 714 }],

  subtotal: 15750,
  taxAmount: 3570,
  grandTotal: 19320,
  status: 'pending',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(6),
  expiresAt: expiryDate(6),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1b0c87ae5-1783578910897.png",
  exportedFormats: [],
  notes: ''
},
{
  id: 'inv-012',
  billNumber: 'TL/2026/0781',
  vendorName: 'Tiwari Lubricants',
  vendorGSTIN: '23AACTT5678L1ZJ',
  vendorAddress: 'Industrial Area, Indore 452001',
  vendorPhone: '+91 98930 77889',
  buyerName: 'Ravi Logistics Pvt Ltd',
  buyerGSTIN: '27AABCR5678B2ZY',
  date: daysAgo(8),
  dueDate: daysAgo(-7),
  lineItems: [
  { id: 'li-012-1', description: 'Hydraulic Oil ISO 46 (200L)', hsn: '2710', qty: 4, unit: 'DRM', rate: 9200, amount: 36800, gstRate: 18, gstAmount: 6624 }],

  subtotal: 36800,
  taxAmount: 6624,
  grandTotal: 43424,
  status: 'approved',
  hasMathMismatch: false,
  isDuplicate: false,
  uploadedAt: daysAgo(8),
  approvedAt: daysAgo(7),
  expiresAt: expiryDate(8),
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1604c7a05-1784646298563.png",
  exportedFormats: ['PDF'],
  notes: ''
}];


export const subscriptionTiers = [
{
  id: 'tier-starter',
  name: 'Starter',
  monthlyPrice: 399,
  yearlyPrice: 3999,
  yearlySaving: 789,
  billLimit: 100,
  billLimitLabel: 'Up to 100 bills/month',
  features: [
  'AI OCR extraction',
  'PDF export',
  'Basic math validation',
  '30-day history',
  'Email support',
  'Single user'],

  notIncluded: ['Bulk processing', 'Tally export', 'WhatsApp sharing', 'Excel export', 'Priority support'],
  color: 'var(--muted-foreground)',
  accentColor: 'rgba(160,174,192,0.15)',
  popular: false
},
{
  id: 'tier-growth',
  name: 'Growth',
  monthlyPrice: 1299,
  yearlyPrice: 12999,
  yearlySaving: 2589,
  billLimit: 1000,
  billLimitLabel: 'Up to 1,000 bills/month',
  features: [
  'Everything in Starter',
  'Bulk processing (up to 100 images)',
  'Excel & Tally export',
  'WhatsApp sharing',
  'Smart duplicate detection',
  'Up to 3 users',
  'Priority email support'],

  notIncluded: ['Dedicated account manager', 'API access', 'Custom branding'],
  color: 'var(--primary)',
  accentColor: 'rgba(0,229,255,0.1)',
  popular: true
},
{
  id: 'tier-business',
  name: 'Business',
  monthlyPrice: 3999,
  yearlyPrice: 39999,
  yearlySaving: 7989,
  billLimit: 5000,
  billLimitLabel: '1,000–5,000 bills/month',
  features: [
  'Everything in Growth',
  'Up to 5,000 bills/month',
  'Dedicated account manager',
  'API access',
  'Custom PDF branding',
  'Unlimited users',
  'SLA-backed support',
  'Tally + SAP export'],

  notIncluded: [],
  color: 'var(--accent)',
  accentColor: 'rgba(0,255,148,0.1)',
  popular: false
}];


export const currentSubscription = {
  tier: 'tier-growth',
  billsUsed: 347,
  billsLimit: 1000,
  renewalDate: '06/09/2026',
  billingCycle: 'monthly\' as \'monthly\' | \'yearly'
};