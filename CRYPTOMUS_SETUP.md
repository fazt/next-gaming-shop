# Cryptomus Integration Guide

This guide explains how to set up and use Cryptomus cryptocurrency payment processing in the Gaming Shop.

## What is Cryptomus?

Cryptomus is a cryptocurrency payment gateway that allows businesses to accept payments in various cryptocurrencies. It offers:

- **Multiple Cryptocurrencies**: BTC, ETH, USDT, LTC, and 15+ more
- **Low Fees**: Competitive transaction fees
- **Instant Notifications**: Real-time webhook updates
- **Easy Integration**: Simple REST API
- **No KYC for Small Amounts**: Quick onboarding

## Getting Started

### 1. Create a Cryptomus Account

1. Visit [Cryptomus](https://app.cryptomus.com/)
2. Click "Sign Up" and create an account
3. Verify your email address
4. Complete basic account setup

### 2. Create a Merchant

1. Log in to your Cryptomus dashboard
2. Go to **Merchants** → **Create Merchant**
3. Fill in your business details:
   - Business name
   - Website URL (e.g., `http://localhost:3000` for development)
   - Description
4. Save your merchant

### 3. Get API Credentials

1. Go to **Settings** → **API**
2. You'll see two important values:
   - **Merchant ID** (UUID format)
   - **API Key** (long string)
3. Copy both values

### 4. Configure Environment Variables

Add to your `.env` file:

```env
CRYPTOMUS_MERCHANT_ID="your_merchant_id_here"
CRYPTOMUS_API_KEY="your_api_key_here"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

### 5. Configure Webhook (For Production)

1. Go to **Settings** → **Webhooks**
2. Add webhook URL: `https://yourdomain.com/api/webhooks/cryptomus`
3. Select events to listen for:
   - Payment paid
   - Payment failed
   - Payment expired
4. Save webhook configuration

For local development, you can use [ngrok](https://ngrok.com/) to expose your local server:

```bash
ngrok http 3000
# Use the ngrok URL for webhook: https://your-id.ngrok.io/api/webhooks/cryptomus
```

## How It Works

### Payment Flow

1. **Customer Checkout**
   - Customer adds products to cart
   - Enters email address
   - Clicks "Pay with Crypto"

2. **Order Creation**
   - System creates order in database (status: PENDING)
   - Calls Cryptomus API to create payment invoice
   - Saves payment info in database

3. **Payment Processing**
   - Customer redirected to Cryptomus payment page
   - Customer selects cryptocurrency
   - Customer completes payment

4. **Webhook Notification**
   - Cryptomus sends webhook to your server
   - System verifies webhook signature
   - Updates order status (PENDING → PAID)
   - Reduces product stock

5. **Order Completion**
   - Customer redirected back to order page
   - Order status shown as PAID
   - Customer receives order confirmation

### Order Statuses

- **PENDING**: Order created, awaiting payment
- **PROCESSING**: Payment being confirmed
- **PAID**: Payment successful
- **CANCELLED**: Order cancelled
- **SHIPPED**: Order shipped (manual update)
- **DELIVERED**: Order delivered (manual update)

### Payment Statuses

- **PENDING**: Payment invoice created
- **CONFIRMING**: Payment received, awaiting confirmations
- **PAID**: Payment confirmed
- **FAILED**: Payment failed
- **EXPIRED**: Payment window expired
- **CANCELLED**: Payment cancelled

## Testing

### Test Mode

Cryptomus offers a test mode for development:

1. Go to **Settings** → **Test Mode**
2. Enable test mode
3. Use test API credentials
4. Test payments don't require real cryptocurrency

### Manual Testing

1. Start your development server: `npm run dev`
2. Add products to cart
3. Go to checkout
4. Enter email address
5. Click "Pay with Crypto"
6. You'll be redirected to Cryptomus
7. Complete test payment

### Testing Webhooks

For local webhook testing, use ngrok:

```bash
# Terminal 1: Start your app
npm run dev

# Terminal 2: Start ngrok
ngrok http 3000

# Update webhook URL in Cryptomus dashboard to:
https://your-id.ngrok.io/api/webhooks/cryptomus
```

## Security

### Webhook Signature Verification

The system automatically verifies webhook signatures to ensure requests come from Cryptomus:

```typescript
// lib/cryptomus.ts
export function verifyWebhookSignature(data: any, signature: string): boolean {
  const calculatedSign = generateSign(data);
  return calculatedSign === signature;
}
```

### Best Practices

1. **Never commit API keys**: Use environment variables
2. **Use HTTPS in production**: Secure webhook communication
3. **Verify all webhooks**: Always check signatures
4. **Handle errors gracefully**: Payment failures should be logged
5. **Test thoroughly**: Use test mode before going live

## Supported Cryptocurrencies

Cryptomus supports 15+ cryptocurrencies:

### Major Coins
- **Bitcoin (BTC)** - Network fee varies, ~10-60 min confirmation
- **Ethereum (ETH)** - Network fee ~$5-50, ~1-5 min confirmation
- **Litecoin (LTC)** - Low fees, ~2.5 min confirmation
- **Bitcoin Cash (BCH)** - Low fees, ~10 min confirmation

### Stablecoins
- **USDT (TRC20)** - Lowest fees (~$1), instant
- **USDT (ERC20)** - Higher fees (~$5-20)
- **USDC** - Stable value, Ethereum-based
- **DAI** - Decentralized stablecoin

### Popular Coins
- **Dogecoin (DOGE)** - Very low fees
- **Tron (TRX)** - Fast and cheap
- **Monero (XMR)** - Private transactions
- **And more...**

## Troubleshooting

### Checkout Fails

**Error**: "Failed to create order"
- **Check**: Database is running (`docker compose up -d`)
- **Check**: Prisma client is generated (`npm run prisma:generate`)

**Error**: "Failed to create payment invoice"
- **Check**: Cryptomus credentials in `.env` are correct
- **Check**: `NEXT_PUBLIC_BASE_URL` is set
- **Check**: Merchant is active in Cryptomus dashboard

### Webhooks Not Working

**Problem**: Order status not updating
- **Check**: Webhook URL is correct in Cryptomus dashboard
- **Check**: Server is accessible (use ngrok for local testing)
- **Check**: Webhook signature verification is working
- **Check**: Server logs for webhook errors

### Payment Expired

**Problem**: Customer didn't complete payment in time
- Default expiry: 1 hour
- Customer can create a new order
- Old order remains as CANCELLED

## API Reference

### Create Payment Invoice

```typescript
import { createInvoice } from '@/lib/cryptomus';

const invoice = await createInvoice({
  amount: '99.99',
  currency: 'USD',
  order_id: '123',
  url_return: 'https://yoursite.com/orders/123',
  url_callback: 'https://yoursite.com/api/webhooks/cryptomus',
  lifetime: 3600, // 1 hour in seconds
});
```

### Webhook Handler

```typescript
// app/api/webhooks/cryptomus/route.ts
export async function POST(request: NextRequest) {
  const body = await request.json();
  const signature = request.headers.get('sign');
  
  // Verify signature
  if (!verifyWebhookSignature(body, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  
  // Process payment update
  // ...
}
```

## Production Checklist

Before going live:

- [ ] Get production Cryptomus API keys
- [ ] Update `.env` with production credentials
- [ ] Set `NEXT_PUBLIC_BASE_URL` to your domain
- [ ] Configure webhook URL with your domain
- [ ] Test webhook with real payments (small amount)
- [ ] Enable HTTPS on your server
- [ ] Set up monitoring for failed webhooks
- [ ] Configure email notifications
- [ ] Test payment expiry handling
- [ ] Test payment failure handling
- [ ] Verify stock management works correctly

## Support

- **Cryptomus Documentation**: [docs.cryptomus.com](https://doc.cryptomus.com/)
- **Cryptomus Support**: support@cryptomus.com
- **Gaming Shop Issues**: Create an issue on GitHub

## License

This integration code is part of the Gaming Shop project (MIT License).

