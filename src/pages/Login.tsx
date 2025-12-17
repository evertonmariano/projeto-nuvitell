import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Mail, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [view, setView] = useState<"login" | "register" | "forgot">("login");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error(t("login.error.fillFields"));
            return;
        }

        setLoading(true);
        try {
            await login(email, "email");
            toast.success(t("login.success.login"));
        } catch (error) {
            toast.error(t("login.error.login"));
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error(t("login.error.fillFields"));
            return;
        }
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast.success("Link sent to " + email);
            setView("login");
        }, 1500);
    };

    const handleSocialLogin = async (provider: "google" | "outlook") => {
        setLoading(true);
        try {
            // Simulate getting email from provider
            const mockEmail = provider === "google" ? "user@gmail.com" : "user@outlook.com";
            await login(mockEmail, provider);
            toast.success(t("login.success.login"));
        } catch (error) {
            toast.error(t("login.error.login"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8 relative">
            <div className="absolute top-4 right-4">
                <LanguageSwitcher className="text-primary hover:bg-primary/10" />
            </div>

            <Card className="w-full max-w-md space-y-8">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <img
                            src="/nuvitell-logo-dark.png"
                            alt="Nuvitell"
                            className="w-full object-contain"
                        />
                    </div>
                    <CardDescription>
                        {view === "forgot" ? t("login.recoverDescription") : t("login.subtitle")}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {view === "forgot" ? (
                        <form onSubmit={handleForgotPassword} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="recover-email">{t("login.email")}</Label>
                                <Input
                                    id="recover-email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? t("login.sending") : t("login.sendLink")}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full"
                                onClick={() => setView("login")}
                            >
                                {t("login.backToLogin")}
                            </Button>
                        </form>
                    ) : (
                        <Tabs defaultValue="login" value={view === "register" ? "register" : "login"} onValueChange={(v) => setView(v as any)} className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger
                                    value="login"
                                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                                >
                                    {t("login.tabs.login")}
                                </TabsTrigger>
                                <TabsTrigger
                                    value="register"
                                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                                >
                                    {t("login.tabs.register")}
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="login">
                                <form onSubmit={handleLogin} className="space-y-4 pt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">{t("login.email")}</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="name@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password">{t("login.password")}</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                className="text-xs text-primary hover:underline"
                                                onClick={() => setView("forgot")}
                                            >
                                                {t("login.forgotPassword")}
                                            </button>
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full" disabled={loading}>
                                        {loading ? t("login.signingIn") : t("login.signIn")}
                                    </Button>
                                </form>
                            </TabsContent>

                            <TabsContent value="register">
                                <form onSubmit={handleLogin} className="space-y-4 pt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="reg-email">{t("login.email")}</Label>
                                        <Input
                                            id="reg-email"
                                            type="email"
                                            placeholder="name@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="reg-password">{t("login.password")}</Label>
                                        <Input
                                            id="reg-password"
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirm-password">{t("login.confirmPassword")}</Label>
                                        <Input
                                            id="confirm-password"
                                            type="password"
                                            required
                                        />
                                    </div>
                                    <Button type="submit" className="w-full" disabled={loading}>
                                        {loading ? t("login.creatingAccount") : t("login.createAccount")}
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>
                    )}

                    {view !== "forgot" && (
                        <>
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-background px-2 text-muted-foreground">{t("login.orContinue")}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" onClick={() => handleSocialLogin("google")} disabled={loading}>
                                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                                        <path
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                            fill="#4285F4"
                                        />
                                        <path
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                            fill="#34A853"
                                        />
                                        <path
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                            fill="#FBBC05"
                                        />
                                        <path
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                            fill="#EA4335"
                                        />
                                    </svg>
                                    Google
                                </Button>
                                <Button variant="outline" onClick={() => handleSocialLogin("outlook")} disabled={loading}>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Outlook
                                </Button>
                            </div>
                        </>
                    )}
                </CardContent>
                <CardFooter className="flex justify-center text-sm text-muted-foreground">
                    {t("login.footer")}
                </CardFooter>
            </Card>
        </div>
    );
};

export default Login;
