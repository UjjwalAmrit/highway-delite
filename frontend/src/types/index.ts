export interface Experience {
  _id: string;
  title: string;
  location: string;
  price: number;
  image: string;
  description: string;
  about: string;
  guide: string;
  safety: string;
  minAge: number;
  slots: Slot[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Slot {
  _id?: string;
  date: string;
  times: TimeSlot[];
}

export interface TimeSlot {
  _id?: string;
  time: string;
  available: number;
  booked: number;
}

export interface Booking {
  _id: string;
  bookingId: string;
  experienceId: string;
  experienceName: string;
  fullName: string;
  email: string;
  date: string;
  time: string;
  quantity: number;
  subtotal: number;
  taxes: number;
  total: number;
  promoCode?: string;
  discount: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'flat';
  value: number;
}

export interface BookingFormData {
  experienceId: string;
  fullName: string;
  email: string;
  date: string;
  time: string;
  quantity: number;
  promoCode?: string;
}
