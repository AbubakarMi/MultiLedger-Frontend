import ProtectedLayout from "@/components/layout/protected-layout";

export default function BranchesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
