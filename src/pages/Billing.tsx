import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard, TrendingUp, Phone, FileText, Download } from "lucide-react";
import { useTranslation } from "react-i18next";

const invoices = [
  { id: "INV-001", date: "Jan 2024", amount: "R$ 1.250,00", status: "Paid" },
  { id: "INV-002", date: "Dec 2023", amount: "R$ 1.180,00", status: "Paid" },
  { id: "INV-003", date: "Nov 2023", amount: "R$ 1.320,00", status: "Paid" },
];

const Billing = () => {
  const { t } = useTranslation();

  return (
    <DashboardLayout title={t("billing.title")}>
      <div className="space-y-6">
        {/* Current Plan */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 animate-fade-in">
            <CardHeader>
              <CardTitle className="text-lg font-medium flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-accent" />
                {t("billing.currentPlan")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold">{t("billing.planName")}</h3>
                  <p className="text-muted-foreground">{t("billing.planFeatures")}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-accent">R$ 1.250</p>
                  <p className="text-sm text-muted-foreground">{t("billing.month")}</p>
                </div>
              </div>
              <Button variant="outline">{t("billing.upgrade")}</Button>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
            <CardHeader>
              <CardTitle className="text-lg font-medium">{t("billing.cycle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("billing.currentPeriod")}</span>
                  <span className="font-medium">Jan 1 - Jan 31</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("billing.nextInvoice")}</span>
                  <span className="font-medium">Feb 1, 2024</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("billing.daysRemaining")}</span>
                  <span className="font-medium">16 {t("billing.days")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Usage Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-5 w-5 text-accent" />
                <span className="font-medium">{t("billing.stats.extensionsUsed")}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>38 {t("billing.stats.of")} 50</span>
                  <span className="text-muted-foreground">76%</span>
                </div>
                <Progress value={76} className="h-2" />
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium">{t("billing.stats.minutesUsed")}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>8,450 min</span>
                  <span className="text-muted-foreground">{t("billing.stats.unlimited")}</span>
                </div>
                <Progress value={100} className="h-2 bg-green-100" />
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-5 w-5 text-nuvitell-blue" />
                <span className="font-medium">{t("billing.stats.storageUsed")}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>45.6 GB {t("billing.stats.of")} 100 GB</span>
                  <span className="text-muted-foreground">46%</span>
                </div>
                <Progress value={46} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoice History */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium">{t("billing.history.title")}</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {t("billing.history.export")}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex items-center gap-4">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{invoice.id}</p>
                      <p className="text-sm text-muted-foreground">{invoice.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-medium">{invoice.amount}</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {invoice.status === "Paid" ? t("billing.history.paid") : invoice.status}
                    </span>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
