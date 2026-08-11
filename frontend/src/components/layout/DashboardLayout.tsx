"use client";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ThemeProvider } from "@/components/theme-provider";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex flex-1 flex-col sm:ml-64">
          <Topbar />
          <main className="flex-1 overflow-y-auto p-4 pt-20 sm:p-6 sm:pt-24 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
