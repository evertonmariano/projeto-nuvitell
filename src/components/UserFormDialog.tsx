import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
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
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { UserData, useUsers } from "@/contexts/UserContext";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface UserFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    userToEdit?: UserData;
}

const UserFormDialog = ({ open, onOpenChange, userToEdit }: UserFormDialogProps) => {
    const { t } = useTranslation();
    const { addUser, updateUser } = useUsers();
    const { user: currentUser } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<UserRole>("user");

    useEffect(() => {
        if (open) {
            if (userToEdit) {
                setName(userToEdit.name);
                setEmail(userToEdit.email);
                setRole(userToEdit.role);
            } else {
                setName("");
                setEmail("");
                setRole("user");
            }
        }
    }, [open, userToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Simple validation
        if (!name || !email) {
            toast.error(t("login.error.fillFields")); // Reuse login error key or create new one
            return;
        }

        if (userToEdit) {
            updateUser(userToEdit.id, { name, email, role });
        } else {
            addUser({ name, email, role });
        }

        toast.success(t("users.dialog.success"));
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{userToEdit ? t("users.dialog.editTitle") : t("users.dialog.addTitle")}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            {t("users.list.headers.name")}
                        </Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                            {t("users.list.headers.email")}
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">
                            {t("users.list.headers.role")}
                        </Label>
                        <Select value={role} onValueChange={(val: UserRole) => setRole(val)}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder={t("profile.selectRole")} />
                            </SelectTrigger>
                            <SelectContent>
                                {currentUser?.role === "super_admin" && (
                                    <SelectItem value="super_admin">{t("profile.roles.superAdmin")}</SelectItem>
                                )}
                                <SelectItem value="admin">{t("profile.roles.admin")}</SelectItem>
                                <SelectItem value="user">{t("profile.roles.user")}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <DialogFooter>
                        <Button type="submit">{t("users.dialog.save")}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default UserFormDialog;
