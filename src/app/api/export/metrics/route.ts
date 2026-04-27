import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
    // 1. Traemos todas las métricas de la base de datos
    const listaDeMetricas = await prisma.metric.findMany();

    // 2. Títulos de las columnas (el encabezado del Excel)
    let contenido = "NOMBRE,TIPO,RANGO,ESTADO\n";

    // 3. Vamos una por una sumando la información al texto
    for (let metrica of listaDeMetricas) {
        contenido = contenido + metrica.name + "," + metrica.type + "," + metrica.range + "," + metrica.status + "\n";
    }

    // 4. Enviamos el archivo para descargar
    return new NextResponse(contenido, {
        headers: {
            'Content-Type': 'text/csv',
            'Content-Disposition': 'attachment; filename=metricas_candy.csv'
        }
    });
}
