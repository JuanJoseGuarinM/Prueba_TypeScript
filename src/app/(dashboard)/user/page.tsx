'use client';

import { useRef, useState } from 'react';
import { uploadDocument } from '@/actions/documentActions';
import Swal from 'sweetalert2';

export default function UserPage() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsUploading(true);
        const formData = new FormData(e.currentTarget);
        
        try {
            await uploadDocument(formData);
            formRef.current?.reset();
            Swal.fire('¡Éxito!', 'Documento subido y registrado correctamente en la base de datos', 'success');
        } catch (error: unknown) {
            if (error instanceof Error) {
                Swal.fire('Error', error.message, 'error');
            } else {
                Swal.fire('Error', 'Ha ocurrido un error', 'error');
            }
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 md:p-10">
            <h1 className="text-3xl font-bold text-blue-600 mb-8 text-center md:text-left">Bienvenido! Sube tus Exámenes (C.A.N.D.Y.)</h1>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50">
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-500 uppercase">Selecciona tu documento</label>
                        <input 
                            type="file" 
                            name="file" 
                            required 
                            className="bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isUploading}
                        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all disabled:bg-blue-300"
                    >
                        {isUploading ? 'Subiendo...' : 'Subir Documento'}
                    </button>
                </form>
            </div>
        </div>
    );
}
