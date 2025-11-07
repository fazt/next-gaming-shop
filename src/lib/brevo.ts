import * as brevo from '@getbrevo/brevo';

// Configure Brevo API client
const apiInstance = new brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY || ''
);

export interface EmailOptions {
  to: string;
  toName?: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}

/**
 * Send a transactional email via Brevo
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    const sendSmtpEmail = new brevo.SendSmtpEmail();
    
    sendSmtpEmail.sender = {
      name: process.env.EMAIL_FROM_NAME || 'Gaming Shop',
      email: process.env.EMAIL_FROM_ADDRESS || 'noreply@gamingshop.com',
    };
    
    sendSmtpEmail.to = [
      {
        email: options.to,
        name: options.toName || options.to,
      },
    ];
    
    sendSmtpEmail.subject = options.subject;
    sendSmtpEmail.htmlContent = options.htmlContent;
    
    if (options.textContent) {
      sendSmtpEmail.textContent = options.textContent;
    }

    await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log(`✅ Email sent to ${options.to}: ${options.subject}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending email via Brevo:', error);
    return false;
  }
}

/**
 * Send order confirmation email
 */
export async function sendOrderConfirmationEmail(
  email: string,
  orderData: {
    orderId: string;
    orderNumber: string;
    items: Array<{ name: string; quantity: number; price: number }>;
    total: number;
    paymentUrl: string;
    createdAt: Date;
  }
): Promise<boolean> {
  const itemsHtml = orderData.items
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${item.price.toFixed(2)}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: 600;">$${(item.quantity * item.price).toFixed(2)}</td>
        </tr>
      `
    )
    .join('');

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🎮 Gaming Shop</h1>
          <p style="color: rgba(255, 255, 255, 0.9); margin: 10px 0 0 0; font-size: 16px;">Order Confirmation</p>
        </div>

        <!-- Content -->
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin: 0 0 20px 0;">Thank you for your order!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin: 0 0 30px 0;">
            Your order has been received and is being processed. Complete your payment using the link below.
          </p>

          <!-- Order Details -->
          <div style="background-color: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 30px;">
            <h3 style="color: #1f2937; margin: 0 0 15px 0; font-size: 18px;">Order Details</h3>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span style="color: #6b7280;">Order Number:</span>
              <strong style="color: #1f2937;">#${orderData.orderNumber}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span style="color: #6b7280;">Date:</span>
              <strong style="color: #1f2937;">${orderData.createdAt.toLocaleDateString()}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #6b7280;">Email:</span>
              <strong style="color: #1f2937;">${email}</strong>
            </div>
          </div>

          <!-- Items Table -->
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <thead>
              <tr style="background-color: #f3f4f6;">
                <th style="padding: 12px; text-align: left; font-weight: 600; color: #374151;">Product</th>
                <th style="padding: 12px; text-align: center; font-weight: 600; color: #374151;">Qty</th>
                <th style="padding: 12px; text-align: right; font-weight: 600; color: #374151;">Price</th>
                <th style="padding: 12px; text-align: right; font-weight: 600; color: #374151;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
              <tr>
                <td colspan="3" style="padding: 20px 12px 12px 12px; text-align: right; font-size: 18px; font-weight: 600; color: #1f2937;">Total:</td>
                <td style="padding: 20px 12px 12px 12px; text-align: right; font-size: 18px; font-weight: 700; color: #667eea;">$${orderData.total.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <!-- Payment Button -->
          <div style="text-align: center; margin: 40px 0;">
            <a href="${orderData.paymentUrl}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.4);">
              Complete Payment with Crypto
            </a>
          </div>

          <!-- Footer Note -->
          <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 4px; margin-top: 30px;">
            <p style="color: #92400e; margin: 0; font-size: 14px;">
              <strong>Important:</strong> Your order will be processed once payment is confirmed. Please complete the payment within 24 hours.
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #f9fafb; padding: 30px 20px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; margin: 0 0 10px 0; font-size: 14px;">
            Need help? Contact us at <a href="mailto:support@gamingshop.com" style="color: #667eea; text-decoration: none;">support@gamingshop.com</a>
          </p>
          <p style="color: #9ca3af; margin: 0; font-size: 12px;">
            © ${new Date().getFullYear()} Gaming Shop. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: `Order Confirmation #${orderData.orderNumber} - Gaming Shop`,
    htmlContent,
  });
}

/**
 * Send payment confirmation email
 */
export async function sendPaymentConfirmationEmail(
  email: string,
  orderData: {
    orderId: string;
    orderNumber: string;
    total: number;
    paidAt: Date;
  }
): Promise<boolean> {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Payment Confirmed</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px 20px; text-align: center;">
          <div style="font-size: 48px; margin-bottom: 10px;">✅</div>
          <h1 style="color: white; margin: 0; font-size: 28px;">Payment Confirmed!</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 20px; text-align: center;">
          <h2 style="color: #1f2937; margin: 0 0 20px 0;">Thank you for your payment</h2>
          <p style="color: #6b7280; line-height: 1.6; margin: 0 0 30px 0;">
            Your payment has been successfully processed. Your order is now being prepared for delivery.
          </p>

          <!-- Order Info -->
          <div style="background-color: #f0fdf4; border: 2px solid #10b981; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
            <div style="margin-bottom: 15px;">
              <span style="color: #6b7280; font-size: 14px;">Order Number</span>
              <h3 style="color: #1f2937; margin: 5px 0; font-size: 24px;">#${orderData.orderNumber}</h3>
            </div>
            <div style="margin-bottom: 15px;">
              <span style="color: #6b7280; font-size: 14px;">Amount Paid</span>
              <h3 style="color: #10b981; margin: 5px 0; font-size: 32px; font-weight: 700;">$${orderData.total.toFixed(2)}</h3>
            </div>
            <div>
              <span style="color: #6b7280; font-size: 14px;">Payment Date</span>
              <p style="color: #1f2937; margin: 5px 0; font-weight: 600;">${orderData.paidAt.toLocaleString()}</p>
            </div>
          </div>

          <!-- View Order Button -->
          <div style="margin: 40px 0;">
            <a href="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/orders/${orderData.orderId}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              View Order Details
            </a>
          </div>

          <p style="color: #6b7280; font-size: 14px; margin: 30px 0 0 0;">
            We'll notify you when your order ships. Track your order anytime in your order history.
          </p>
        </div>

        <!-- Footer -->
        <div style="background-color: #f9fafb; padding: 30px 20px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; margin: 0 0 10px 0; font-size: 14px;">
            Questions? Contact us at <a href="mailto:support@gamingshop.com" style="color: #667eea; text-decoration: none;">support@gamingshop.com</a>
          </p>
          <p style="color: #9ca3af; margin: 0; font-size: 12px;">
            © ${new Date().getFullYear()} Gaming Shop. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: `Payment Confirmed - Order #${orderData.orderNumber}`,
    htmlContent,
  });
}

/**
 * Send welcome email to new users
 */
export async function sendWelcomeEmail(email: string, username: string): Promise<boolean> {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Gaming Shop</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 32px;">🎮 Welcome to Gaming Shop!</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 20px;">
          <h2 style="color: #1f2937; margin: 0 0 20px 0;">Hi ${username}!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin: 0 0 20px 0;">
            Thank you for joining Gaming Shop! We're excited to have you as part of our gaming community.
          </p>
          <p style="color: #6b7280; line-height: 1.6; margin: 0 0 30px 0;">
            Explore our extensive catalog of gaming products including consoles, games, accessories, and more. Pay securely with cryptocurrency and enjoy fast delivery.
          </p>

          <!-- Features -->
          <div style="background-color: #f9fafb; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
            <h3 style="color: #1f2937; margin: 0 0 20px 0;">What you can do:</h3>
            <ul style="color: #6b7280; line-height: 2; margin: 0; padding-left: 20px;">
              <li>Browse 50+ gaming products</li>
              <li>Pay with Bitcoin, Ethereum, USDT, and more</li>
              <li>Track your orders in real-time</li>
              <li>Enjoy secure and fast checkout</li>
            </ul>
          </div>

          <!-- CTA Button -->
          <div style="text-align: center; margin: 40px 0;">
            <a href="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Start Shopping
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #f9fafb; padding: 30px 20px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; margin: 0 0 10px 0; font-size: 14px;">
            Need help? Contact us at <a href="mailto:support@gamingshop.com" style="color: #667eea; text-decoration: none;">support@gamingshop.com</a>
          </p>
          <p style="color: #9ca3af; margin: 0; font-size: 12px;">
            © ${new Date().getFullYear()} Gaming Shop. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    toName: username,
    subject: 'Welcome to Gaming Shop! 🎮',
    htmlContent,
  });
}

