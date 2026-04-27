'use server';

import prisma from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { validateRefreshToken } from '@/lib/jwt';

export async function uploadDocument(formData: FormData) {
    const file = formData.get('file') as File;
    if (!file) {
        throw new Error('No se encontró el archivo');
    }

    const cookieStore = await cookies();
    const token = cookieStore.get('refreshToken')?.value;

    if (!token) {
        throw new Error('No autorizado');
    }

    const user = await validateRefreshToken(token);
    if (!user || !user.id) {
        throw new Error('Usuario inválido');
    }

    const name = file.name;

    await prisma.document.create({
        data: {
            name,
            userId: user.id,
        }
    });

    revalidatePath('/admin');
    revalidatePath('/user');
}
