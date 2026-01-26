import { NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/auth';
import { findUserById } from '@/lib/db/userService';

export async function GET() {
    try {
        const userId = await getCurrentUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Not authenticated' },
                { status: 401 }
            );
        }

        const user = findUserById(userId);

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Return user data (without sensitive info)
        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                instagramHandle: user.instagramHandle,
                profilePicture: user.profilePicture,
                provider: user.provider,
                isPhoneVerified: user.isPhoneVerified,
                isInstagramVerified: user.isInstagramVerified,
                travelerPreferences: user.travelerPreferences,
            },
        });

    } catch (error) {
        console.error('Get user error:', error);
        return NextResponse.json(
            { error: 'Failed to get user' },
            { status: 500 }
        );
    }
}
