import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

/**
 * API route để verify session_id từ Stripe
 * - Kiểm tra session có tồn tại không
 * - Kiểm tra payment_status === 'paid'
 * - Chỉ để verify, KHÔNG xử lý fulfillment
 * - Fulfillment chỉ được xử lý ở webhook
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Missing session_id parameter' },
        { status: 400 }
      );
    }

    // Verify session với Stripe API
    let session;
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId);
    } catch (error: any) {
      // Session không tồn tại hoặc không hợp lệ
      if (error.type === 'StripeInvalidRequestError') {
        return NextResponse.json(
          { 
            error: 'Invalid session_id',
            valid: false,
            message: 'Session không tồn tại hoặc không hợp lệ'
          },
          { status: 404 }
        );
      }
      throw error;
    }

    // Kiểm tra payment_status
    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        {
          valid: false,
          payment_status: session.payment_status,
          message: `Payment status: ${session.payment_status}. Chỉ 'paid' được coi là thanh toán thành công.`
        },
        { status: 200 } // 200 vì request hợp lệ, nhưng payment chưa hoàn tất
      );
    }

    // Session hợp lệ và đã thanh toán
    return NextResponse.json({
      valid: true,
      payment_status: session.payment_status,
      session_id: session.id,
      amount_total: session.amount_total,
      currency: session.currency,
      customer_email: session.customer_details?.email,
      // Chỉ trả về thông tin để hiển thị, KHÔNG xử lý fulfillment ở đây
    });
  } catch (error: any) {
    console.error('Error verifying session:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Có lỗi xảy ra khi xác thực session'
      },
      { status: 500 }
    );
  }
}

