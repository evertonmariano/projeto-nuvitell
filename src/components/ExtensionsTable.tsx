import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTranslation } from "react-i18next";

interface Extension {
  id: string;
  activeCalls: string;
  extension: string;
  status: string;
  calls: number;
}

const extensions: Extension[] = [
  { id: "1", activeCalls: "001", extension: "04033", status: "online", calls: 0 },
  { id: "2", activeCalls: "002", extension: "00001", status: "offline", calls: 0 },
  { id: "3", activeCalls: "003", extension: "00002", status: "offline", calls: 0 },
  { id: "4", activeCalls: "004", extension: "00003", status: "offline", calls: 0 },
];

const ExtensionsTable = () => {
  const { t } = useTranslation();

  return (
    <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-medium">{t("extensions.list.title")}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary">
              <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.extension")}</TableHead>
              <TableHead className="text-primary-foreground font-medium">{t("extensions.list.headers.status")}</TableHead>
              <TableHead className="text-primary-foreground font-medium text-right">{t("extensions.list.headers.callsToday")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {extensions.map((ext) => (
              <TableRow key={ext.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{ext.extension}</TableCell>
                <TableCell className="text-muted-foreground">
                  {ext.status === "online" ? t("extensions.stats.online") : t("extensions.stats.offline")}
                </TableCell>
                <TableCell className="text-right">{ext.calls}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default ExtensionsTable;
