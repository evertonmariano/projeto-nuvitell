import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Trash2, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const extensions = [
  { id: 1, extension: "1001", name: "John Silva", email: "john@company.com", status: "Registered", calls: 45 },
  { id: 2, extension: "1002", name: "Maria Santos", email: "maria@company.com", status: "Registered", calls: 32 },
  { id: 3, extension: "1003", name: "Pedro Costa", email: "pedro@company.com", status: "Unregistered", calls: 0 },
  { id: 4, extension: "1004", name: "Ana Lima", email: "ana@company.com", status: "Registered", calls: 28 },
  { id: 5, extension: "1005", name: "Carlos Oliveira", email: "carlos@company.com", status: "Registered", calls: 56 },
];

const Extensions = () => {
  const { t } = useTranslation();

  return (
    <DashboardLayout title={t("extensions.title")}>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("extensions.stats.total")}</p>
                  <p className="text-3xl font-bold text-foreground">125</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("extensions.stats.registered")}</p>
                  <p className="text-3xl font-bold text-status-online">98</p>
                </div>
                <Badge className="bg-green-100 text-green-800">{t("extensions.stats.online")}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("extensions.stats.unregistered")}</p>
                  <p className="text-3xl font-bold text-status-offline">27</p>
                </div>
                <Badge variant="destructive">{t("extensions.stats.offline")}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("extensions.stats.activeCalls")}</p>
                  <p className="text-3xl font-bold text-nuvitell-blue">12</p>
                </div>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nuvitell-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-nuvitell-blue"></span>
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extensions Table */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium">{t("extensions.list.title")}</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("extensions.list.search")}
                  className="pl-10 w-64"
                />
              </div>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="h-4 w-4 mr-2" />
                {t("extensions.list.new")}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.extension")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.name")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.email")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.status")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium text-center">{t("extensions.list.headers.callsToday")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium text-right">{t("extensions.list.headers.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {extensions.map((ext) => (
                  <TableRow key={ext.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{ext.extension}</TableCell>
                    <TableCell>{ext.name}</TableCell>
                    <TableCell className="text-muted-foreground">{ext.email}</TableCell>
                    <TableCell>
                      <Badge
                        className={ext.status === "Registered"
                          ? "bg-green-100 text-green-800 hover:bg-green-200"
                          : "bg-red-100 text-red-800 hover:bg-red-200"
                        }
                      >
                        {ext.status === "Registered" ? t("extensions.stats.registered") : t("extensions.stats.unregistered")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">{ext.calls}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Extensions;
