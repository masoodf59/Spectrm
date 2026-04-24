// import React from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "@/hooks/useAuth";

// const ProtectedRoute: React.FC<{ roles?: string[] }> = ({ roles }) => {
//   const { isLoggedIn, role_id } = useAuth();
//   if (!isLoggedIn) return <Navigate to="/login" replace />;
//   if (roles && roles.length && !roles.includes(role_id as number))
//     return <Navigate to="/unauth" replace />;
//   return <Outlet />;
// };

// export default ProtectedRoute;
