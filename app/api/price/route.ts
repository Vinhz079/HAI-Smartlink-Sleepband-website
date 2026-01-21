import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { unstable_cache } from 'next/cache';

// Stripe "zero-decimal" currencies (amounts are already in the major unit).
// For these, you must NOT divide by 100 when formatting.
// Ref: Stripe docs (currencies like VND, JPY, KRW).
const ZERO_DECIMAL_CURRENCIES = new Set<string>([
  'bif',
  'clp',
  'djf',
  'gnf',
  'jpy',
  'kmf',
  'krw',
  'mga',
  'pyg',
  'rwf',
  'ugx',
  'vnd',
  'vuv',
  'xaf',
  'xof',
  'xpf',
]);

function formatAmount(amount: number, currencyLower: string) {
  const divisor = ZERO_DECIMAL_CURRENCIES.has(currencyLower) ? 1 : 100;
  const locale = currencyLower === 'vnd' ? 'vi-VN' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyLower.toUpperCase(),
  }).format(amount / divisor);
}

// Cache Stripe price retrieval for 5 minutes (prices don't change frequently)
// This significantly improves response time
async function getCachedPrice(priceId: string) {
  return unstable_cache(
    async () => {
      return await stripe.prices.retrieve(priceId, {
        expand: ['currency_options'],
      });
    },
    [`stripe-price-${priceId}`],
    {
      revalidate: 300, // 5 minutes
      tags: [`price-${priceId}`],
    }
  )();
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  // SECURITY: Never allow priceId override from client - only use from environment
  const priceId = process.env.STRIPE_PRICE_ID;
  const desiredCurrency = (searchParams.get('currency') || 'usd').toLowerCase();
  const quantityRaw = searchParams.get('quantity') || '1';
  const quantity = Number.parseInt(quantityRaw, 10);

  if (!priceId) {
    return NextResponse.json(
      { error: 'Service temporarily unavailable' },
      { status: 500 }
    );
  }

  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 99) {
    return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 });
  }

  try {
    // Retrieve Price with caching (5 minutes cache) - prices don't change frequently
    const price = await getCachedPrice(priceId);

    let amount: number | null = null;
    const defaultCurrency = (price.currency?.toLowerCase() || 'usd');
    let currencyUsed = defaultCurrency;

    // currency_options is a map keyed by lowercase currency code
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
      amount = currencyOptions[desiredCurrency].unit_amount;
      currencyUsed = desiredCurrency;
    } else {
      amount = price.unit_amount;
    }

    if (amount == null) {
      return NextResponse.json(
        { error: 'No amount found for this currency' },
        { status: 404 }
      );
    }

    const totalAmount = amount * quantity;

    // Build list of available currencies: default currency + all currency_options
    const availableCurrenciesSet = new Set<string>();
    availableCurrenciesSet.add(defaultCurrency.toUpperCase()); // Always include default currency
    
    if (currencyOptions) {
      Object.keys(currencyOptions).forEach((c) => {
        availableCurrenciesSet.add(c.toUpperCase());
      });
    }
    
    const availableCurrencies = Array.from(availableCurrenciesSet).sort();

    const response = NextResponse.json({
      priceId,
      currency: currencyUsed.toUpperCase(),
      quantity,
      amount,
      totalAmount,
      formatted: formatAmount(amount, currencyUsed),
      formattedTotal: formatAmount(totalAmount, currencyUsed),
      unit_amount_decimal: amount.toString(),
      availableCurrencies,
      defaultCurrency: defaultCurrency.toUpperCase(),
    });

    // Add HTTP cache headers for browser/CDN caching
    // Cache for 2 minutes, stale-while-revalidate for 5 minutes
    response.headers.set(
      'Cache-Control',
      'public, s-maxage=120, stale-while-revalidate=300'
    );

    return response;
  } catch (error: any) {
    console.error('Price retrieval error:', error);
    // SECURITY: Don't expose internal error details to client
    return NextResponse.json(
      { error: 'Failed to retrieve price information' },
      { status: 500 }
    );
  }
}


