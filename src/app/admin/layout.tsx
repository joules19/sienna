import { AdminSidebar } from './AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[#F0F2F5]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        {children}
      </div>
    </div>
  );
}
