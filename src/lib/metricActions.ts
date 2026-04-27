'use server';

import prisma from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function saveMetric(formData: FormData) {
    const id = formData.get('id') as string; // If there is an ID, it's an edit
    const name = formData.get('name') as string;
    const type = formData.get('type') as string;
    const range = formData.get('range') as string;
    const status = formData.get('status') as string;

    if (!name || !type || !range || !status) {
        throw new Error('Todos los campos son obligatorios');
    }

    if (id) {
        // Editar
        await prisma.metric.update({
            where: { id },
            data: { name, type, range, status },
        });
    } else {
        // Crear
        await prisma.metric.create({
            data: { name, type, range, status },
        });
    }

    revalidatePath('/admin/metrics');
}

export async function getMetrics() {
    return await prisma.metric.findMany({
        orderBy: { name: 'asc' }
    });
}

export async function deleteMetric(id: string) {
    await prisma.metric.delete({
        where: { id }
    });
    revalidatePath('/admin/metrics');
}
