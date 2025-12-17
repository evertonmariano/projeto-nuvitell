import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Building2, Shield, Bell, Palette } from "lucide-react";

import { useTranslation } from "react-i18next";

const Settings = () => {
  const { t } = useTranslation();

  return (
    <DashboardLayout title={t("settings.title")}>
      <div className="space-y-6 max-w-4xl">
        {/* Company Settings */}
        <Card className="animate-fade-in">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-lg">{t("settings.company.title")}</CardTitle>
                <CardDescription>{t("settings.company.description")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">{t("settings.company.name")}</Label>
                <Input id="company" defaultValue="Empresa XYZ Ltda" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="domain">{t("settings.company.domain")}</Label>
                <Input id="domain" defaultValue="xyz.nuvitell.com.br" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("settings.company.email")}</Label>
                <Input id="email" type="email" defaultValue="contato@xyz.com.br" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t("settings.company.phone")}</Label>
                <Input id="phone" defaultValue="+55 11 9999-9999" />
              </div>
            </div>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {t("settings.company.save")}
            </Button>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg">{t("settings.security.title")}</CardTitle>
                <CardDescription>{t("settings.security.description")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.security.2fa")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.security.2faDesc")}</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.security.timeout")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.security.timeoutDesc")}</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.security.whitelist")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.security.whitelistDesc")}</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                <Bell className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <CardTitle className="text-lg">{t("settings.notifications.title")}</CardTitle>
                <CardDescription>{t("settings.notifications.description")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.notifications.email")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.notifications.emailDesc")}</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.notifications.system")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.notifications.systemDesc")}</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t("settings.notifications.reports")}</p>
                <p className="text-sm text-muted-foreground">{t("settings.notifications.reportsDesc")}</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
