export interface User {
  user_id: number;
  name: string;
  email: string;
  role: 'tenant' | 'landlord';
}

export interface Property {
  property_id: number;
  title: string;
  description: string;
  location: string;
  county: string;
  address: string;
  postcode: string;
  price: number;
  property_type: string;
  source: 'internal' | 'Fáilte Ireland';
  image: string;
  booked: boolean;
  availability: boolean;
  landlord_id: number | null;
  contact_name: string | null;
  verification_status: 'verified' | 'not_verified';
}

export interface Booking {
  booking_id: number;
  property_id: number;
  user_id: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  booking_date?: string | null;
}

export interface Payment {
  payment_id: number;
  booking_id: number;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  payment_date?: string | null;
}
