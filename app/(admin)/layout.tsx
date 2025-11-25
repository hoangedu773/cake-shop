import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/admin/layout/sidebar";
import AdminHeader from "@/components/admin/layout/header";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "admin" && (session.user as any).role !== "ADMIN") {
        redirect("/");
    }

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <AdminHeader user={session.user} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
