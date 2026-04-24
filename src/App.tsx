import React, { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import ErrorBoundary from "@/pages/ErrorBoundary";
import { router } from "@/routes/router";
import { SocketProvider } from "./components/SocketProvider";

const App: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
};

export default App;
