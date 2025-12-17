import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Globe, ArrowUpRight, ArrowDownLeft } from "lucide-react";

const trunks = [
  {
    id: 1,
    name: "Primary SIP",
    provider: "VoIP Provider A",
    status: "Connected",
    type: "SIP",
    channels: 30,
    inbound: 156,
    outbound: 234
  },
  {
    id: 2,
    name: "Backup Trunk",
    provider: "VoIP Provider B",
    status: "Connected",
    type: "SIP",
    channels: 20,
    inbound: 45,
    outbound: 67
  },
  {
    id: 3,
    name: "Local PSTN",
    provider: "Telecom Company",
    status: "Disconnected",
    type: "PRI",
    channels: 15,
    inbound: 0,
    outbound: 0
  },
];

import { useTranslation } from "react-i18next";

const Trunks = () => {
  const { t } = useTranslation();

  return (
    <DashboardLayout title={t("trunks.title")}>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("trunks.stats.total")}</p>
                  <p className="text-3xl font-bold">3</p>
                </div>
                <Globe className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t("trunks.stats.connected")}</p>
                  <p className="text-3xl font-bold text-status-online">2</p>
                </div>
                <Badge className="bg-green-100 text-green-800">{t("trunks.stats.active")}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <ArrowDownLeft className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">{t("trunks.stats.inbound")}</p>
                  <p className="text-2xl font-bold">201</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <ArrowUpRight className="h-5 w-5 text-nuvitell-blue" />
                <div>
                  <p className="text-sm text-muted-foreground">{t("trunks.stats.outbound")}</p>
                  <p className="text-2xl font-bold">301</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trunks Table */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium">{t("trunks.list.title")}</CardTitle>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus className="h-4 w-4 mr-2" />
              {t("trunks.list.add")}
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.name")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.provider")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.type")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.channels")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.status")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium text-center">{t("trunks.list.headers.inbound")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium text-center">{t("trunks.list.headers.outbound")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trunks.map((trunk) => (
                  <TableRow key={trunk.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{trunk.name}</TableCell>
                    <TableCell>{trunk.provider}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{trunk.type}</Badge>
                    </TableCell>
                    <TableCell>{trunk.channels}</TableCell>
                    <TableCell>
                      <Badge
                        className={trunk.status === "Connected"
                          ? "bg-green-100 text-green-800 hover:bg-green-200"
                          : "bg-red-100 text-red-800 hover:bg-red-200"
                        }
                      >
                        {trunk.status === "Connected" ? t("trunks.stats.connected") : trunk.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">{trunk.inbound}</TableCell>
                    <TableCell className="text-center">{trunk.outbound}</TableCell>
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

export default Trunks;
