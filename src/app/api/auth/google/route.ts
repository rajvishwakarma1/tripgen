import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/db/userService';
import { signToken, setAuthCookie } from '@/lib/auth';
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function verifyGoogleToken(token: string) {
    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        return ticket.getPayload();
    } catch (error) {
        console.error('Google token verification failed:', error);
        return null;
    }
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        const { idToken, email: providedEmail, name: providedName, picture: providedPicture } = data;

        let email = providedEmail;
        let name = providedName;
        let picture = providedPicture;

        // Verify Google ID token if provided (production-ready)
        if (idToken && process.env.GOOGLE_CLIENT_ID) {
            const payload = await verifyGoogleToken(idToken);
            if (!payload) {
                return NextResponse.json(
                    { error: 'Invalid Google token' },
                    { status: 401 }
                );
            }
            email = payload.email;
            name = payload.name;
            picture = payload.picture;
        } else if (process.env.NODE_ENV === 'production') {
            // In production, we MUST have a verified token
            return NextResponse.json(
                { error: 'Google ID token or Client ID missing' },
                { status: 400 }
            );
        }

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        // Find or create user
        let user = findUserByEmail(email);
        let isNewUser = false;

        if (!user) {
            user = createUser({
                email,
                name: name || 'Traveler',
                profilePicture: picture,
                provider: 'google',
                isPhoneVerified: false,
            });
            isNewUser = true; // Only true when we just created the user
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
                isNewUser: isNewUser,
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
