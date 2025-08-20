
import ProtectedLayout from "@/components/layout/protected-layout";

export default function BranchDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
