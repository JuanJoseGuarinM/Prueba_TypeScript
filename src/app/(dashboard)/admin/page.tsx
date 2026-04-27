import prisma from '@/lib/db';
import DashboardClient from './DashboardClient';
import WeeklyReports from '@/components/ui/WeeklyReports';

export default async function AdminDashboardPage() {
    // 1. Total Pacientes (USER role)
    const totalPatients = await prisma.user.count({
        where: { role: 'USER' }
    });

    // 2. Análisis Realizados (Document count)
    const totalDocuments = await prisma.document.count();

    // 3. Gráfica de Barras: Mostrar los últimos 7 días con un diseño bonito

    // Paso A: Crear nuestra "lista de barras" base con los últimos 7 días vacíos (count: 0)
    const chartData: { date: string; count: number }[] = [];

    // Este bucle cuenta en reversa desde 6 hasta 0. En cada vuelta averigua qué fecha 
    // fue hace 'X' días (ej: hace 6 días, hace 5 días...) y la agrega a nuestra lista con 0 documentos.
    for (let diasAtras = 6; diasAtras >= 0; diasAtras--) {
        const dia = new Date();
        dia.setDate(dia.getDate() - diasAtras);
        // Formato bonito de texto: "24 oct"
        const fechaTexto = dia.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });

        // Empezamos asumiendo que no hubo documentos ese día
        chartData.push({ date: fechaTexto, count: 0 });
    }

    // Paso B: Traer de la base de datos solo los documentos de la última semana
    const unaSemanaAtras = new Date();
    unaSemanaAtras.setDate(unaSemanaAtras.getDate() - 7);

    const documentosRecientes = await prisma.document.findMany({
        where: { createdAt: { gte: unaSemanaAtras } },
        select: { createdAt: true } // Solo pedimos la fecha para ser más rápidos
    });

    // Paso C: Recorrer cada documento que nos llegó y sumarlo a su respectivo día
    for (let doc of documentosRecientes) {
        const fechaDelDoc = doc.createdAt.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });

        // Buscamos cuál es la barra de la gráfica que corresponde a esta fecha
        const barraCorrespondiente = chartData.find(barra => barra.date === fechaDelDoc);

        // Si la barra existe, le sumamos 1 documento más a su contador
        if (barraCorrespondiente) {
            barraCorrespondiente.count = barraCorrespondiente.count + 1;
        }
    }

    // 4. Últimos 5 documentos subidos (para la tabla inferior)
    const ultimosDocumentos = await prisma.document.findMany({
        take: 5, // Solo traer 5 registros
        orderBy: { createdAt: 'desc' }, // Ordenarlos del más nuevo al más viejo
        include: {
            user: { select: { email: true } } // Incluir el dato del usuario que lo creó
        }
    });

    // 5. Todos los documentos para los reportes automáticos
    const todosLosDocumentos = await prisma.document.findMany({
        orderBy: { createdAt: 'asc' }
    });

    return (
        <div className="max-w-5xl mx-auto p-6 md:p-10">
            <h1 className="text-3xl font-bold text-blue-600 mb-8">Dashboard Admin</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-50/50 transform translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-slate-500 uppercase tracking-wide">Total Pacientes</h2>
                        <p className="text-6xl font-extrabold text-blue-600 mt-3 drop-shadow-sm">{totalPatients}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-50/50 transform translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-slate-500 uppercase tracking-wide">Análisis Realizados</h2>
                        <p className="text-6xl font-extrabold text-blue-600 mt-3 drop-shadow-sm">{totalDocuments}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xl border border-blue-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">Documentos por día (Última semana)</h2>
                <DashboardClient chartData={chartData} />
            </div>

            {/* Tabla de los últimos 5 documentos */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-blue-100 mt-10">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 border-b border-slate-100 pb-3 gap-4">
                    <h2 className="text-xl font-bold text-slate-800">
                        Últimos Documentos Subidos
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-500 text-xs uppercase tracking-wider bg-slate-50">
                                <th className="p-4 font-bold rounded-l-lg">Documento</th>
                                <th className="p-4 font-bold">Usuario</th>
                                <th className="p-4 font-bold rounded-r-lg text-right">Fecha</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {ultimosDocumentos.map((doc) => (
                                <tr key={doc.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="p-4 text-sm font-semibold text-slate-800 whitespace-nowrap">
                                        {doc.name}
                                    </td>
                                    <td className="p-4 text-sm text-slate-600">
                                        {doc.user.email}
                                    </td>
                                    <td className="p-4 text-sm text-slate-500 text-right whitespace-nowrap">
                                        {doc.createdAt.toLocaleDateString('es-ES', {
                                            year: 'numeric', month: 'short', day: 'numeric',
                                            hour: '2-digit', minute: '2-digit'
                                        })}
                                    </td>
                                </tr>
                            ))}
                            {ultimosDocumentos.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="p-8 text-center text-slate-400">
                                        Aún no hay documentos registrados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Sección de Reportes Automáticos (Lógica de Examen) */}
            <WeeklyReports documentos={todosLosDocumentos} />
        </div>
    );
}

