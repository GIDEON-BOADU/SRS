export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'vendor' | 'admin';
  avatar?: string;
  phone?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  icon: string;
  created_at: string;
}

export interface Business {
  id: number;
  name: string;
  description?: string;
  category_id: number;
  owner_id: number;
  image_url?: string;
  phone?: string;
  email?: string;
  address?: string;
  operating_hours?: any;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  business_id: number;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  category?: string;
  is_available: boolean;
  stock_quantity: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: number;
  customer_id: number;
  business_id: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  created_at: string;
}

export interface Review {
  id: number;
  business_id: number;
  customer_id: number;
  order_id?: number;
  rating: number;
  comment?: string;
  created_at: string;
}

export interface VendorEnlistment {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessDescription: string;
  category: string;
  address: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  notes?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  vendorId: string;
  vendorName: string;
  rating: number;
  location: string;
  image: string;
  available: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  location: string;
  image: string;
  services: Service[];
  approved: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  studentName: string;
  vendorName: string;
  status: 'open' | 'investigating' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  date: string;
}

export interface PrintOrder {
  id: string;
  studentName: string;
  documentName: string;
  documentSize: number; // in bytes
  documentType: string;
  printOptions: {
    copies: number;
    color: boolean;
    doubleSided: boolean;
    paperSize: 'A4' | 'A3' | 'Letter' | 'Legal';
    binding: 'none' | 'staples' | 'spiral' | 'hardcover';
  };
  specialInstructions?: string;
  amount: number;
  status: 'pending' | 'processing' | 'ready' | 'completed' | 'cancelled';
  date: string;
  pickupLocation: string;
  estimatedReadyTime?: string;
}