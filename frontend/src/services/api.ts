import axios from 'axios';
import { Experience, Booking, BookingFormData, PromoCode } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const experiencesApi = {
  getAll: async (search?: string) => {
    const params = search ? { search } : {};
    const response = await api.get<{ success: boolean; data: Experience[]; count: number }>('/experiences', { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<{ success: boolean; data: Experience }>(`/experiences/${id}`);
    return response.data;
  },
};

export const bookingsApi = {
  create: async (bookingData: BookingFormData) => {
    const response = await api.post<{ success: boolean; data: Booking; message: string }>('/bookings', bookingData);
    return response.data;
  },

  getById: async (bookingId: string) => {
    const response = await api.get<{ success: boolean; data: Booking }>(`/bookings/${bookingId}`);
    return response.data;
  },
};

export const promoApi = {
  validate: async (code: string, subtotal: number) => {
    const response = await api.post<{ success: boolean; data: PromoCode; message?: string }>('/promo/validate', {
      code,
      subtotal,
    });
    return response.data;
  },
};

export default api;
