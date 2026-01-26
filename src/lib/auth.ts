import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-not-for-production';
const TOKEN_COOKIE_NAME = 'tripgen_auth_token';

interface TokenPayload {
    userId: string;
    iat: number;
    exp: number;
}

// Sign a new JWT token
export function signToken(userId: string): string {
    return jwt.sign(
        { userId },
        JWT_SECRET,
        { expiresIn: '7d' } // Token expires in 7 days
    );
}

// Verify and decode JWT token
export function verifyToken(token: string): TokenPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as TokenPayload;
    } catch {
        return null;
    }
}

// Set auth cookie (server-side)
export async function setAuthCookie(token: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(TOKEN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: '/',
    });
}

// Get auth token from cookies
export async function getAuthToken(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(TOKEN_COOKIE_NAME)?.value;
}

// Clear auth cookie (logout)
export async function clearAuthCookie(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(TOKEN_COOKIE_NAME);
}

// Get current user ID from token in cookies
export async function getCurrentUserId(): Promise<string | null> {
    const token = await getAuthToken();
    if (!token) return null;

    const payload = verifyToken(token);
    return payload?.userId || null;
}
