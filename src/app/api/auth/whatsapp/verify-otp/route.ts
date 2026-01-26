import { NextRequest, NextResponse } from 'next/server';
import { verifyOTP, findUserByPhone, createUser, updateUser } from '@/lib/db/userService';
import { signToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const { phone, otp } = await request.json();

        // Validate inputs
        if (!phone || !otp) {
            return NextResponse.json(
                { error: 'Phone and OTP are required' },
                { status: 400 }
            );
        }

        // Clean phone number
        const cleanPhone = phone.replace(/[\s-]/g, '');

        // Verify OTP
        const isValid = await verifyOTP(cleanPhone, otp);

        if (!isValid) {
            return NextResponse.json(
                { error: 'Invalid or expired OTP' },
                { status: 401 }
            );
        }

        // OTP is valid - find or create user
        let user = findUserByPhone(cleanPhone);
        let isNewUser = false;

        if (!user) {
            // Create new user
            user = createUser({
                phone: cleanPhone,
                provider: 'whatsapp',
                isPhoneVerified: true,
            });
            isNewUser = true; // Only true when we just created the user
        } else {
            // Update existing user's verification status
            user = updateUser(user.id, { isPhoneVerified: true }) || user;
        }

        // Generate JWT token
        const token = signToken(user.id);

        // Set auth cookie
        await setAuthCookie(token);

        return NextResponse.json({
            success: true,
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                isPhoneVerified: user.isPhoneVerified,
                isNewUser: isNewUser,
            },
        });

    } catch (error) {
        console.error('Verify OTP error:', error);
        return NextResponse.json(
            { error: 'Failed to verify OTP' },
            { status: 500 }
        );
    }
}
