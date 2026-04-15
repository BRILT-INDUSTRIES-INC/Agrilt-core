import { AppShell } from "@/components/dashboard/app-shell";

export default function WalletLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
