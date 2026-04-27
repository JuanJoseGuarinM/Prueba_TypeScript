'use client';
import { saveMetric, deleteMetric, getMetrics } from '@/actions/metricActions';
import { useEffect, useState, useRef } from 'react';
import Swal from 'sweetalert2';
import { Metric } from '@/types/metric';

export default function MetricsPage() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<Metric | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const loadMetrics = async () => {
    const data = await getMetrics();
    setMetrics(data);
  };

  useEffect(() => {
    loadMetrics();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await saveMetric(formData);
      setSelectedMetric(null);
      formRef.current?.reset();
      loadMetrics();
      Swal.fire('¡Éxito!', 'Métrica guardada correctamente', 'success');
    } catch (error: unknown) {
      if (error instanceof Error) {
        Swal.fire('Error', error.message, 'error');
      } else {
        Swal.fire('Error', 'Error desconocido', 'error');
      }
    }
  };

  const handleDelete = async (id: string) => {
    const confirm = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'No podrás revertir esto',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, borrar'
    });
    if (confirm.isConfirmed) {
      await deleteMetric(id);
      loadMetrics();
      Swal.fire('Borrado', 'La métrica ha sido eliminada', 'success');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-8 text-center md:text-left">C.A.N.D.Y. Metrics</h1>

      {/* Formulario */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50 mb-10">
        <h2 className="text-xl font-bold mb-5 text-slate-800">
          {selectedMetric ? 'Editar Métrica' : 'Crear Nueva Métrica'}
        </h2>
        <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input type="hidden" name="id" value={selectedMetric?.id || ''} />

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Nombre</label>
            <input
              type="text"
              name="name"
              required
              defaultValue={selectedMetric?.name || ''}
              className="bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="Nombre..."
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Tipo</label>
            <select
              name="type"
              required
              defaultValue={selectedMetric?.type || ''}
              className="bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            >
              <option value="">Tipo...</option>
              <option value="Interpretaciones IA">Interpretaciones IA</option>
              <option value="Alertas de Salud">Alertas de Salud</option>
              <option value="Pacientes">Pacientes</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Rango</label>
            <select
              name="range"
              required
              defaultValue={selectedMetric?.range || ''}
              className="bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            >
              <option value="">Rango...</option>
              <option value="Día">Día</option>
              <option value="Semana">Semana</option>
              <option value="Mes">Mes</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Estado</label>
            <select
              name="status"
              required
              defaultValue={selectedMetric?.status || 'Activo'}
              className="bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>

          <div className="lg:col-span-4 flex justify-end gap-3 mt-2">
            {selectedMetric && (
              <button
                type="button"
                onClick={() => setSelectedMetric(null)}
                className="bg-slate-400 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-500 transition-all"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all"
            >
              {selectedMetric ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl shadow-lg border border-blue-50 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr className="text-slate-500 text-xs font-bold uppercase">
              <th className="p-4">Métrica</th>
              <th className="p-4">Tipo / Rango</th>
              <th className="p-4 text-center">Estado</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {metrics.map((m) => (
              <tr key={m.id} className="hover:bg-blue-50/20">
                <td className="p-4 text-slate-800 font-bold">{m.name}</td>
                <td className="p-4 text-slate-500 text-sm">{m.type} | {m.range}</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${m.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {m.status}
                  </span>
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button
                    onClick={() => setSelectedMetric(m)}
                    className="text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-100 transition-all"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="text-red-600 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold border border-red-100 transition-all"
                  >
                    Borrar
                  </button>
                </td>
              </tr>
            ))}
            {metrics.length === 0 && (
              <tr>
                <td colSpan={4} className="p-10 text-center text-slate-400">Sin datos registrados</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
