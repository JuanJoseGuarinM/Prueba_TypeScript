import { Metadata } from "next";

export const metadata: Metadata = {
    title: "C.A.N.D.Y. - Login",
    description: "Inicia sesión en C.A.N.D.Y. para gestionar tus exámenes.",
};

export default function authLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-white overflow-hidden relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/6 rounded-full blur-[120px] pointer-events-none" />
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
                <div className="text-center mb-8">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-4">
                        <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Seguridad AI</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">
                        C.A.N.D.Y.
                    </h1>
                </div>
                {children}
                <p className="text-center mt-8 text-sm text-gray-600 font-light">
                    &copy; 2026 C.A.N.D.Y. - Potenciado por Agentes
                </p>
            </div>
        </div>
    );
}