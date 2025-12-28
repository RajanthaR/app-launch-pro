import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Checklist() {
  const [tasks, setTasks] = useState([
    { id: "legal-1", category: "legal", label: "Create Privacy Policy URL", checked: false },
    { id: "legal-2", category: "legal", label: "Draft Terms of Service", checked: false },
    { id: "legal-3", category: "legal", label: "Obtain D-U-N-S Number", checked: false },
    
    { id: "assets-1", category: "assets", label: "Design App Icon (1024x1024)", checked: false },
    { id: "assets-2", category: "assets", label: "Create Screenshots (6.5\" Display)", checked: false },
    { id: "assets-3", category: "assets", label: "Create Screenshots (5.5\" Display)", checked: false },
    { id: "assets-4", category: "assets", label: "Create Screenshots (12.9\" iPad)", checked: false },
    { id: "assets-5", category: "assets", label: "Write Promotional Text (170 chars)", checked: false },
    { id: "assets-6", category: "assets", label: "Write Full Description", checked: false },
    
    { id: "tech-1", category: "technical", label: "Set Bundle ID", checked: false },
    { id: "tech-2", category: "technical", label: "Configure App Capabilities", checked: false },
    { id: "tech-3", category: "technical", label: "Test on Real Devices", checked: false },
    { id: "tech-4", category: "technical", label: "Check for Memory Leaks", checked: false },
    
    { id: "store-1", category: "store", label: "Set Pricing Tier", checked: false },
    { id: "store-2", category: "store", label: "Select Categories", checked: false },
    { id: "store-3", category: "store", label: "Complete Content Rating", checked: false },
    { id: "store-4", category: "store", label: "Set Up Banking Info", checked: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, checked: !t.checked } : t));
  };

  const calculateProgress = (category?: string) => {
    const filtered = category ? tasks.filter(t => t.category === category) : tasks;
    if (filtered.length === 0) return 0;
    const completed = filtered.filter(t => t.checked).length;
    return Math.round((completed / filtered.length) * 100);
  };

  const totalProgress = calculateProgress();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Pre-Flight Checklist</h1>
          <p className="text-muted-foreground">Ensure all systems are go before initiating launch sequence.</p>
        </div>
        <Card className="w-full md:w-64 bg-card/50 border-primary/20">
          <CardContent className="p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-mono">READINESS</span>
              <span className="font-mono font-bold text-primary">{totalProgress}%</span>
            </div>
            <Progress value={totalProgress} className="h-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Systems</TabsTrigger>
          <TabsTrigger value="legal">Legal & Admin</TabsTrigger>
          <TabsTrigger value="assets">Visual Assets</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="store">Store Listing</TabsTrigger>
        </TabsList>

        {["all", "legal", "assets", "technical", "store"].map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-4">
            <div className="grid gap-4">
              {tasks
                .filter(t => tab === "all" || t.category === tab)
                .map((task) => (
                <div 
                  key={task.id} 
                  className={`flex items-center space-x-4 p-4 rounded-lg border transition-all duration-200 ${
                    task.checked 
                      ? "bg-primary/5 border-primary/30" 
                      : "bg-card border-border hover:border-primary/30"
                  }`}
                >
                  <Checkbox 
                    id={task.id} 
                    checked={task.checked}
                    onCheckedChange={() => toggleTask(task.id)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1 space-y-1">
                    <label
                      htmlFor={task.id}
                      className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer ${
                        task.checked ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >
                      {task.label}
                    </label>
                    {tab === "all" && (
                      <Badge variant="outline" className="text-[10px] h-5 ml-2 uppercase">
                        {task.category}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
