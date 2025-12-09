import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import type { Dustbin, Notification } from '../types';

interface WebSocketContextType {
  dustbins: Dustbin[];
  notifications: Notification[];
  isConnected: boolean;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

interface WebSocketProviderProps {
  children: ReactNode;
}

export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({ children }) => {
  const [dustbins, setDustbins] = useState<Dustbin[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [stompClient, setStompClient] = useState<Client | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:9090/api/ws';
    const socket = new SockJS(wsUrl);
    const client = new Client({
      webSocketFactory: () => socket as any,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        setIsConnected(true);
        client.subscribe('/topic/dustbins', (message) => {
          const dustbin: Dustbin = JSON.parse(message.body);
          setDustbins((prev) => {
            const index = prev.findIndex((d) => d.id === dustbin.id);
            if (index >= 0) {
              const updated = [...prev];
              updated[index] = dustbin;
              return updated;
            }
            return [...prev, dustbin];
          });
        });
        
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.userId) {
          client.subscribe(`/topic/notifications/${user.userId}`, (message) => {
            const notification: Notification = JSON.parse(message.body);
            setNotifications((prev) => [notification, ...prev]);
          });
        }
      },
      onDisconnect: () => {
        setIsConnected(false);
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame);
      },
    });

    client.activate();
    setStompClient(client);

    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, []);


  return (
    <WebSocketContext.Provider value={{ dustbins, notifications, isConnected }}>
      {children}
    </WebSocketContext.Provider>
  );
};

