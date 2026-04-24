import React, { memo, useState, useCallback, Suspense, useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "@/layouts/features/AdminSidebar";
import AdminTopbar from "@/layouts/features/AdminTopbar";
import PageLoader from "@/components/ui/PageLoader";
import { useAuth } from "@/hooks/useAuth";

const AdminLayout: React.FC = memo(() => {
  const [open, setOpen] = useState(false);
  const { isLoggedIn, role_id } = useAuth();

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return (
    <div className="min-h-screen">
      <AdminSidebar isOpen={open} onClose={close} />
      <AdminTopbar onMenu={toggle} />

      <main className="lg:pt-15! pt-12 md:pl-sidebar md:px-3 min-h-screen overflow-auto bg-gray-50 mb-4">
        <div className="pt-15 md:pt-20 px-5 lg:pt-topbar lg:px-0 lg:pl-2">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
});

export default AdminLayout;
