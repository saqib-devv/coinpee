# Payment Integration Guide

## Overview

This application uses a pluggable payment service abstraction that supports multiple payment providers. Currently, it's configured in "mock" mode for local testing.

## Payment Service Architecture

The payment system is abstracted in `lib/payment.ts`:

```typescript
interface PaymentIntent {
  id: string
  amount: number
  currency: string
  status: 'requires_payment_method' | 'succeeded' | 'failed'
  clientSecret?: string
}

interface PaymentConfirmation {
  success: boolean
  paymentId: string
  transactionId: string
  status: 'succeeded' | 'failed' | 'pending'
}

class PaymentService {
  async createPaymentIntent(amount: number, currency: string, metadata?: Record<string, string>)
  async confirmPayment(paymentId: string, amount?: number)
  async refundPayment(transactionId: string, amount?: number)
}
```

## Integration Options

### Option 1: Stripe (Recommended - Most Popular)

#### Setup

1. **Create Stripe Account**
   - Go to https://stripe.com
   - Sign up for a free account
   - Complete identity verification

2. **Get API Keys**
   - Dashboard → Developers → API Keys
   - Copy your Secret Key (starts with `sk_test_` or `sk_live_`)
   - Copy your Publishable Key (starts with `pk_test_` or `pk_live_`)

3. **Update Environment Variables**
   
   `.env.local`:
   ```env
   STRIPE_SECRET_KEY="sk_test_your_secret_key_here"
   STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key_here"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key_here"
   ```

4. **Install Stripe SDK**
   ```bash
   npm install @stripe/stripe-js stripe
   ```

5. **Update Payment Service** (`lib/payment.ts`)

   ```typescript
   import Stripe from 'stripe'

   const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

   private async createStripeIntent(amount: number, currency: string, metadata?: Record<string, string>) {
     const paymentIntent = await stripe.paymentIntents.create({
       amount: Math.round(amount * 100), // Stripe uses cents
       currency,
       metadata,
     })
     return {
       id: paymentIntent.id,
       amount,
       currency,
       status: paymentIntent.status,
       clientSecret: paymentIntent.client_secret,
     }
   }

   private async confirmStripePayment(paymentId: string) {
     const paymentIntent = await stripe.paymentIntents.retrieve(paymentId)
     return {
       success: paymentIntent.status === 'succeeded',
       paymentId,
       transactionId: paymentIntent.id,
       status: paymentIntent.status === 'succeeded' ? 'succeeded' : 'failed',
     }
   }
   ```

6. **Update Checkout Page** (`app/checkout/page.tsx`)

   Add Stripe Elements for card input:
   ```typescript
   import { loadStripe } from '@stripe/stripe-js'
   import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

   const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

   // In your checkout component...
   const handlePayment = async () => {
     const { token } = await stripe.createToken(elements)
     // ... call API to confirm payment
   }
   ```

7. **Test with Stripe Test Cards**

   Use these test card numbers in development:
   - **Success**: 4242 4242 4242 4242
   - **Decline**: 4000 0000 0000 0002
   - Expiration: Any future date
   - CVC: Any 3 digits

#### Webhook Setup (Optional - For Real-time Updates)

1. **Install Stripe CLI**
   - https://stripe.com/docs/stripe-cli

2. **Forward events to local dev**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

3. **Create webhook handler**
   ```typescript
   // app/api/webhooks/stripe/route.ts
   import Stripe from 'stripe'

   const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

   export async function POST(req: Request) {
     const body = await req.text()
     const signature = req.headers.get('stripe-signature')!

     const event = stripe.webhooks.constructEvent(
       body,
       signature,
       process.env.STRIPE_WEBHOOK_SECRET!
     )

     if (event.type === 'payment_intent.succeeded') {
       // Update order status in database
       const { id, metadata } = event.data.object
       // ... update order with transactionId: id
     }
   }
   ```

### Option 2: PayPal

#### Setup

1. **Create PayPal Account**
   - https://www.paypal.com/business
   - Verify your email and bank account

2. **Get API Credentials**
   - Dashboard → Settings → API Signature
   - Copy Client ID and Secret

3. **Update Environment Variables**

   ```env
   PAYPAL_MODE="sandbox"  # Use "live" in production
   PAYPAL_CLIENT_ID="your_client_id"
   PAYPAL_CLIENT_SECRET="your_secret"
   ```

4. **Install PayPal SDK**
   ```bash
   npm install @paypal/checkout-server-sdk
   ```

5. **Update Payment Service** (`lib/payment.ts`)

   ```typescript
   import * as paypalCheckout from '@paypal/checkout-server-sdk'

   private async createPayPalIntent(amount: number, currency: string, metadata?: Record<string, string>) {
     // Implement PayPal order creation
     // Return PaymentIntent format
   }
   ```

### Option 3: Other Providers

**Square, Paddle, 2Checkout, or any other provider:**

1. Follow their documentation to get API keys
2. Add keys to `.env.local`
3. Implement the payment methods in `lib/payment.ts`
4. Update the provider detection logic in the PaymentService constructor

## Testing Locally

### With Mock Provider (Default)

No setup needed! The app will:
1. Create mock payment intents
2. Pre-mark payments as "succeeded"
3. Store order with "PAID" status

This is perfect for:
- Developing the UI/UX
- Testing the order flow
- Building without real payment processing

### With Stripe Test Mode

1. Set `STRIPE_SECRET_KEY` with your `sk_test_...` key
2. Use test card numbers (4242 4242 4242 4242)
3. Orders will be marked "PENDING" until payment confirmed

## Handling Payment Failures

```typescript
export async function handleFailedPayment(orderId: string, error: string) {
  await prisma.order.update({
    where: { id: orderId },
    data: {
      paymentStatus: 'FAILED',
      status: 'CANCELLED', // or keep as PROCESSING for retry
    },
  })

  // Send email to customer
  // Update CRM lead to "Lost" or "Contacted"
}
```

## Converting to Production

### Step 1: Get Live API Keys
- Replace `sk_test_` keys with `sk_live_` keys
- Use production endpoints (not sandbox)

### Step 2: Update Environment
```env
NODE_ENV="production"
STRIPE_SECRET_KEY="sk_live_your_live_key"
```

### Step 3: Security Checklist
- ✅ Never commit `.env.local` (add to `.gitignore`)
- ✅ Use environment variables for all secrets
- ✅ Enable HTTPS (production hosting only)
- ✅ Implement rate limiting on payment endpoints
- ✅ Add webhook signature verification
- ✅ Store no credit card data (use tokens)

### Step 4: Test Live
- Use real card details (will charge small amount)
- Verify order creation
- Confirm customer receives confirmation email
- Check payment appears in payment dashboard

## Frontend Payment Flow

Current checkout is a form-based approach. To add real-time payment UI:

```typescript
// app/checkout/page.tsx - Add payment form

'use client'

import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe } from '@stripe/react-stripe-js'

export default function CheckoutPage() {
  const stripe = useStripe()

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 1. Create order
    const orderRes = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ /* ... order data ... */ })
    })
    const order = await orderRes.json()

    // 2. Create payment intent
    const intentRes = await fetch('/api/payment/intent', {
      method: 'POST',
      body: JSON.stringify({ orderId: order.id, amount: order.totalAmount })
    })
    const intent = await intentRes.json()

    // 3. Confirm payment with card
    const result = await stripe.confirmCardPayment(intent.clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: { /* ... */ }
      }
    })

    if (result.paymentIntent.status === 'succeeded') {
      redirect(`/order-confirmation/${order.id}`)
    }
  }
}
```

## Refunds & Disputes

### Issuing a Refund

```typescript
export async function refundOrder(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } })

  if (!order.transactionId) {
    throw new Error('No payment transaction found')
  }

  // Refund via payment provider
  const refund = await paymentService.refundPayment(order.transactionId)

  // Update order
  await prisma.order.update({
    where: { id: orderId },
    data: {
      paymentStatus: 'REFUNDED',
      status: 'CANCELLED',
    },
  })

  // Update CRM lead
  await prisma.lead.update({
    where: { orderId },
    data: { stage: 'LOST' },
  })
}
```

### Handling Disputes

1. Monitor payment dashboard for disputes/chargebacks
2. Respond with order proof within dispute window
3. Update lead status in CRM accordingly

## Troubleshooting Payment Issues

| Problem | Solution |
|---------|----------|
| "Card declined" | Use test card 4000000000000002 to simulate decline |
| "Invalid API key" | Check `STRIPE_SECRET_KEY` format (sk_test_ or sk_live_) |
| "Payment intent not found" | Ensure order was created before payment |
| "Webhook not working" | Verify SECRET in webhook signature check |
| "Test charges showing up" | Contact Stripe support to refund test transactions |

## Further Reading

- **Stripe Docs**: https://stripe.com/docs
- **PayPal Developer**: https://developer.paypal.com
- **PCI DSS Compliance**: https://www.pcisecuritystandards.org
- **Payment Security Best Practices**: https://owasp.org/www-community/attacks/Payment_Card_Industry_Data_Security_Standard

---

**Need help?** Start with the mock provider to understand the flow, then integrate real payment processing.
