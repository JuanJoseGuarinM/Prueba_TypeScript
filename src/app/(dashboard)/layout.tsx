export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="dashboard-layout min-h-screen bg-gradient-to-br from-white to-blue-50">
            {children}
        </div>
    );
}
