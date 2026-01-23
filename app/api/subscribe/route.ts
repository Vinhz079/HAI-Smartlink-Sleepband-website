import { NextRequest, NextResponse } from 'next/server';
import mailchimp from '@mailchimp/mailchimp_marketing';
import { createHash } from 'crypto'; // built-in Node, không cần install

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER, // ví dụ 'us5'
});

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 });
    }

    const trimmedEmail = email.trim().toLowerCase();
    
    if (!isValidEmail(trimmedEmail)) {
      return NextResponse.json({ error: 'Định dạng email không hợp lệ' }, { status: 400 });
    }

    // Check environment variables
    const apiKey = process.env.MAILCHIMP_API_KEY;
    const server = process.env.MAILCHIMP_SERVER;
    const listId = process.env.MAILCHIMP_LIST_ID;
    
    if (!apiKey || !server || !listId) {
      console.error('Mailchimp config missing:', { 
        hasApiKey: !!apiKey, 
        hasServer: !!server, 
        hasListId: !!listId 
      });
      return NextResponse.json(
        { error: 'Cấu hình Mailchimp chưa đầy đủ' },
        { status: 500 }
      );
    }

    const subscriberHash = createHash('md5')
      .update(trimmedEmail)
      .digest('hex');

    // Try to add or update list member
    // First try to add new member, if exists then update
    let mailchimpError: any;
    
    try {
      // Try to add new member first
      const response = await mailchimp.lists.addListMember(listId, {
        email_address: trimmedEmail,
        status: 'subscribed', // hoặc 'pending' cho double opt-in
      });

      return NextResponse.json({ 
        success: true, 
        message: 'Đăng ký thành công' 
      });
    } catch (addError: any) {
      // If add fails with status 400, try to update instead
      // This handles cases where member already exists
      if (addError.status === 400) {
        try {
          // Update existing member using PUT method (setListMember)
          // This will create if not exists, or update if exists
          const updateResponse = await mailchimp.lists.setListMember(listId, subscriberHash, {
            email_address: trimmedEmail,
            status: 'subscribed',
          });

          return NextResponse.json({ 
            success: true, 
            message: 'Đăng ký thành công' 
          });
        } catch (updateError: any) {
          // If update also fails, use update error
          mailchimpError = updateError;
        }
      } else {
        // If it's not a 400 error, use the original error
        mailchimpError = addError;
      }
    }

    // Handle Mailchimp errors
    if (mailchimpError) {
      // Log detailed error information
      console.error('Mailchimp API error details:', {
        status: mailchimpError.status,
        title: mailchimpError.title,
        detail: mailchimpError.detail,
        response: mailchimpError.response?.body,
        message: mailchimpError.message,
      });

      // Handle specific Mailchimp errors
      if (mailchimpError.status === 400) {
        const errorDetail = mailchimpError.detail || mailchimpError.message || 'Yêu cầu không hợp lệ';
        return NextResponse.json(
          { error: `Lỗi từ Mailchimp: ${errorDetail}` },
          { status: 400 }
        );
      }

      if (mailchimpError.status === 401) {
        return NextResponse.json(
          { error: 'Lỗi xác thực Mailchimp. Vui lòng kiểm tra API key.' },
          { status: 401 }
        );
      }

      if (mailchimpError.status === 404) {
        return NextResponse.json(
          { error: 'Danh sách Mailchimp không tìm thấy. Vui lòng kiểm tra List ID.' },
          { status: 404 }
        );
      }

      // Generic error
      return NextResponse.json(
        { 
          error: mailchimpError.detail || mailchimpError.message || 'Lỗi từ Mailchimp',
          details: process.env.NODE_ENV === 'development' ? mailchimpError.response?.body : undefined
        },
        { status: mailchimpError.status || 500 }
      );
    }
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}

