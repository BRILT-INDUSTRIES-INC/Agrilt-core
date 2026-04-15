import { AppShell } from "@/components/dashboard/app-shell";

export default function KycLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
