import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserRole, Permission } from "./AuthContext";

export interface UserData {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    permissions: Permission[];
    photoUrl?: string;
    createdAt: string;
}

interface UserContextType {
    users: UserData[];
    addUser: (user: Omit<UserData, "id" | "createdAt" | "permissions"> & { permissions?: Permission[] }) => void;
    updateUser: (id: string, user: Partial<UserData>) => void;
    deleteUser: (id: string) => void;
}

const UserContext = createContext<UserContextType | null>(null);

export const useUsers = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUsers must be used within a UserProvider");
    }
    return context;
};

const MOCK_USERS: UserData[] = [
    {
        id: "1",
        name: "Super Usuário",
        email: "superadmin@nuvitell.com",
        role: "super_admin",
        permissions: ["view", "edit", "customize"],
        createdAt: new Date().toISOString()
    },
    {
        id: "2",
        name: "Administrador",
        email: "admin@nuvitell.com",
        role: "admin",
        permissions: ["view", "edit", "customize"],
        createdAt: new Date().toISOString()
    },
    {
        id: "3",
        name: "João Silva",
        email: "joao@exemplo.com",
        role: "user",
        permissions: ["view"],
        createdAt: new Date().toISOString()
    }
];

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [users, setUsers] = useState<UserData[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem("nuvitell_users_db");
        if (stored) {
            try {
                setUsers(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse users db", e);
                setUsers(MOCK_USERS);
            }
        } else {
            setUsers(MOCK_USERS);
            localStorage.setItem("nuvitell_users_db", JSON.stringify(MOCK_USERS));
        }
    }, []);

    const saveUsers = (newUsers: UserData[]) => {
        setUsers(newUsers);
        localStorage.setItem("nuvitell_users_db", JSON.stringify(newUsers));
    };

    const addUser = (userData: Omit<UserData, "id" | "createdAt" | "permissions"> & { permissions?: Permission[] }) => {
        const newUser: UserData = {
            ...userData,
            id: Math.random().toString(36).substr(2, 9),
            permissions: userData.permissions || (userData.role === "user" ? ["view"] : ["view", "edit", "customize"]),
            createdAt: new Date().toISOString()
        };
        saveUsers([...users, newUser]);
    };

    const updateUser = (id: string, updatedFields: Partial<UserData>) => {
        const newUsers = users.map(u => u.id === id ? { ...u, ...updatedFields } : u);
        saveUsers(newUsers);
    };

    const deleteUser = (id: string) => {
        const newUsers = users.filter(u => u.id !== id);
        saveUsers(newUsers);
    };

    return (
        <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
            {children}
        </UserContext.Provider>
    );
};
