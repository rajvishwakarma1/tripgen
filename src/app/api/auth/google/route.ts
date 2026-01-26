import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/db/userService';
import { signToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        const { idToken, email, name, picture } = data;

        // In production, you would verify the Google ID token here
        // using Google's token verification endpoint:
        // https://oauth2.googleapis.com/tokeninfo?id_token=YOUR_ID_TOKEN

        // For now, we trust the frontend-provided data
        // TODO: Implement proper Google token verification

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
                profilePicture: picture, // Google profile picture
                provider: 'google',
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
        console.error('Google auth error:', error);
        return NextResponse.json(
            { error: 'Google authentication failed' },
            { status: 500 }
        );
    }
}
