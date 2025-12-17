import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";

// Mock Navigate
const mockedNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockedNavigate,
        BrowserRouter: ({ children }: any) => <div>{children}</div>
    };
});


describe("AuthContext", () => {
    beforeEach(() => {
        localStorage.clear();
        mockedNavigate.mockClear();
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
    );

    it("initializes with no user", () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
    });

    it("logs in a normal user successfully", async () => {
        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
            await result.current.login("test@example.com", "email");
        });

        expect(result.current.user).toEqual({
            email: "test@example.com",
            name: "test",
            role: "user"
        });
        expect(result.current.isAuthenticated).toBe(true);
        expect(localStorage.getItem("nuvitell_user")).toBeTruthy();
    });

    it("logs in a super admin successfully", async () => {
        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
            await result.current.login("admin@nuvitell.com", "email");
        });

        expect(result.current.user?.role).toBe("admin");
    });

    it("logs out correctly", async () => {
        const { result } = renderHook(() => useAuth(), { wrapper });

        // Login first
        await act(async () => {
            await result.current.login("user@test.com", "email");
        });

        // Logout
        act(() => {
            result.current.logout();
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
        expect(localStorage.getItem("nuvitell_user")).toBeNull();
        expect(mockedNavigate).toHaveBeenCalledWith("/login");
    });
});
