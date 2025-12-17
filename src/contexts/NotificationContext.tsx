import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Notification {
    id: string;
    title: string;
    message: string;
    date: string;
    read: boolean;
    type: "info" | "warning" | "success" | "error";
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    clearNotification: (id: string) => void;
    addNotification: (notification: Omit<Notification, "id" | "date" | "read">) => void;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error("useNotifications must be used within a NotificationProvider");
    }
    return context;
};

const MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: "1",
        title: "Welcome to Nuvitell",
        message: "Your account has been successfully set up.",
        date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        read: false,
        type: "success"
    },
    {
        id: "2",
        title: "System Update",
        message: "Scheduled maintenance will occur on Sunday at 2:00 AM.",
        date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        read: false,
        type: "info"
    },
    {
        id: "3",
        title: "Missed Call",
        message: "You have a missed call from +55 11 99999-9999.",
        date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
        read: true,
        type: "warning"
    }
];

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        // In a real app, fetch from API. using Mock for now.
        setNotifications(MOCK_NOTIFICATIONS);
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const clearNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const addNotification = (notif: Omit<Notification, "id" | "date" | "read">) => {
        const newNotification: Notification = {
            ...notif,
            id: Math.random().toString(36).substr(2, 9),
            date: new Date().toISOString(),
            read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    return (
        <NotificationContext.Provider value={{
            notifications,
            unreadCount,
            markAsRead,
            markAllAsRead,
            clearNotification,
            addNotification
        }}>
            {children}
        </NotificationContext.Provider>
    );
};
