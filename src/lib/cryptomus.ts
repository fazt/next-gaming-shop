import axios from 'axios';
import crypto from 'crypto';

const CRYPTOMUS_API_URL = 'https://api.cryptomus.com/v1';
const MERCHANT_ID = process.env.CRYPTOMUS_MERCHANT_ID || '';
const API_KEY = process.env.CRYPTOMUS_API_KEY || '';

interface CreateInvoiceParams {
  amount: string;
  currency: string;
  order_id: string;
  url_return?: string;
  url_callback?: string;
  lifetime?: number;
}

interface CryptomusInvoice {
  uuid: string;
  order_id: string;
  amount: string;
  currency: string;
  url: string;
  expired_at: number;
  status: string;
}

// Generate signature for Cryptomus API
function generateSign(data: Record<string, any>): string {
  const jsonData = JSON.stringify(data);
  const encoded = Buffer.from(jsonData).toString('base64');
  return crypto.createHash('md5').update(encoded + API_KEY).digest('hex');
}

// Create payment invoice
export async function createInvoice(params: CreateInvoiceParams): Promise<CryptomusInvoice> {
  try {
    const data = {
      amount: params.amount,
      currency: params.currency,
      order_id: params.order_id,
      url_return: params.url_return || `${process.env.NEXT_PUBLIC_BASE_URL}/orders/${params.order_id}`,
      url_callback: params.url_callback || `${process.env.NEXT_PUBLIC_BASE_URL}/api/webhooks/cryptomus`,
      lifetime: params.lifetime || 3600, // 1 hour
    };

    const sign = generateSign(data);

    const response = await axios.post(
      `${CRYPTOMUS_API_URL}/payment`,
      data,
      {
        headers: {
          'merchant': MERCHANT_ID,
          'sign': sign,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.state === 0) {
      return response.data.result;
    } else {
      throw new Error(response.data.message || 'Failed to create invoice');
    }
  } catch (error: any) {
    console.error('Cryptomus API Error:', error.response?.data || error.message);
    throw new Error('Failed to create payment invoice');
  }
}

// Verify webhook signature
export function verifyWebhookSignature(data: any, signature: string): boolean {
  const calculatedSign = generateSign(data);
  return calculatedSign === signature;
}

// Get payment status
export async function getPaymentInfo(uuid: string): Promise<any> {
  try {
    const data = { uuid };
    const sign = generateSign(data);

    const response = await axios.post(
      `${CRYPTOMUS_API_URL}/payment/info`,
      data,
      {
        headers: {
          'merchant': MERCHANT_ID,
          'sign': sign,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.state === 0) {
      return response.data.result;
    } else {
      throw new Error(response.data.message || 'Failed to get payment info');
    }
  } catch (error: any) {
    console.error('Cryptomus API Error:', error.response?.data || error.message);
    throw new Error('Failed to get payment info');
  }
}

