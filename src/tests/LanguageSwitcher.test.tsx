import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import LanguageSwitcher from "../components/LanguageSwitcher";
import "../i18n"; // Import i18n config
import i18n from "i18next";

describe("LanguageSwitcher", () => {
    beforeEach(() => {
        i18n.changeLanguage("pt-BR"); // Reset to default
    });

    it("renders successfully", () => {
        render(<LanguageSwitcher />);
        // It renders a button with "Switch Language" sr-only text or we check for the icon logic if possible.
        // ShadCN triggers can be tricky, looking for the button.
        const button = screen.getByRole("button");
        expect(button).toBeInTheDocument();
    });

    it("changes language when option is selected", async () => {
        render(<LanguageSwitcher />);

        const button = screen.getByRole("button");
        fireEvent.click(button); // Open dropdown

        const englishOption = screen.getByText("English (US)");
        fireEvent.click(englishOption);

        expect(i18n.language).toBe("en-US");

        fireEvent.click(button); // Open again
        const portugueseOption = screen.getByText("Português (Brasil)");
        fireEvent.click(portugueseOption);

        expect(i18n.language).toBe("pt-BR");
    });
});
