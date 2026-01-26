import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

// Types
export interface User {
    id: string;
    phone?: string;
    email?: string;
    name: string;
    instagramHandle?: string;
    profilePicture?: string;
    provider: 'whatsapp' | 'google' | 'apple';
    isPhoneVerified: boolean;
    isInstagramVerified: boolean;
    travelerPreferences?: string;
    createdAt: string;
    updatedAt: string;
}

interface OTP {
    phone: string;
    otp: string;
    expiresAt: number;
}

interface Database {
    users: User[];
    otps: OTP[];
}

// File path for user data
const DB_PATH = path.join(process.cwd(), 'src', 'lib', 'db', 'users.json');

// Read database
function readDB(): Database {
    try {
        if (!fs.existsSync(DB_PATH)) {
            return { users: [], otps: [] };
        }
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading database:', error);
        return { users: [], otps: [] };
    }
}

// Write database (with basic atomicity via temp file)
function writeDB(data: Database): void {
    const TEMP_PATH = `${DB_PATH}.tmp`;
    try {
        const jsonData = JSON.stringify(data, null, 2);
        fs.writeFileSync(TEMP_PATH, jsonData);
        fs.renameSync(TEMP_PATH, DB_PATH);
    } catch (error) {
        console.error('Error writing database:', error);
        // Clean up temp file if it exists
        if (fs.existsSync(TEMP_PATH)) {
            try { fs.unlinkSync(TEMP_PATH); } catch (e) { }
        }
    }
}

// Generate unique ID
function generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// === USER OPERATIONS ===

export function createUser(userData: Partial<User>): User {
    const db = readDB();

    const newUser: User = {
        id: generateId(),
        name: userData.name || 'Traveler',
        phone: userData.phone,
        email: userData.email,
        instagramHandle: userData.instagramHandle,
        profilePicture: userData.profilePicture,
        provider: userData.provider || 'whatsapp',
        isPhoneVerified: userData.isPhoneVerified || false,
        isInstagramVerified: userData.isInstagramVerified || false,
        travelerPreferences: userData.travelerPreferences,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    writeDB(db);

    return newUser;
}

export function findUserByPhone(phone: string): User | undefined {
    const db = readDB();
    return db.users.find(user => user.phone === phone);
}

export function findUserByEmail(email: string): User | undefined {
    const db = readDB();
    return db.users.find(user => user.email?.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
    const db = readDB();
    return db.users.find(user => user.id === id);
}

export function updateUser(id: string, updates: Partial<User>): User | null {
    const db = readDB();
    const userIndex = db.users.findIndex(user => user.id === id);

    if (userIndex === -1) return null;

    db.users[userIndex] = {
        ...db.users[userIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
    };

    writeDB(db);
    return db.users[userIndex];
}

export function deleteUser(id: string): boolean {
    const db = readDB();
    const initialLength = db.users.length;
    db.users = db.users.filter(user => user.id !== id);

    if (db.users.length < initialLength) {
        writeDB(db);
        return true;
    }
    return false;
}

// === OTP OPERATIONS ===

export function generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function saveOTP(phone: string, otp: string): Promise<void> {
    const db = readDB();

    // Hash OTP before storing
    const hashedOtp = await bcrypt.hash(otp, 10);

    // Remove any existing OTP for this phone
    db.otps = db.otps.filter(o => o.phone !== phone);

    // Add new OTP with 5 minute expiry
    db.otps.push({
        phone,
        otp: hashedOtp,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    });

    writeDB(db);
}

export async function verifyOTP(phone: string, otp: string): Promise<boolean> {
    const db = readDB();

    const otpRecord = db.otps.find(o => o.phone === phone);

    if (!otpRecord) return false;

    // Check expiry
    if (Date.now() > otpRecord.expiresAt) {
        // Remove expired OTP
        db.otps = db.otps.filter(o => o.phone !== phone);
        writeDB(db);
        return false;
    }

    // Verify OTP
    const isValid = await bcrypt.compare(otp, otpRecord.otp);

    if (isValid) {
        // Remove used OTP
        db.otps = db.otps.filter(o => o.phone !== phone);
        writeDB(db);
    }

    return isValid;
}

export function cleanupExpiredOTPs(): void {
    const db = readDB();
    const now = Date.now();
    db.otps = db.otps.filter(o => o.expiresAt > now);
    writeDB(db);
}
