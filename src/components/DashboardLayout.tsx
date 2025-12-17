import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useTranslation } from "react-i18next";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="ml-64">
        <Header title={title} />
        <main className="p-6">
          {children}
        </main>
        {/* Footer */}
        <footer className="px-6 py-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>© 2024 Nuvitell VoIP Solutions</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground transition-colors">{t("privacy")}</a>
            <a href="#" className="hover:text-foreground transition-colors">{t("links")}</a>
            <a href="#" className="hover:text-foreground transition-colors">{t("contact")}</a>
            <a href="#" className="hover:text-foreground transition-colors">{t("logout")}</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
