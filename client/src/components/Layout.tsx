import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Rocket, LayoutDashboard, BookOpen, CheckSquare, BarChart3, Menu, Calculator, Bot, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Mission Control" },
  { href: "/roadmap", icon: Rocket, label: "Launch Roadmap" },
  { href: "/guide", icon: BookOpen, label: "Developer Guide" },
  { href: "/checklist", icon: CheckSquare, label: "Pre-Flight Check" },
  { href: "/aso", icon: BarChart3, label: "ASO Strategy" },
  { href: "/timeline", icon: Calculator, label: "Timeline Estimator" },
  { href: "/assistant", icon: Bot, label: "AI Assistant" },
];

function NavContent({ location, setIsMobileOpen }: { location: string, setIsMobileOpen: (open: boolean) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-border/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <Rocket className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-mono font-bold text-lg tracking-tight text-foreground">AppLaunch<span className="text-primary">Pro</span></h1>
            <p className="text-xs text-muted-foreground font-mono">v1.0.0 // BETA</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="px-2 py-2">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">Systems</p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group cursor-pointer",
                      isActive 
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(0,240,255,0.1)]" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                    <span className={cn("font-medium", isActive ? "font-mono" : "font-sans")}>{item.label}</span>
                    {isActive && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_var(--primary)] animate-pulse" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-border/40">
        <div className="bg-card/50 border border-border/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-muted-foreground">LAUNCH STATUS</span>
            <span className="text-xs font-mono text-primary">ON TRACK</span>
          </div>
          <div className="w-full bg-muted/50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[35%] shadow-[0_0_10px_var(--primary)]" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">35% Complete</p>
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex font-sans text-foreground selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 border-r border-border/40 bg-sidebar/50 backdrop-blur-xl fixed h-full z-30">
        <NavContent location={location} setIsMobileOpen={setIsMobileOpen} />
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b border-border/40 bg-background/80 backdrop-blur-md z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Rocket className="w-6 h-6 text-primary" />
          <span className="font-mono font-bold text-lg">AppLaunch<span className="text-primary">Pro</span></span>
        </div>
        <Link href="/profile">
          <Button variant="ghost" size="icon" className="mr-2">
            <User className="w-5 h-5" />
          </Button>
        </Link>
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 border-r border-border/40 bg-sidebar">
            <NavContent location={location} setIsMobileOpen={setIsMobileOpen} />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-16 lg:pt-0 min-h-screen relative overflow-hidden">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" 
             style={{ 
               backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`, 
               backgroundSize: '40px 40px' 
             }} 
        />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--primary)_0%,_transparent_20%)] opacity-10" />
        
        <div className="relative z-10 container py-8 lg:py-10 animate-in fade-in duration-500 slide-in-from-bottom-4">
          {children}
        </div>
      </main>
    </div>
  );
}
