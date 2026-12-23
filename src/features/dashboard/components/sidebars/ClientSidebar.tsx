import DashboardSidebar from "@/features/dashboard/components/layout/DashboardSidebar";

export default function ClientSidebar(props: {
  open: boolean;
  close: () => void;
}) {
  return <DashboardSidebar {...props} role="client" />;
}
