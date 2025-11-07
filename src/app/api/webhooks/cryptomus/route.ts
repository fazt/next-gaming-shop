import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyWebhookSignature } from '@/lib/cryptomus';
import { sendPaymentConfirmationEmail } from '@/lib/brevo';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const signature = request.headers.get('sign') || '';

    // Verify signature
    if (!verifyWebhookSignature(body, signature)) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    const { uuid, order_id, status, payment_amount, payer_currency } = body;

    // Find payment
    const payment = await prisma.payment.findUnique({
      where: { cryptomusId: uuid },
      include: { order: true },
    });

    if (!payment) {
      console.error('Payment not found:', uuid);
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      );
    }

    // Update payment status
    let paymentStatus: 'PENDING' | 'CONFIRMING' | 'PAID' | 'FAILED' | 'EXPIRED' | 'CANCELLED' = 'PENDING';
    let orderStatus: 'PENDING' | 'PROCESSING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' = 'PENDING';

    switch (status) {
      case 'paid':
      case 'paid_over':
        paymentStatus = 'PAID';
        orderStatus = 'PAID';
        break;
      case 'check':
      case 'process':
      case 'confirm_check':
        paymentStatus = 'CONFIRMING';
        orderStatus = 'PROCESSING';
        break;
      case 'fail':
      case 'wrong_amount':
        paymentStatus = 'FAILED';
        orderStatus = 'CANCELLED';
        break;
      case 'cancel':
        paymentStatus = 'CANCELLED';
        orderStatus = 'CANCELLED';
        break;
      case 'system_fail':
      case 'refund_process':
      case 'refund_fail':
      case 'refund_paid':
        paymentStatus = 'FAILED';
        orderStatus = 'CANCELLED';
        break;
    }

    // Update payment
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: paymentStatus,
        cryptoAmount: payment_amount,
        cryptoCurrency: payer_currency,
        paidAt: paymentStatus === 'PAID' ? new Date() : null,
      },
    });

    // Update order
    await prisma.order.update({
      where: { id: payment.orderId },
      data: { status: orderStatus },
    });

    // If paid, reduce stock and send confirmation email
    if (paymentStatus === 'PAID') {
      const orderItems = await prisma.orderItem.findMany({
        where: { orderId: payment.orderId },
      });

      for (const item of orderItems) {
        await prisma.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      // Send payment confirmation email
      try {
        await sendPaymentConfirmationEmail(payment.order.customerEmail, {
          orderId: payment.orderId.toString(),
          orderNumber: `GS-${payment.orderId.toString().padStart(6, '0')}`,
          total: payment.amount,
          paidAt: new Date(),
        });
        console.log(`✅ Payment confirmation email sent to ${payment.order.customerEmail}`);
      } catch (emailError) {
        console.error('Failed to send payment confirmation email:', emailError);
        // Don't fail the webhook if email fails
      }
    }

    console.log(`Payment ${uuid} updated to ${paymentStatus}, Order ${order_id} updated to ${orderStatus}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: error.message || 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

