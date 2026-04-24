import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@/styles/index.css";
import { Provider } from "react-redux";
import { store, persistor } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { ToastProvider } from "@/components/toast";
import { ConfirmDialogProvider } from "@/components/ui/ConfirmDialogProvider";
import { SocketProvider } from "./components/SocketProvider";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Suspense>
    <Provider store={store}>
      <SocketProvider>
        <PersistGate persistor={persistor}>
          <ToastProvider position="top-right" darkMode={false}>
            <ConfirmDialogProvider>
              <App />
            </ConfirmDialogProvider>
          </ToastProvider>
        </PersistGate>
      </SocketProvider>
    </Provider>
  </Suspense>,
);
