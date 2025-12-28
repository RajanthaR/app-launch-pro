import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";

export default function Roadmap() {
  const phases = [
    {
      id: 1,
      title: "Pre-Launch Preparation",
      duration: "4-8 Weeks",
      status: "completed",
      steps: [
        "Create Developer Accounts (Apple, Google, Huawei)",
        "Obtain D-U-N-S Number (for Organizations)",
        "Set up Merchant Accounts for monetization",
        "Prepare Legal Documents (Privacy Policy, Terms)",
        "Internal Alpha Testing"
      ]
    },
    {
      id: 2,
      title: "Submission & Review",
      duration: "1-2 Weeks",
      status: "current",
      steps: [
        "Prepare Store Assets (Screenshots, Icons, Videos)",
        "Write App Descriptions & Keywords",
        "Upload App Binary/Bundle",
        "Complete Content Rating Questionnaires",
        "Submit for Review"
      ]
    },
    {
      id: 3,
      title: "Launch Day",
      duration: "1 Day - 1 Week",
      status: "upcoming",
      steps: [
        "Monitor Release Status",
        "Verify In-App Purchases live",
        "Activate Marketing Campaigns",
        "Respond to Initial Reviews",
        "Check Analytics Integration"
      ]
    },
    {
      id: 4,
      title: "Growth & Optimization",
      duration: "Ongoing",
      status: "upcoming",
      steps: [
        "Analyze User Retention & Crash Reports",
        "A/B Test Store Listing Assets",
        "Implement Feature Updates",
        "Expand Localization",
        "Aim for First 100 Downloads Milestone"
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Launch Roadmap</h1>
          <p className="text-muted-foreground">Your strategic timeline from prototype to market dominance.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border/50">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono">EST. LAUNCH: <span className="text-foreground font-bold">T-MINUS 14 DAYS</span></span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Timeline Column */}
        <div className="lg:col-span-2 space-y-8 relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-border/50 hidden md:block" />

          {phases.map((phase, index) => (
            <div key={phase.id} className="relative md:pl-24 group">
              {/* Timeline Node */}
              <div className={`absolute left-6 top-6 w-4 h-4 rounded-full border-2 z-10 hidden md:block transition-all duration-300 ${
                phase.status === 'completed' ? 'bg-primary border-primary shadow-[0_0_10px_var(--primary)]' :
                phase.status === 'current' ? 'bg-background border-primary animate-pulse' :
                'bg-background border-muted-foreground'
              }`} />

              <Card className={`border-l-4 transition-all duration-300 ${
                phase.status === 'current' ? 'border-l-primary shadow-[0_0_20px_rgba(0,240,255,0.1)]' : 
                phase.status === 'completed' ? 'border-l-primary/50 opacity-80' : 
                'border-l-muted'
              }`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs font-mono text-primary mb-1 uppercase tracking-wider">Phase 0{phase.id}</div>
                      <CardTitle className="text-xl">{phase.title}</CardTitle>
                    </div>
                    <Badge variant={phase.status === 'current' ? 'default' : 'secondary'} className="font-mono">
                      {phase.duration}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        {phase.status === 'completed' ? (
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                        )}
                        <span className={phase.status === 'completed' ? 'text-muted-foreground line-through' : 'text-foreground'}>
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Visual Roadmap</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg overflow-hidden border border-border/50 mb-4 group cursor-pointer">
                <div className="aspect-[4/3] relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src="/images/developer_journey_roadmap.png" 
                    alt="Developer Journey Roadmap" 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Visual guide to the 4 main phases of app development and launch.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Estimated Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Development</span>
                  <span className="font-mono text-muted-foreground">3-6 Months</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-3/4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Pre-Launch</span>
                  <span className="font-mono text-muted-foreground">1-2 Months</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Review</span>
                  <span className="font-mono text-muted-foreground">1-7 Days</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-1/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
