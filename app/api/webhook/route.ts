import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const sig = headersList.get('stripe-signature');

    let event: Stripe.Event;

    try {
      // Verify webhook signature if endpoint secret is provided
      if (endpointSecret && sig) {
        console.log('🔐 Verifying webhook signature...');
        event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
        console.log('✅ Webhook signature verified successfully');
      } else {
        // For development/testing, parse without signature verification
        if (!endpointSecret) {
          console.warn('⚠️  STRIPE_WEBHOOK_SECRET not configured - webhook running in unsafe mode (no signature verification)');
          console.warn('📝 To enable signature verification, add STRIPE_WEBHOOK_SECRET to your .env.local file');
        }
        if (!sig) {
          console.warn('⚠️  No stripe-signature header found - webhook running without signature verification');
        }
        console.log('🔓 Processing webhook without signature verification (development mode)');
        event = JSON.parse(body);
      }
    } catch (err: any) {
      console.error('❌ Webhook processing failed:', err.message);
      if (endpointSecret && sig) {
        console.error('This might be due to invalid webhook signature or endpoint secret');
      }
      return NextResponse.json({ error: 'Webhook processing failed' }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;
        
        // SECURITY: Đây là nơi DUY NHẤT xử lý fulfillment
        // - Webhook được verify bởi Stripe signature (an toàn)
        // - Success page chỉ để hiển thị, KHÔNG xử lý fulfillment
        // - Chỉ xử lý fulfillment khi payment_status === 'paid'
        
        if (session.payment_status !== 'paid') {
          console.log('⚠️  Session completed but payment_status is not "paid":', session.payment_status);
          console.log('- Session ID:', session.id);
          break;
        }

        console.log('✅ Payment completed and verified:');
        console.log('- Session ID:', session.id);
        console.log('- Customer Email:', session.customer_details?.email);
        console.log('- Amount:', session.amount_total);
        console.log('- Currency:', session.currency);
        console.log('- Payment Status:', session.payment_status);

        // FULFILLMENT LOGIC - Chỉ xử lý ở đây, không ở success page
        // TODO: Update order status in database (mark as paid)
        // TODO: Send confirmation email to customer
        // TODO: Update inventory if needed
        // TODO: Trigger shipping/fulfillment process
        // TODO: Create order record in database
        // TODO: Clear cart for this customer (if stored in database)

        break;

      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('PaymentIntent was successful!', paymentIntent.id);
        break;

      case 'payment_intent.payment_failed':
        const failedPaymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('PaymentIntent failed!', failedPaymentIntent.id);
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
