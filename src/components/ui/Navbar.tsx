'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
    const router = useRouter();
    const [userAuth, setUserAuth] = useState<{ email: string, role?: string } | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('usuario-logueado');
        if (storedUser) {
            try {
                setUserAuth(JSON.parse(storedUser));
            } catch (e) {
                console.error("Error parseando usuario", e);
            }
        }
    }, []);

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            localStorage.removeItem('usuario-logueado');
            setUserAuth(null);
            window.location.href = '/login';
        } catch (error) {
            console.error("Error al cerrar sesión", error);
        }
    };

    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white text-slate-900 shadow-sm border-b border-blue-100">
            <div className="text-xl tracking-wider font-bold text-blue-600">
                C.A.N.D.Y.
            </div>

            <div className="flex gap-6 text-sm font-medium items-center">
                <Link
                    href={!userAuth ? "/" : (userAuth.role === 'ADMIN' ? '/admin' : '/user')}
                    className="hover:text-blue-500 transition-colors font-bold"
                >
                    Inicio
                </Link>

                {!userAuth ? (
                    <>
                        <Link href="/login" className="hover:text-blue-500 transition-colors">Login</Link>
                        <Link href="/register" className="hover:text-blue-500 transition-colors">Register</Link>
                    </>
                ) : (
                    <>
                        {userAuth.role === 'ADMIN' && (
                            <>
                                <a
                                    href="/api/export/metrics"
                                    target="_blank"
                                    className="bg-green-100 text-black-700 px-3 py-1.5 rounded-lg hover:bg-purple-200 transition-colors font-bold shadow-sm"
                                >
                                    CSV Métricas
                                </a>
                                <Link
                                    href="/admin/metrics"
                                    className="hover:text-blue-500 transition-colors"
                                >
                                    Métricas
                                </Link>
                            </>
                        )}
                        <button
                            onClick={handleLogout}
                            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors font-bold shadow-sm"
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}