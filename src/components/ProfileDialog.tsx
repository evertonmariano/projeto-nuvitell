import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth, UserRole, Permission } from "@/contexts/AuthContext";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

interface ProfileDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const ProfileDialog = ({ open, onOpenChange }: ProfileDialogProps) => {
    const { user, updateUser, deleteUser } = useAuth();
    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [role, setRole] = useState<UserRole>("user");
    const [photoUrl, setPhotoUrl] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [permissions, setPermissions] = useState<Permission[]>([]);

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setRole(user.role as UserRole);
            setPhotoUrl(user.photoUrl || "");
            setPermissions(Array.isArray(user.permissions) ? user.permissions : []);
            // Reset password fields when dialog opens
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowCurrentPassword(false);
            setShowNewPassword(false);
            setShowConfirmPassword(false);
        }
    }, [user, open]);

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePermissionChange = (perm: Permission, checked: boolean) => {
        if (checked) {
            setPermissions([...permissions, perm]);
        } else {
            setPermissions(permissions.filter((p) => p !== perm));
        }
    };

    const handleSave = () => {
        // Password validation
        if (newPassword || currentPassword) {
            if (!currentPassword) {
                toast.error(t("profile.error.currentPasswordRequired")); // We might need to add this key or just use a generic one
                return;
            }
            if (newPassword !== confirmPassword) {
                toast.error(t("profile.error.passwordsDoNotMatch")); // We might need to add this key
                return;
            }
            if (newPassword.length < 6) {
                toast.error(t("profile.error.passwordTooShort"));
                return;
            }
        }

        updateUser({
            name,
            role,
            photoUrl,
            permissions: role === "custom" ? permissions : (role === "admin" || role === "super_admin" ? ["view", "edit", "customize"] : ["view"])
        });

        if (newPassword) {
            toast.success(t("profile.passwordUpdated"));
        } else {
            toast.success(t("profile.saved"));
        }

        onOpenChange(false);
    };

    const getInitials = (name: string) => {
        return name?.substring(0, 2).toUpperCase() || "US";
    };

    const handleDeleteAccount = () => {
        if (user?.role === "super_admin") {
            // Super Admin CAN delete themselves
        }

        // Hypothetical check: if an Admin tries to delete a Super Admin (not possible in Edit Self, but illustrative)
        // if (currentUser?.role === 'admin' && targetUser?.role === 'super_admin') { ... }

        if (confirm(t("profile.deleteConfirm") + "\n" + t("profile.deleteWarning"))) {
            deleteUser();
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{t("profile.title")}</DialogTitle>
                    <DialogDescription>
                        {t("profile.description")}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">

                    {/* Avatar Section */}
                    <div className="flex flex-col items-center gap-4">
                        <Avatar className="h-24 w-24 border-2 border-primary/20">
                            <AvatarImage src={photoUrl} />
                            <AvatarFallback className="text-2xl">{getInitials(name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex items-center gap-2">
                            <Input
                                id="picture"
                                type="file"
                                className="w-full max-w-xs"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            {t("profile.name")}
                        </Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="col-span-3"
                        />
                    </div>

                    {/* Role Section (Simulated) */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">
                            {t("profile.role")}
                        </Label>
                        <Select value={role} onValueChange={(val: UserRole) => setRole(val)}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder={t("profile.selectRole")} />
                            </SelectTrigger>
                            <SelectContent>
                                {user?.role === "super_admin" && (
                                    <SelectItem value="super_admin">{t("profile.roles.superAdmin")}</SelectItem>
                                )}
                                <SelectItem value="admin">{t("profile.roles.admin")}</SelectItem>
                                <SelectItem value="user">{t("profile.roles.user")}</SelectItem>
                                <SelectItem value="custom">{t("profile.roles.custom")}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Permissions (Only for Custom) */}
                    {role === "custom" && (
                        <div className="grid grid-cols-4 gap-4">
                            <Label className="text-right self-start pt-2">{t("profile.permissions")}</Label>
                            <div className="col-span-3 flex flex-col gap-2">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="perm-view" checked={permissions.includes("view")} onCheckedChange={(c) => handlePermissionChange("view", !!c)} />
                                    <label htmlFor="perm-view" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{t("profile.perms.view")}</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="perm-edit" checked={permissions.includes("edit")} onCheckedChange={(c) => handlePermissionChange("edit", !!c)} />
                                    <label htmlFor="perm-edit" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{t("profile.perms.edit")}</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="perm-cust" checked={permissions.includes("customize")} onCheckedChange={(c) => handlePermissionChange("customize", !!c)} />
                                    <label htmlFor="perm-cust" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{t("profile.perms.customize")}</label>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="border-t border-border my-2"></div>

                    {/* Change Password Section */}
                    <div className="space-y-4">
                        <h4 className="font-medium text-sm">{t("profile.changePassword")}</h4>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="current-password" className="text-right">
                                {t("profile.currentPassword")}
                            </Label>
                            <div className="col-span-3 relative">
                                <Input
                                    id="current-password"
                                    type={showCurrentPassword ? "text" : "password"}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className="pr-10"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                >
                                    {showCurrentPassword ? (
                                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-muted-foreground" />
                                    )}
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-password" className="text-right">
                                {t("profile.newPassword")}
                            </Label>
                            <div className="col-span-3 relative">
                                <Input
                                    id="new-password"
                                    type={showNewPassword ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="pr-10"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                >
                                    {showNewPassword ? (
                                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-muted-foreground" />
                                    )}
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="confirm-password" className="text-right">
                                {t("profile.confirmNewPassword")}
                            </Label>
                            <div className="col-span-3 relative">
                                <Input
                                    id="confirm-password"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="pr-10"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-muted-foreground" />
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-border my-2"></div>

                    {/* Delete Account Section */}
                    <div className="flex justify-start">
                        <Button variant="destructive" onClick={handleDeleteAccount}>
                            {t("profile.deleteAccount")}
                        </Button>
                    </div>

                </div>
                <DialogFooter>
                    <Button onClick={handleSave}>{t("profile.save")}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default ProfileDialog;
