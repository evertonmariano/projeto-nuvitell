import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const callData = [
  { day: "Sun", state: 15, external: 8 },
  { day: "Sun", state: 18, external: 12 },
  { day: "Mon", state: 12, external: 7 },
  { day: "Tue", state: 20, external: 14 },
  { day: "Tue", state: 16, external: 10 },
  { day: "Wed", state: 22, external: 16 },
  { day: "Thu", state: 14, external: 9 },
  { day: "Fri", state: 18, external: 11 },
  { day: "Sat", state: 16, external: 10 },
  { day: "Sun", state: 20, external: 13 },
  { day: "Mon", state: 15, external: 8 },
];

const CallVolumeChart = () => {
  const { t } = useTranslation();

  return (
    <Card className="animate-fade-in">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">{t("dashboard.callVolume")}</CardTitle>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-chart-area" />
            <span className="text-muted-foreground">{t("dashboard.chart.state")}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-muted-foreground/30" />
            <span className="text-muted-foreground">{t("dashboard.chart.external")}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={callData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorState" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(200, 80%, 55%)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="hsl(200, 80%, 55%)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorExternal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(215, 16%, 70%)" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="hsl(215, 16%, 70%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(215, 16%, 47%)', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(215, 16%, 47%)', fontSize: 12 }}
                domain={[0, 25]}
                ticks={[0, 5, 10, 15, 20, 25]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(0, 0%, 100%)',
                  border: '1px solid hsl(214, 20%, 90%)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Area
                type="monotone"
                dataKey="external"
                stroke="hsl(215, 16%, 70%)"
                strokeWidth={2}
                fill="url(#colorExternal)"
              />
              <Area
                type="monotone"
                dataKey="state"
                stroke="hsl(200, 80%, 50%)"
                strokeWidth={2}
                fill="url(#colorState)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default CallVolumeChart;
