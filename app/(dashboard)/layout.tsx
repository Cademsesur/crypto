import Link from "next/link";
import { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-900 antialiased">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="text-sm font-semibold tracking-tight hover:underline">
              CRYPTOVIZ
            </Link>
            <span className="text-xs text-zinc-500">Dashboard</span>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}


