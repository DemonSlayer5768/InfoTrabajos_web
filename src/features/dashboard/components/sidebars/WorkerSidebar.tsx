import DashboardSidebar from "@/features/dashboard/components/layout/DashboardSidebar";

export default function WorkerSidebar(props: {
  open: boolean;
  close: () => void;
}) {
  return <DashboardSidebar {...props} role="worker" />;
}
