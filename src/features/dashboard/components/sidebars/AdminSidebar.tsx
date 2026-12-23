import DashboardSidebar from "@/features/dashboard/components/layout/DashboardSidebar";

export default function AdminSidebar(props: {
  open: boolean;
  close: () => void;
}) {
  return <DashboardSidebar {...props} role="admin" />;
}
