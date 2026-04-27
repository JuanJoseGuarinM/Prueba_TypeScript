import React from 'react';

// Le decimos a TypeScript cómo es el documento que recibimos
interface Documento {
    id: string;
    createdAt: Date;
}

export default function WeeklyReports({ documentos }: { documentos: Documento[] }) {
    const reportes = [];
    const hoy = new Date();
    
    // 1. Buscamos el lunes de esta semana como punto de partida
    const diferenciaAlLunes = hoy.getDay() === 0 ? 6 : hoy.getDay() - 1;
    const lunesBase = new Date(hoy);
    lunesBase.setHours(0,0,0,0);
    lunesBase.setDate(hoy.getDate() - diferenciaAlLunes);

    // 2. Buscamos la fecha del documento más antiguo para saber hasta dónde retroceder
    let fechaMasAntigua = hoy;
    if (documentos.length > 0) {
        const tiempos = documentos.map(doc => new Date(doc.createdAt).getTime());
        fechaMasAntigua = new Date(Math.min(...tiempos));
    }

    // 3. Generamos las semanas dinámicamente hasta cubrir todo el historial
    let iteracion = 0;
    while (true) {
        const inicioSemana = new Date(lunesBase);
        inicioSemana.setDate(lunesBase.getDate() - (iteracion * 7));
        
        const finSemana = new Date(inicioSemana);
        finSemana.setDate(inicioSemana.getDate() + 7);

        // FILTRO REAL: Contamos cuántos documentos hay verdaderamente en este rango de fechas
        const conteoReal = documentos.filter(doc => {
            const fechaDoc = new Date(doc.createdAt);
            return fechaDoc >= inicioSemana && fechaDoc < finSemana;
        }).length;

        // Solo vamos a mostrar las semanas donde SÍ se subieron documentos 
        // (o siempre mostramos la semana actual para que no se vea vacío)
        if (conteoReal > 0 || iteracion === 0) {
            const etiquetaFecha = inicioSemana.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });

            reportes.push({
                id: iteracion,
                titulo: `Semana del ${etiquetaFecha}`,
                cantidad: conteoReal,
                rango: `${inicioSemana.toLocaleDateString()} - ${finSemana.toLocaleDateString()}`
            });
        }

        // Si ya retrocedimos más allá de nuestro archivo más antiguo, terminamos
        if (inicioSemana <= fechaMasAntigua) {
            break;
        }

        iteracion++;
        // Límite de seguridad por si hay datos erróneos de años atrás
        if (iteracion > 100) break;
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-blue-100 mt-10">
            <h2 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">
                Reportes Semanales (Datos Reales)
            </h2>

            <div className="space-y-4">
                {reportes.map((rep) => (
                    <div key={rep.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors border border-blue-100/50">
                        <div className="flex items-center gap-4">
                            <div className="bg-blue-600 text-white p-2 rounded-lg shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 2v-6m-9-5a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H9z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">{rep.titulo}</p>
                                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">{rep.rango}</p>
                            </div>
                        </div>
                        <div className="text-right flex items-center gap-6">
                            <div>
                                <p className="text-xl font-black text-blue-600">{rep.cantidad}</p>
                                <p className="text-[9px] text-slate-400 font-bold uppercase">Archivos</p>
                            </div>
                            <a href="/api/export/metrics" target="_blank" className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-200 transition-all">
                                Exportar
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
