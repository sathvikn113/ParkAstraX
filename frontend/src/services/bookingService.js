import api from './api';

export const bookingService = {
  getSlots: async () => {
    const response = await api.get('/slots');
    return response.data;
  },

  createBooking: async (data) => {
    const response = await api.post('/bookings', data);
    return response.data;
  },

  getMyBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  cancelBooking: async (bookingId) => {
    const response = await api.delete(`/bookings/${bookingId}`);
    return response.data;
  },

  createPaymentOrder: async (data) => {
    const response = await api.post('/payments/create-order', data);
    return response.data;
  },

  verifyPayment: async (data) => {
    const response = await api.post('/payments/verify', data);
    return response.data;
  },
};
