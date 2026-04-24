import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useSelector } from "react-redux";
import { io, Socket } from "socket.io-client";

const SocketContext = createContext<Socket | null>(null);
interface SocketProviderProps {
  children: ReactNode;
}
export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const data = useSelector((state: any) => state?.auth);
  const [socket, setSocket] = useState<Socket | null>(null);
  const baseUrl = import.meta.env.VITE_SOCKET_URL;

  useEffect(() => {
    if (!data?.isLoggedIn === true) return;
    const newSocket = io(baseUrl);

    newSocket.on("connect", () => {
      newSocket.emit("user-online", data?.user?.id);
      console.log("Socket connected:", newSocket.id);
    });

    newSocket.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [baseUrl, data]);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};
export const useSocket = () => {
  const socket = useContext(SocketContext);
  if (!socket) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return socket;
};
