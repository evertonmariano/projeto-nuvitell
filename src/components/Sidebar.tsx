import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Phone,
  GitBranch,
  Globe,
  PlayCircle,
  Settings,
  CreditCard,
  HelpCircle,
  LogOut,
  Users as UsersIcon,
} from "lucide-react";
import NuvitellLogo from "./NuvitellLogo";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const { t } = useTranslation();

  const navigation = [
    { name: t("nav.dashboard"), href: "/", icon: LayoutDashboard },
    { name: t("nav.extensions"), href: "/extensions", icon: Phone },
    { name: t("nav.ivr"), href: "/ivr", icon: GitBranch },
    { name: t("nav.trunks"), href: "/trunks", icon: Globe },
    { name: t("nav.recordings"), href: "/recordings", icon: PlayCircle },
    { name: t("nav.settings"), href: "/settings", icon: Settings },
  ];

  if (user?.role === "admin" || user?.role === "super_admin") {
    navigation.splice(1, 0, { name: t("users.title"), href: "/users", icon: UsersIcon });
  }

  const bottomNavigation = [
    { name: t("nav.billing"), href: "/billing", icon: CreditCard },
    { name: t("nav.support"), href: "/support", icon: HelpCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar flex flex-col border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex justify-center py-6">
        <NuvitellLogo className="text-sidebar-foreground" size="large" />
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-2 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={`sidebar-item ${isActive ? "sidebar-item-active" : ""}`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="px-2 pb-4 space-y-1">
        {bottomNavigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={`sidebar-item ${isActive ? "sidebar-item-active" : ""}`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">
          © 2024 Nuvitell VoIP Solutions
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
