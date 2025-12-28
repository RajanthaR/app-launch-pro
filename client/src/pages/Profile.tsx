import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { User, Settings, Save, LogOut, CreditCard, Bell } from "lucide-react";

export default function Profile() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Commander Profile</h1>
        <p className="text-muted-foreground">Manage your credentials, saved missions, and alert preferences.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 h-fit bg-card/50 border-primary/20">
          <CardHeader className="text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary mb-4 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
              <User className="w-12 h-12 text-primary" />
            </div>
            <CardTitle>Dev Commander</CardTitle>
            <CardDescription>Level 3 Developer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Missions</span>
              <span className="font-mono font-bold">3 Active</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Joined</span>
              <span className="font-mono font-bold">Dec 2024</span>
            </div>
            <Button variant="destructive" className="w-full gap-2 mt-4">
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-3">
          <Tabs defaultValue="account" className="space-y-6">
            <TabsList>
              <TabsTrigger value="account" className="gap-2"><User className="w-4 h-4" /> Account</TabsTrigger>
              <TabsTrigger value="billing" className="gap-2"><CreditCard className="w-4 h-4" /> Billing</TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
              <TabsTrigger value="settings" className="gap-2"><Settings className="w-4 h-4" /> Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal details and developer credentials.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Display Name</Label>
                      <Input id="name" defaultValue="Dev Commander" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" defaultValue="commander@launch.pro" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="org">Organization</Label>
                      <Input id="org" defaultValue="Indie Corp" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duns">D-U-N-S Number</Label>
                      <Input id="duns" defaultValue="12-345-6789" />
                    </div>
                  </div>
                  <div className="flex justify-end mt-4">
                    <Button className="gap-2">
                      <Save className="w-4 h-4" /> Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing">
              <Card>
                <CardHeader>
                  <CardTitle>Subscription Plan</CardTitle>
                  <CardDescription>You are currently on the Pro Launch plan.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-primary">Pro Launch Plan</h3>
                      <p className="text-sm text-muted-foreground">$29/month • Billed monthly</p>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <Button variant="outline">Manage Subscription</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Alert Preferences</CardTitle>
                  <CardDescription>Configure how you want to receive mission updates.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["App Store Policy Changes", "Submission Status Updates", "ASO Keyword Alerts", "Weekly Performance Report"].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
                      <span className="text-sm font-medium">{item}</span>
                      <div className="h-5 w-9 rounded-full bg-primary p-0.5 cursor-pointer">
                        <div className="h-4 w-4 rounded-full bg-background shadow-sm translate-x-4 transition-transform" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
