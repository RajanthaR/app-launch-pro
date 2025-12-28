import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, Zap } from "lucide-react";

export default function TimelineEstimator() {
  const [complexity, setComplexity] = useState([50]);
  const [teamSize, setTeamSize] = useState([2]);
  const [budget, setBudget] = useState([5000]);

  const calculateTimeline = () => {
    // Base timeline in weeks
    let weeks = 4;
    
    // Complexity factor (0-100)
    weeks += (complexity[0] / 10) * 2;
    
    // Team size factor (more people = faster, but diminishing returns)
    weeks = weeks / (Math.log2(teamSize[0]) + 0.5);
    
    // Budget factor (more budget = slightly faster due to outsourcing)
    if (budget[0] > 10000) weeks *= 0.9;
    
    return Math.round(weeks);
  };

  const weeks = calculateTimeline();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Mission Timeline Estimator</h1>
        <p className="text-muted-foreground">AI-powered calculation of your estimated time to launch based on project parameters.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Parameters</CardTitle>
              <CardDescription>Adjust the sliders to match your current mission status.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">App Complexity</label>
                  <Badge variant="outline">{complexity[0]}%</Badge>
                </div>
                <Slider 
                  value={complexity} 
                  onValueChange={setComplexity} 
                  max={100} 
                  step={10} 
                  className="py-2"
                />
                <p className="text-xs text-muted-foreground">
                  {complexity[0] < 30 ? "Simple Utility / Content App" : 
                   complexity[0] < 70 ? "Social / Data-Driven App" : 
                   "Complex Game / AR / AI App"}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Team Size</label>
                  <Badge variant="outline">{teamSize[0]} Developers</Badge>
                </div>
                <Slider 
                  value={teamSize} 
                  onValueChange={setTeamSize} 
                  min={1}
                  max={10} 
                  step={1} 
                  className="py-2"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Initial Budget</label>
                  <Badge variant="outline">${budget[0]}</Badge>
                </div>
                <Slider 
                  value={budget} 
                  onValueChange={setBudget} 
                  min={500}
                  max={50000} 
                  step={500} 
                  className="py-2"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="bg-primary/5 border-primary/20 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" /> AI Projection
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center h-[300px] space-y-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                <div className="relative bg-card border border-primary/50 rounded-full w-40 h-40 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold font-mono text-primary">{weeks}</span>
                  <span className="text-sm text-muted-foreground uppercase tracking-wider mt-1">Weeks</span>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Estimated Launch:</span>
                </div>
                <div className="font-mono font-bold text-lg">
                  {new Date(Date.now() + weeks * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
