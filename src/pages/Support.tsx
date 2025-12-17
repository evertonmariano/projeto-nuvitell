import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, MessageSquare, Clock, CheckCircle, AlertCircle } from "lucide-react";

const tickets = [
  {
    id: "TKT-001",
    subject: "Issue with extension registration",
    status: "Open",
    priority: "High",
    created: "2 hours ago",
    lastUpdate: "30 min ago"
  },
  {
    id: "TKT-002",
    subject: "Request for new IVR configuration",
    status: "In Progress",
    priority: "Medium",
    created: "1 day ago",
    lastUpdate: "3 hours ago"
  },
  {
    id: "TKT-003",
    subject: "Audio quality issues on outbound calls",
    status: "Resolved",
    priority: "High",
    created: "3 days ago",
    lastUpdate: "1 day ago"
  },
  {
    id: "TKT-004",
    subject: "New extension creation request",
    status: "Resolved",
    priority: "Low",
    created: "1 week ago",
    lastUpdate: "5 days ago"
  },
];

import { useTranslation } from "react-i18next";

const Support = () => {
  const { t } = useTranslation();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Open":
        return <Badge className="bg-yellow-100 text-yellow-800">{t("support.status.open")}</Badge>;
      case "In Progress":
        return <Badge className="bg-blue-100 text-blue-800">{t("support.status.inProgress")}</Badge>;
      case "Resolved":
        return <Badge className="bg-green-100 text-green-800">{t("support.status.resolved")}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge variant="destructive">{t("support.priority.high")}</Badge>;
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">{t("support.priority.medium")}</Badge>;
      case "Low":
        return <Badge variant="outline">{t("support.priority.low")}</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  return (
    <DashboardLayout title={t("support.title")}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tickets List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="animate-fade-in">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="text-2xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">{t("support.stats.open")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-nuvitell-blue" />
                  <div>
                    <p className="text-2xl font-bold">1</p>
                    <p className="text-sm text-muted-foreground">{t("support.stats.inProgress")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold">45</p>
                    <p className="text-sm text-muted-foreground">{t("support.stats.resolved")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tickets */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-medium">{t("support.tickets.title")}</CardTitle>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="h-4 w-4 mr-2" />
                {t("support.tickets.new")}
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-muted-foreground">{ticket.id}</span>
                      {getPriorityBadge(ticket.priority)}
                    </div>
                    {getStatusBadge(ticket.status)}
                  </div>
                  <h4 className="font-medium mb-2">{ticket.subject}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{t("support.tickets.created")}: {ticket.created}</span>
                    <span>{t("support.tickets.updated")}: {ticket.lastUpdate}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* New Ticket Form */}
        <Card className="animate-fade-in h-fit" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-accent" />
              {t("support.form.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("support.form.subject")}</label>
              <Input placeholder={t("support.form.subjectPlace")} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("support.form.desc")}</label>
              <Textarea
                placeholder={t("support.form.descPlace")}
                className="min-h-[120px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("support.form.priority")}</label>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">{t("support.form.low")}</Button>
                <Button variant="outline" size="sm" className="flex-1 bg-orange-50 border-orange-200">{t("support.form.medium")}</Button>
                <Button variant="outline" size="sm" className="flex-1">{t("support.form.high")}</Button>
              </div>
            </div>
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              {t("support.form.submit")}
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Support;
