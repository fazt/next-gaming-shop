import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createInvoice } from '@/lib/cryptomus';
import { sendOrderConfirmationEmail } from '@/lib/brevo';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, customerEmail, items } = body;

    if (!customerEmail || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Calculate total
    let total = 0;
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: parseInt(item.productId) }
      });
      
      if (!product || product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Product ${item.productId} is out of stock` },
          { status: 400 }
        );
      }
      
      total += product.price * item.quantity;
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: userId ? parseInt(userId) : 1, // Default to admin if no user
        customerEmail,
        total,
        status: 'PENDING',
        orderItems: {
          create: items.map((item: any) => ({
            productId: parseInt(item.productId),
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    // Create Cryptomus invoice
    const invoice = await createInvoice({
      amount: total.toFixed(2),
      currency: 'USD',
      order_id: order.id.toString(),
    });

    // Save payment info
    await prisma.payment.create({
      data: {
        orderId: order.id,
        cryptomusId: invoice.uuid,
        amount: total,
        currency: 'USD',
        status: 'PENDING',
        paymentUrl: invoice.url,
        expiresAt: new Date(invoice.expired_at * 1000),
      },
    });

    // Send order confirmation email
    try {
      await sendOrderConfirmationEmail(customerEmail, {
        orderId: order.id.toString(),
        orderNumber: `GS-${order.id.toString().padStart(6, '0')}`,
        items: order.orderItems.map(item => ({
          name: item.product.name,
          quantity: item.quantity,
          price: item.price,
        })),
        total: order.total,
        paymentUrl: invoice.url,
        createdAt: order.createdAt,
      });
      console.log(`✅ Order confirmation email sent to ${customerEmail}`);
    } catch (emailError) {
      console.error('Failed to send order confirmation email:', emailError);
      // Don't fail the order creation if email fails
    }

    return NextResponse.json({
      order: {
        id: order.id,
        total: order.total,
        status: order.status,
      },
      payment: {
        url: invoice.url,
        expiresAt: invoice.expired_at,
      },
    });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}

// Get user orders
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const email = searchParams.get('email');

    if (!userId && !email) {
      return NextResponse.json(
        { error: 'userId or email is required' },
        { status: 400 }
      );
    }

    const orders = await prisma.order.findMany({
      where: userId 
        ? { userId: parseInt(userId) }
        : { customerEmail: email || undefined },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        payment: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

