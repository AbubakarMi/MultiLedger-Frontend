
import ProtectedLayout from "@/components/layout/protected-layout";

export default function BranchDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
