import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { createHash } from 'crypto';

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  image: string;
}

// SECURITY: Validate currency format (ISO 4217, 3 letters, lowercase)
function isValidCurrencyCode(currency: string): boolean {
  return /^[a-z]{3}$/.test(currency);
}

export async function POST(request: NextRequest) {
  try {
    const { items, currency }: { items: CartItem[]; currency?: string } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'No items in cart' },
        { status: 400 }
      );
    }

    // SECURITY: Never trust price from the client.
    // Use a Stripe Price ID created in your Stripe dashboard.
    const priceId = process.env.STRIPE_PRICE_ID;
    if (!priceId) {
      console.error('Missing STRIPE_PRICE_ID in environment');
      return NextResponse.json(
        { error: 'Service temporarily unavailable' },
        { status: 500 }
      );
    }

    // Aggregate total quantity (this project effectively sells one product).
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    if (!Number.isFinite(totalQuantity) || totalQuantity <= 0) {
      return NextResponse.json(
        { error: 'Invalid quantity' },
        { status: 400 }
      );
    }

    // Basic abuse guard (adjust as needed)
    if (totalQuantity > 99) {
      return NextResponse.json(
        { error: 'Quantity too large' },
        { status: 400 }
      );
    }

    // SECURITY: Validate currency format before processing
    const desiredCurrency = currency ? currency.toLowerCase().trim() : '';
    if (desiredCurrency && !isValidCurrencyCode(desiredCurrency)) {
      return NextResponse.json(
        { error: 'Invalid currency format' },
        { status: 400 }
      );
    }
    
    // Retrieve Price with currency_options to get accurate pricing
    const price = await stripe.prices.retrieve(priceId, {
      expand: ['currency_options'],
    });

    const defaultCurrency = (price.currency || 'usd').toLowerCase();
    let finalCurrency = defaultCurrency;
    let unitAmount: number | null = price.unit_amount;

    // SECURITY: Only allow currencies that exist in Stripe price configuration
    if (desiredCurrency && desiredCurrency !== defaultCurrency) {
      const currencyOptions = (price as Stripe.Price & {
        currency_options?: Record<
          string,
          {
            unit_amount: number | null;
            unit_amount_decimal?: string | null;
          }
        >;
      }).currency_options;

      if (currencyOptions && currencyOptions[desiredCurrency]?.unit_amount != null) {
        unitAmount = currencyOptions[desiredCurrency].unit_amount;
        finalCurrency = desiredCurrency;
      } else {
        // Desired currency not available, fallback to default
        console.warn(
          `Currency ${desiredCurrency} not available for price ${priceId}, using default ${defaultCurrency}`
        );
      }
    }

    if (unitAmount == null) {
      return NextResponse.json(
        { error: 'Price amount not found' },
        { status: 400 }
      );
    }

    // Get product info for display
    const product = typeof price.product === 'string' 
      ? await stripe.products.retrieve(price.product)
      : price.product;

    // SECURITY: Only use images from Stripe product, never trust client-provided URLs
    // This prevents SSRF attacks and ensures image integrity
    // Check if product is not deleted before accessing properties
    const productImages = product.deleted 
      ? undefined 
      : product.images && product.images.length > 0 
        ? product.images 
        : undefined;

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
      {
        price_data: {
          currency: finalCurrency,
          product_data: {
            name: product.deleted ? (items[0]?.name || 'HAI Smartlink') : (product.name || items[0]?.name || 'HAI Smartlink'),
            description: product.deleted ? undefined : (product.description || undefined),
            images: productImages,
          },
          unit_amount: unitAmount,
        },
        quantity: totalQuantity,
      },
    ];

    const domain = process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000';

    // SECURITY: Generate idempotency key based on request content to prevent duplicate sessions on retry
    // Same cart content will generate same session if request is retried
    const requestContent = JSON.stringify({
      items: items.map(item => ({ id: item.id, quantity: item.quantity })),
      currency: finalCurrency,
      totalQuantity,
    });
    const idempotencyKey = createHash('sha256')
      .update(requestContent)
      .digest('hex')
      .substring(0, 32); // Stripe idempotency key max length is 255 chars, but shorter is fine

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      // Adaptive Pricing: Let Stripe present local currency prices based on customer location
      // (requires enabling Adaptive Pricing in Stripe Dashboard, or can be enabled per-session).
      // adaptive_pricing: { enabled: true },
      success_url: `${domain}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/cancel`,
      metadata: {
        item_count: items.length.toString(),
        total_quantity: totalQuantity.toString(),
        price_id: priceId,
        currency: finalCurrency.toUpperCase(),
      },
      shipping_address_collection: {
        allowed_countries: ['VN'],
      },
      billing_address_collection: 'required',
      phone_number_collection: {
        enabled: true,
      },
      locale: 'vi',
    }, {
      idempotencyKey,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    // SECURITY: Don't expose internal error details to client
    // Log full error details server-side for debugging
    if (error?.type === 'StripeInvalidRequestError') {
      return NextResponse.json(
        { error: 'Invalid request. Please try again.' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Unable to process checkout. Please try again later.' },
      { status: 500 }
    );
  }
}
