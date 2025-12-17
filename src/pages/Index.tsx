import DashboardLayout from "@/components/DashboardLayout";
import CallVolumeChart from "@/components/CallVolumeChart";
import ExtensionsTable from "@/components/ExtensionsTable";
import TrunksTable from "@/components/TrunksTable";
import { useTranslation } from "react-i18next";

const Dashboard = () => {
  const { t } = useTranslation();

  return (
    <DashboardLayout title={t("dashboard.title")}>
      <div className="space-y-6">
        {/* Call Volume Chart */}
        <CallVolumeChart />

        {/* Extensions and Trunks Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ExtensionsTable />
          <TrunksTable />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
