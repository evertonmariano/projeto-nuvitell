import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

export type UserRole = "admin" | "user" | "custom" | "super_admin";
export type Permission = "view" | "edit" | "customize";

interface User {
    email: string;
    name: string;
    role: UserRole;
    photoUrl?: string; // Data URL for the image
    permissions?: Permission[];
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, method: "email" | "google" | "outlook") => Promise<void>;
    logout: () => void;
    updateUser: (updatedUser: Partial<User>) => void;
    deleteUser: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check localStorage for persisted session
        const storedUser = localStorage.getItem("nuvitell_user");
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                // Validate permissions is an array if present
                if (parsedUser && parsedUser.permissions && !Array.isArray(parsedUser.permissions)) {
                    parsedUser.permissions = [];
                }
                setUser(parsedUser);
            } catch (error) {
                console.error("Failed to parse stored user:", error);
                localStorage.removeItem("nuvitell_user");
            }
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, method: "email" | "google" | "outlook") => {
        setIsLoading(true);
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock Logic
        let role: UserRole = "user";
        let name = "User";
        let permissions: Permission[] = ["view"];

        if (email.toLowerCase() === "superadmin@nuvitell.com") {
            role = "super_admin";
            name = "Super Usuário";
            permissions = ["view", "edit", "customize"]; // Full access implicitly often, but keeping specific perms for now
        } else if (email.toLowerCase() === "admin@nuvitell.com") {
            role = "admin";
            name = "Administrador";
            permissions = ["view", "edit", "customize"];
        } else {
            name = email.split("@")[0];
        }

        const newUser: User = { email, name, role, permissions };
        setUser(newUser);
        localStorage.setItem("nuvitell_user", JSON.stringify(newUser));

        setIsLoading(false);
        navigate("/");
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("nuvitell_user");
        navigate("/login");
    };

    const updateUser = (updatedFields: Partial<User>) => {
        setUser((prev) => {
            if (!prev) return null;
            const newUser = { ...prev, ...updatedFields };
            localStorage.setItem("nuvitell_user", JSON.stringify(newUser));
            return newUser;
        });
    };

    const deleteUser = () => {
        localStorage.removeItem("nuvitell_user");
        setUser(null);
        navigate("/login");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                login,
                logout,
                updateUser,
                deleteUser,
                isLoading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
