"use client";

import { Bell, Search, User } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle"; // We'll create this

export function Topbar() {
  return (
    <header className="fixed top-0 z-30 flex h-16 w-full items-center border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex flex-1 items-center justify-between md:justify-end">
        
        {/* Mobile menu button could go here */}

        {/* Global Search */}
        <div className="hidden flex-1 items-center md:flex md:pl-64 pr-4">
          <div className="relative w-full max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <input
              type="text"
              className="block w-full rounded-md border border-input bg-background py-1.5 pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="Global Search (Campaigns, Leads, Customers...)"
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4 ml-auto">
          <button className="relative rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </span>
          </button>
          
          <ThemeToggle />

          <button className="flex items-center gap-2 rounded-full p-1 text-sm font-medium hover:bg-muted">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <User className="h-5 w-5" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
