import { NextRequest, NextResponse } from 'next/server';
import { createUser } from '@/lib/db';
import { sendWelcomeEmail } from '@/lib/brevo';

export async function POST(request: NextRequest) {
  try {
    const { username, password, email } = await request.json();

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    if (username.length < 3) {
      return NextResponse.json(
        { error: 'Username must be at least 3 characters long' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    const newUser = await createUser(username, password, false);

    if (!newUser) {
      return NextResponse.json(
        { error: 'Username already exists' },
        { status: 409 }
      );
    }

    // Send welcome email if email provided
    if (email) {
      try {
        await sendWelcomeEmail(email, username);
        console.log(`✅ Welcome email sent to ${email}`);
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
        // Don't fail registration if email fails
      }
    }

    // Return user without password
    return NextResponse.json({
      user: { username: newUser.username, isAdmin: newUser.isAdmin }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

