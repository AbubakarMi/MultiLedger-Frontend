import ProtectedLayout from "@/components/layout/protected-layout";

export default function FinanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
