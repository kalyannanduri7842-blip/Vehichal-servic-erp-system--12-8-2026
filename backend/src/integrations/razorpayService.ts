import crypto from 'crypto';
import Razorpay from 'razorpay';
import { env } from '../config/env';

class RazorpayAutoCareGateway {
  private client: Razorpay | null = null;
  constructor() {
    if (env.razorpayKeyId && env.razorpayKeySecret) {
      this.client = new Razorpay({ key_id: env.razorpayKeyId, key_secret: env.razorpayKeySecret });
    }
  }
  mode() { return this.client ? 'RAZORPAY_TEST' : 'AUTOCARE_SIMULATOR'; }
  isSimulated() { return !this.client; }
  async createOrder(receipt: string, amountInr: number) {
    if (this.client) {
      const o = await this.client.orders.create({ amount: Math.round(amountInr * 100), currency: 'INR', receipt });
      return { provider: 'RAZORPAY_TEST' as const, providerOrderId: o.id, isSimulated: false };
    }
    return { provider: 'AUTOCARE_SIMULATOR' as const, providerOrderId: `ac_sim_${crypto.randomBytes(6).toString('hex')}`, isSimulated: true };
  }
  verifySignature(orderId: string, payId: string, sig: string, simulateFailure = false) {
    if (simulateFailure) return false;
    if (this.client && env.razorpayKeySecret) {
      const exp = crypto.createHmac('sha256', env.razorpayKeySecret).update(`${orderId}|${payId}`).digest('hex');
      return exp === sig;
    }
    return Boolean(orderId && payId);
  }
  verifyWebhook(raw: string, header?: string) {
    if (!header) return false;
    return crypto.createHmac('sha256', env.razorpayWebhookSecret).update(raw).digest('hex') === header;
  }
}

export const razorpayGateway = new RazorpayAutoCareGateway();
