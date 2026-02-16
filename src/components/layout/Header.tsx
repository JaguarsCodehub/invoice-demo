"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, HelpCircle } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  const getPageTitle = (path: string) => {
    if (path === "/") return "Dashboard";
    const segments = path.split("/").filter(Boolean);
    if (segments.length === 0) return "Dashboard";
    
    // Capitalize first letter of the first segment
    return segments[0].charAt(0).toUpperCase() + segments[0].slice(1);
  };

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
      <div className="flex flex-col ml-10 md:ml-0">
        <h1 className="text-lg font-semibold text-foreground">
          {getPageTitle(pathname)}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="h-9 w-64 rounded-full border border-border bg-muted/40 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>

        {/* Action Icons */}
        <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 size-2 bg-destructive rounded-full ring-2 ring-card" />
        </button>
      </div>
    </header>
  );
}
