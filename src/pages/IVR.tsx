import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, GitBranch, Clock, PhoneIncoming, PhoneOutgoing } from "lucide-react";



import { useTranslation } from "react-i18next";

const IVR = () => {
  const { t } = useTranslation();

  const ivrFlows = [
    {
      id: 1,
      name: t("ivr.menus.main"),
      description: t("ivr.menus.mainDesc"),
      status: "Active",
      options: 5,
      calls: 234
    },
    {
      id: 2,
      name: t("ivr.menus.support"),
      description: t("ivr.menus.supportDesc"),
      status: "Active",
      options: 3,
      calls: 156
    },
    {
      id: 3,
      name: t("ivr.menus.sales"),
      description: t("ivr.menus.salesDesc"),
      status: "Active",
      options: 4,
      calls: 89
    },
    {
      id: 4,
      name: t("ivr.menus.afterHours"),
      description: t("ivr.menus.afterHoursDesc"),
      status: "Inactive",
      options: 2,
      calls: 45
    },
  ];

  return (
    <DashboardLayout title={t("ivr.title")}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground">{t("ivr.subtitle")}</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4 mr-2" />
            {t("ivr.create")}
          </Button>
        </div>

        {/* IVR Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ivrFlows.map((ivr, index) => (
            <Card
              key={ivr.id}
              className="animate-fade-in hover:shadow-lg transition-shadow cursor-pointer group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                      <GitBranch className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-medium">{ivr.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{ivr.description}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ivr.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                    }`}>
                    {ivr.status === "Active" ? t("ivr.active") : t("ivr.inactive")}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                  <div className="flex items-center gap-2">
                    <PhoneIncoming className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{ivr.options} {t("ivr.options")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PhoneOutgoing className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{ivr.calls} {t("ivr.calls")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Schedule Card */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              {t("ivr.schedule.title")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => (
                <div key={dayIndex} className="text-center p-3 rounded-lg bg-muted/50">
                  <p className="text-sm font-medium text-foreground">{t(`ivr.days.${dayIndex}`)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {dayIndex < 5 ? "08:00 - 18:00" : t("ivr.schedule.closed")}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default IVR;
