import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

interface Trunk {
  id: string;
  name: string;
  status: "Call" | "Idle" | "Offline";
}

const trunks: Trunk[] = [
  { id: "1", name: "Trunk 01", status: "Call" },
  { id: "2", name: "Trunk 02", status: "Idle" },
  { id: "3", name: "Trunk 03", status: "Idle" },
  { id: "4", name: "Trunk 04", status: "Offline" },
];

const TrunksTable = () => {
  const { t } = useTranslation();

  const getStatusBadge = (status: Trunk["status"]) => {
    switch (status) {
      case "Call":
        return (
          <Badge variant="destructive" className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-none text-xs font-medium">
            {t("trunks.stats.active")}
          </Badge>
        );
      case "Idle":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-200 text-xs font-medium">
            {t("trunks.stats.connected")}
          </Badge>
        );
      case "Offline":
        return (
          <Badge variant="outline" className="text-muted-foreground text-xs font-medium">
            {t("extensions.stats.offline")}
          </Badge>
        );
    }
  };

  return (
    <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-medium">{t("trunks.list.title")}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary">
              <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.name")}</TableHead>
              <TableHead className="text-primary-foreground font-medium">{t("trunks.list.headers.status")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trunks.map((trunk) => (
              <TableRow key={trunk.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{trunk.name}</TableCell>
                <TableCell>{getStatusBadge(trunk.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default TrunksTable;
