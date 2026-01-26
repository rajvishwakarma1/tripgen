import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/db/userService';
import { signToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const { identityToken, email, name } = await request.json();

        // In production, you would verify the Apple identity token here
        // using Apple's public keys
        // TODO: Implement proper Apple token verification

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        // Find or create user
        let user = findUserByEmail(email);

        if (!user) {
            user = createUser({
                email,
                name: name || 'Traveler',
                provider: 'apple',
                isPhoneVerified: false,
            });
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
                email: user.email,
                isNewUser: !user.phone && !user.instagramHandle,
            },
        });

    } catch (error) {
        console.error('Apple auth error:', error);
        return NextResponse.json(
            { error: 'Apple authentication failed' },
            { status: 500 }
        );
    }
}
