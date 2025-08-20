import ProtectedLayout from "@/components/layout/protected-layout";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
