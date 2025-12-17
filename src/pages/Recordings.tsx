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
import { Play, Download, Search, Calendar, Clock } from "lucide-react";

const recordings = [
  {
    id: 1,
    date: "2024-01-15",
    time: "14:32:15",
    caller: "1001",
    destination: "5511999999999",
    duration: "03:45",
    size: "1.2 MB"
  },
  {
    id: 2,
    date: "2024-01-15",
    time: "14:28:00",
    caller: "5511888888888",
    destination: "1002",
    duration: "05:12",
    size: "1.8 MB"
  },
  {
    id: 3,
    date: "2024-01-15",
    time: "14:15:30",
    caller: "1003",
    destination: "1001",
    duration: "01:23",
    size: "0.5 MB"
  },
  {
    id: 4,
    date: "2024-01-15",
    time: "13:55:00",
    caller: "5511777777777",
    destination: "1004",
    duration: "08:45",
    size: "3.1 MB"
  },
  {
    id: 5,
    date: "2024-01-14",
    time: "17:20:00",
    caller: "1002",
    destination: "5511666666666",
    duration: "02:30",
    size: "0.9 MB"
  },
];

import { useTranslation } from "react-i18next";

const Recordings = () => {
  const { t, i18n } = useTranslation();

  const formatDate = (dateString: string) => {
    // Explicitly check for Portuguese language codes
    if (i18n.language === 'pt' || i18n.language === 'pt-BR') {
      // Use string splitting to avoid timezone issues with Date object parsing YYYY-MM-DD as UTC
      const [year, month, day] = dateString.split('-');
      return `${day}/${month}/${year}`;
    }
    return dateString; // Keep original YYYY-MM-DD
  };

  return (
    <DashboardLayout title={t("recordings.title")}>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Play className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("recordings.stats.total")}</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("recordings.stats.duration")}</p>
                  <p className="text-2xl font-bold">156h 32m</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Download className="h-6 w-6 text-nuvitell-blue" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("recordings.stats.storage")}</p>
                  <p className="text-2xl font-bold">45.6 GB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recordings Table */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium">{t("recordings.recent")}</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder={t("recordings.search")} className="pl-10 w-64" />
              </div>
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                {t("recordings.filter")}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.date")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.time")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.caller")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.destination")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.duration")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium">{t("recordings.headers.size")}</TableHead>
                  <TableHead className="text-primary-foreground font-medium text-right">{t("recordings.headers.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recordings.map((rec) => (
                  <TableRow key={rec.id} className="hover:bg-muted/50">
                    <TableCell>{formatDate(rec.date)}</TableCell>
                    <TableCell className="text-muted-foreground">{rec.time}</TableCell>
                    <TableCell className="font-medium">{rec.caller}</TableCell>
                    <TableCell>{rec.destination}</TableCell>
                    <TableCell>{rec.duration}</TableCell>
                    <TableCell className="text-muted-foreground">{rec.size}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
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

export default Recordings;
