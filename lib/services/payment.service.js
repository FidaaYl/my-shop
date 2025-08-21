/**
 * Payment Service - Payment processing API calls
 */

import { apiClient } from '.';

class PaymentService {
  async processPayment(paymentData) {
    return apiClient.post('/payments/process', paymentData);
  }

  async createPaymentIntent(amount, currency = 'USD') {
    return apiClient.post('/payments/create-intent', { amount, currency });
  }

  async confirmPayment(paymentIntentId, paymentMethod) {
    return apiClient.post('/payments/confirm', { paymentIntentId, paymentMethod });
  }

  async getPaymentMethods() {
    return apiClient.get('/payments/methods');
  }

  async savePaymentMethod(paymentMethodData) {
    return apiClient.post('/payments/methods', paymentMethodData);
  }

  async deletePaymentMethod(id) {
    return apiClient.delete(`/payments/methods/${id}`);
  }

  async refundPayment(paymentId, amount) {
    return apiClient.post(`/payments/${paymentId}/refund`, { amount });
  }

  async getPaymentHistory() {
    return apiClient.get('/payments/history');
  }
}

export const paymentService = new PaymentService();