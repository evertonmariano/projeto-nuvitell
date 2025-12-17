import { User, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import ProfileDialog from "./ProfileDialog";
import NotificationsMenu from "./NotificationsMenu";

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  const getInitials = (name: string) => {
    return name?.substring(0, 2).toUpperCase() || "US";
  };

  return (
    <header className="h-16 bg-primary flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-primary-foreground">{title}</h1>

      <div className="flex items-center gap-4">
        <LanguageSwitcher />



        {/* Notifications */}
        <NotificationsMenu />

        {/* User Avatar & Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full border-2 border-primary-foreground/30 p-0 hover:bg-transparent">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.photoUrl} alt="User" />
                <AvatarFallback className="bg-accent text-accent-foreground text-sm font-medium">
                  {getInitials(user?.name || "")}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email}
                </p>
                <p className="text-xs font-semibold text-primary mt-1 capitalize">
                  {user?.role}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setProfileOpen(true)}>
              <User className="mr-2 h-4 w-4" />
              <span>{t("profile.menu")}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>{t("logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} />

      </div>
    </header>
  );
};

export default Header;
