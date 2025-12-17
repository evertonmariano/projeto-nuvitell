import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useUsers, UserData } from "@/contexts/UserContext";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import UserFormDialog from "@/components/UserFormDialog";
import DashboardLayout from "@/components/DashboardLayout";
import { toast } from "sonner";

const Users = () => {
    const { t } = useTranslation();
    const { user: currentUser } = useAuth();
    const { users, deleteUser } = useUsers();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<UserData | undefined>(undefined);

    // Filter users based on RBAC
    const visibleUsers = users.filter((u) => {
        if (currentUser?.role === "super_admin") return true; // Super Admin sees all
        if (currentUser?.role === "admin") {
            // Admin does NOT see Super Admins
            return u.role !== "super_admin";
        }
        return false; // Standard users shouldn't be here anyway
    });

    const handleAddUser = () => {
        setUserToEdit(undefined);
        setIsDialogOpen(true);
    };

    const handleEditUser = (user: UserData) => {
        setUserToEdit(user);
        setIsDialogOpen(true);
    };

    const handleDeleteUser = (user: UserData) => {
        if (confirm(t("users.dialog.deleteConfirm"))) {
            if (currentUser?.role === "admin" && user.role === "super_admin") {
                toast.error(t("profile.error.cannotDeleteSuperAdmin"));
                return;
            }
            deleteUser(user.id);
            toast.success("User deleted");
        }
    };

    const getRoleBadge = (role: UserRole) => {
        switch (role) {
            case "super_admin":
                return <Badge variant="destructive" className="bg-purple-600 hover:bg-purple-700">{t("profile.roles.superAdmin")}</Badge>;
            case "admin":
                return <Badge variant="default" className="bg-primary">{t("profile.roles.admin")}</Badge>;
            case "user":
                return <Badge variant="secondary">{t("profile.roles.user")}</Badge>;
            case "custom":
                return <Badge variant="outline">{t("profile.roles.custom")}</Badge>;
            default:
                return <Badge variant="outline">{role}</Badge>;
        }
    };

    return (
        <DashboardLayout title={t("users.title")}>
            <div className="space-y-6 animate-fade-in">
                <div className="flex justify-end">
                    <Button onClick={handleAddUser}>
                        <Plus className="mr-2 h-4 w-4" />
                        {t("users.list.add")}
                    </Button>
                </div>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg font-medium">{t("users.list.title")}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-primary hover:bg-primary">
                                    <TableHead className="text-primary-foreground font-medium">{t("users.list.headers.name")}</TableHead>
                                    <TableHead className="text-primary-foreground font-medium">{t("users.list.headers.email")}</TableHead>
                                    <TableHead className="text-primary-foreground font-medium">{t("users.list.headers.role")}</TableHead>
                                    <TableHead className="text-primary-foreground font-medium text-right">{t("users.list.headers.actions")}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {visibleUsers.map((user) => (
                                    <TableRow key={user.id} className="hover:bg-muted/50">
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEditUser(user)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDeleteUser(user)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <UserFormDialog
                    open={isDialogOpen}
                    onOpenChange={setIsDialogOpen}
                    userToEdit={userToEdit}
                />
            </div>
        </DashboardLayout>
    );
};

export default Users;
