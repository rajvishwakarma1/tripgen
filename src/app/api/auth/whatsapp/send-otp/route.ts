import { NextRequest, NextResponse } from 'next/server';
import { generateOTP, saveOTP, findUserByPhone } from '@/lib/db/userService';

export async function POST(request: NextRequest) {
    try {
        const { phone } = await request.json();

        // Validate phone number
        if (!phone || typeof phone !== 'string') {
            return NextResponse.json(
                { error: 'Phone number is required' },
                { status: 400 }
            );
        }

        // Clean phone number (remove spaces, dashes)
        const cleanPhone = phone.replace(/[\s-]/g, '');

        // Basic validation - should start with + and have at least 10 digits
        if (!/^\+\d{10,15}$/.test(cleanPhone)) {
            return NextResponse.json(
                { error: 'Invalid phone number format' },
                { status: 400 }
            );
        }

        // Generate OTP
        const otp = generateOTP();

        // Save OTP (hashed) with expiry
        await saveOTP(cleanPhone, otp);

        // Check if user already exists
        const existingUser = findUserByPhone(cleanPhone);

        // TODO: Send OTP via WhatsApp Business API
        // For now, log to console (REMOVE IN PRODUCTION)
        console.log('=================================');
        console.log(`📱 OTP for ${cleanPhone}: ${otp}`);
        console.log('=================================');

        return NextResponse.json({
            success: true,
            message: 'OTP sent successfully',
            isNewUser: !existingUser,
            // NEVER send OTP in response in production!
            // Only for development testing:
            ...(process.env.NODE_ENV === 'development' && { devOtp: otp }),
        });

    } catch (error) {
        console.error('Send OTP error:', error);
        return NextResponse.json(
            { error: 'Failed to send OTP' },
            { status: 500 }
        );
    }
}
