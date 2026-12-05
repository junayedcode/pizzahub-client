// Shared frontend types for PizzaHub.

export type MenuItem = {
  _id: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image?: string;
  images: string[];
  isAvailable: boolean;
  status: string;
  vendorId?: string;
  vendorName?: string;
  vendorEmail?: string;
  createdAt?: string;
};

export type Order = {
  _id: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  itemPrice: number;
  vendorId: string;
  vendorName: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: string;
  paymentStatus?: string;
  stripeSessionId?: string;
  createdAt: string;
  acceptedAt?: string;
  rejectedAt?: string;
  cancelledAt?: string;
};

export type UserProfile = {
  _id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  role: string;
  isBlocked: boolean;
  businessName: string;
  subscriptionPlan: string;
  subscriptionExpiresAt: string | null;
  createdAt: string | null;
};

export type SubscriptionInfo = {
  plan: string;
  isPremium: boolean;
  status?: string;
  subscriptionExpiresAt: string | null;
  cancelAtPeriodEnd?: boolean;
  canManage?: boolean;
  priceConfigured?: boolean;
  freeLimit: number;
  activeItems: number;
  totalItems: number;
  features: string[];
};

export type Transaction = {
  _id: string;
  orderId?: string;
  itemName?: string;
  customerName?: string;
  vendorId?: string;
  vendorName?: string;
  amount?: number;
  currency?: string;
  status?: string;
  paymentStatus?: string;
  plan?: string;
  stripeSessionId?: string;
  createdAt?: string;
};

export type AdminStats = {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalMenuItems: number;
  pendingMenuItems: number;
  approvedMenuItems: number;
  totalOrders: number;
  pendingOrders: number;
  totalTransactions: number;
  premiumVendors: number;
};
