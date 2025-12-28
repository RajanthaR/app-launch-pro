import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Clock, Download, ExternalLink, PlayCircle, Smartphone, Trophy, CheckSquare } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 z-0" />
        <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 lg:p-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              SYSTEMS ONLINE
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Your Mission Control for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">App Launch Success</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Navigate the complex journey from prototype to your first 100 downloads across Apple, Google, and Huawei stores with precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/roadmap">
                <Button size="lg" className="gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300">
                  Initialize Launch <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/guide">
                <Button size="lg" variant="outline" className="gap-2">
                  View Flight Manual <BookOpen className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <img 
              src="/images/hero_image.png" 
              alt="App Launch Dashboard" 
              className="relative z-10 rounded-lg border border-border/50 shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Status Dashboard */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors duration-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Launch Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between mb-2">
              <span className="text-4xl font-bold font-mono">35%</span>
              <span className="text-sm text-primary flex items-center gap-1"><Clock className="w-4 h-4" /> On Schedule</span>
            </div>
            <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[35%] shadow-[0_0_10px_var(--primary)]" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors duration-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Active Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Store Submission</h3>
                <p className="text-sm text-muted-foreground">Phase 2: Compliance Check</p>
              </div>
              <div className="p-2 rounded-md bg-secondary/20 text-secondary">
                <CheckSquare className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors duration-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Target Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between mb-2">
              <span className="text-4xl font-bold font-mono">100</span>
              <span className="text-sm text-muted-foreground">Downloads</span>
            </div>
            <div className="flex gap-2 mt-2">
              <div className="h-1.5 w-full rounded-full bg-primary/30" />
              <div className="h-1.5 w-full rounded-full bg-primary/30" />
              <div className="h-1.5 w-full rounded-full bg-muted" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Platform Guide", icon: Smartphone, href: "/guide", desc: "Apple vs Google vs Huawei" },
          { title: "ASO Strategy", icon: Trophy, href: "/aso", desc: "Rank higher, get downloads" },
          { title: "Submission Checklist", icon: CheckCircle2, href: "/checklist", desc: "Don't miss a step" },
          { title: "Assets Library", icon: Download, href: "/assets", desc: "Templates & resources" },
        ].map((item, i) => (
          <Link key={i} href={item.href}>
            <div className="group p-6 rounded-xl border border-border/50 bg-card/30 hover:bg-card/50 hover:border-primary/50 transition-all duration-300 cursor-pointer h-full">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Intel Section */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Mission Briefings</h2>
            <Button variant="ghost" size="sm" className="text-primary">View All Intel</Button>
          </div>
          
          <div className="space-y-4">
            {[
              { title: "2025 App Store Fee Changes", date: "Dec 28, 2024", tag: "CRITICAL", color: "text-destructive" },
              { title: "New ASO Keywords Strategy for Q1", date: "Dec 25, 2024", tag: "TACTICAL", color: "text-primary" },
              { title: "Huawei AppGallery Growth Opportunities", date: "Dec 20, 2024", tag: "INTEL", color: "text-secondary" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-border/40 bg-card/20 hover:bg-card/40 transition-colors">
                <div className={`text-xs font-mono font-bold px-2 py-1 rounded border ${item.color.replace('text-', 'border-').replace('text-', 'bg-')}/10 ${item.color}`}>
                  {item.tag}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium hover:text-primary cursor-pointer transition-colors">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
                <Button variant="ghost" size="icon">
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Visual Data</h2>
          <div className="rounded-xl border border-border/50 overflow-hidden bg-card/30 group cursor-pointer">
            <div className="aspect-video relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src="/images/platform_comparison.png" 
                alt="Platform Comparison" 
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold mb-1">Platform Comparison Matrix</h3>
              <p className="text-sm text-muted-foreground">Fee structures & requirements at a glance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookOpen(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}
