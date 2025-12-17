import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Login from "../pages/Login";
import { AuthProvider } from "../contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";

// Mock useNavigate
const mockedNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockedNavigate
    };
});

// Wrapper for providers
const renderWithProviders = (component: React.ReactNode) => {
    return render(
        <BrowserRouter>
            <AuthProvider>
                {component}
                <Toaster />
            </AuthProvider>
        </BrowserRouter>
    );
};

describe("Login Component", () => {

    it("renders login form correctly", () => {
        renderWithProviders(<Login />);
        expect(screen.getByText("Nuvitell")).toBeInTheDocument();
        expect(screen.getByLabelText("Email")).toBeInTheDocument();
        expect(screen.getByLabelText("Password")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Sign In" })).toBeInTheDocument();
    });

    it("switches to register tab", () => {
        renderWithProviders(<Login />);
        const registerTab = screen.getByRole("tab", { name: "Register" });
        fireEvent.click(registerTab);

        expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Create Account" })).toBeInTheDocument();
    });

    it("displays error when submitting empty form", async () => {
        renderWithProviders(<Login />);
        const submitButton = screen.getByRole("button", { name: "Sign In" });
        fireEvent.click(submitButton);

        // Ideally check for HTML5 validation or toast message
        // Since HTML5 validation prevents submission, we might not see the toast unless we bypass it or fill correctly
        const emailInput = screen.getByLabelText("Email");
        expect(emailInput).toBeInvalid();
    });

    it("simulates successful login with valid credentials", async () => {
        renderWithProviders(<Login />);

        fireEvent.change(screen.getByLabelText("Email"), { target: { value: "user@example.com" } });
        fireEvent.change(screen.getByLabelText("Password"), { target: { value: "password123" } });

        const submitButton = screen.getByRole("button", { name: "Sign In" });
        fireEvent.click(submitButton);

        await waitFor(() => {
            // Check if navigate was called to home
            expect(mockedNavigate).toHaveBeenCalledWith("/");
        });
    });

    it("simulates Super Admin login", async () => {
        renderWithProviders(<Login />);

        fireEvent.change(screen.getByLabelText("Email"), { target: { value: "admin@nuvitell.com" } });
        fireEvent.change(screen.getByLabelText("Password"), { target: { value: "admin" } });

        fireEvent.click(screen.getByRole("button", { name: "Sign In" }));

        await waitFor(() => {
            expect(mockedNavigate).toHaveBeenCalledWith("/");
            // We could verify localStorage here too
            const storedUser = JSON.parse(localStorage.getItem("nuvitell_user") || "{}");
            expect(storedUser.role).toBe("admin");
        });
    });

    it("has social login buttons", () => {
        renderWithProviders(<Login />);
        expect(screen.getByText("Google")).toBeInTheDocument();
        expect(screen.getByText("Outlook")).toBeInTheDocument();
    });
});
