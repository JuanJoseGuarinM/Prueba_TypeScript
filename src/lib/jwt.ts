
import { SignJWT, jwtVerify } from 'jose';

// Prefer explicit JWT_* env names; fall back to legacy names if present.
const ACCESS_SECRET_RAW = process.env.JWT_ACCESS_SECRET || process.env.ACCESS_SECRET || "";
const REFRESH_SECRET_RAW = process.env.JWT_REFRESH_SECRET || process.env.REFRESH_SECRET || "";

if (!ACCESS_SECRET_RAW || !REFRESH_SECRET_RAW) {
    throw new Error(
        "JWT secrets not found. Set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` in your environment."
    );
}

const accessToken = new TextEncoder().encode(ACCESS_SECRET_RAW);
const refreshToken = new TextEncoder().encode(REFRESH_SECRET_RAW);

interface JWTPayload {
    id: number;
    email: string;
    role: 'ADMIN' | 'USER';
    [key: string]: unknown;
}

export async function generateAccessToken(payload: JWTPayload) {
    return await new SignJWT(payload).setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('15m')
        .sign(accessToken);
}

export async function generateRefreshToken(payload: JWTPayload) {
    return await new SignJWT(payload).setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(refreshToken);
}

export async function validateAccessToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, accessToken);
        return payload as unknown as JWTPayload;
    } catch {
        return null;
    }
}

export async function validateRefreshToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, refreshToken);
        return payload as unknown as JWTPayload;
    } catch {
        return null;
    }
}
