import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, Info, ShieldCheck, CreditCard, Clock } from "lucide-react";

export default function Guide() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Developer Guide</h1>
        <p className="text-muted-foreground">Comprehensive intelligence on platform requirements and submission protocols.</p>
      </div>

      <Tabs defaultValue="comparison" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="apple">Apple</TabsTrigger>
          <TabsTrigger value="google">Google</TabsTrigger>
          <TabsTrigger value="huawei">Huawei</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Comparison Matrix</CardTitle>
              <CardDescription>Key requirements and costs across major app stores.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Feature</TableHead>
                    <TableHead>Apple App Store</TableHead>
                    <TableHead>Google Play Store</TableHead>
                    <TableHead>Huawei AppGallery</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-muted-foreground" /> Developer Fee
                    </TableCell>
                    <TableCell>$99 / year</TableCell>
                    <TableCell>$25 (One-time)</TableCell>
                    <TableCell>FREE</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" /> Review Time
                    </TableCell>
                    <TableCell>24 - 48 Hours</TableCell>
                    <TableCell>1 - 7 Days</TableCell>
                    <TableCell>3 - 5 Days</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-muted-foreground" /> Verification
                    </TableCell>
                    <TableCell>D-U-N-S (Org only)</TableCell>
                    <TableCell>D-U-N-S (Org only)</TableCell>
                    <TableCell>Identity Docs</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Commission</TableCell>
                    <TableCell>15% - 30%</TableCell>
                    <TableCell>15% - 30%</TableCell>
                    <TableCell>15% (Year 1 Free)</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle>Common Rejection Reasons</CardTitle>
              </CardHeader>
              <CardContent>
                <img 
                  src="/images/rejection_reasons.png" 
                  alt="Rejection Reasons" 
                  className="rounded-lg border border-border/50 mb-4 w-full"
                />
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>1. Crashes and Bugs</AccordionTrigger>
                    <AccordionContent>
                      Apps that crash on launch or during basic usage are immediately rejected. Test on real devices, not just simulators.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>2. Broken Links</AccordionTrigger>
                    <AccordionContent>
                      All links in the app (Privacy Policy, Support, etc.) must be functional. Placeholder content is not allowed.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>3. Incomplete Information</AccordionTrigger>
                    <AccordionContent>
                      Missing screenshots, descriptions, or demo account credentials for the review team will cause delays.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle>Submission Process Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <img 
                  src="/images/submission_process.png" 
                  alt="Submission Process" 
                  className="rounded-lg border border-border/50 mb-4 w-full"
                />
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Pro Tip</AlertTitle>
                  <AlertDescription>
                    Submit your app for review at least 1 week before your planned marketing launch date to account for potential rejections.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="apple" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-foreground" /> Apple App Store Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>The Apple App Store is known for its strict review process and high-quality standards. Focus on design, privacy, and functionality.</p>
              <div className="grid gap-4">
                <div className="p-4 rounded-lg border border-border bg-card/50">
                  <h3 className="font-bold mb-2">Key Requirements</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Apple Developer Program membership ($99/year)</li>
                    <li>Mac computer required for building/uploading (Xcode)</li>
                    <li>Strict adherence to Human Interface Guidelines</li>
                    <li>App Tracking Transparency (ATT) implementation</li>
                  </ul>
                </div>
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Critical Warning</AlertTitle>
                  <AlertDescription>
                    Do not mention other platforms (Android, Google Play) in your app description or screenshots. This is a common cause for rejection.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="google" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" /> Google Play Store Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Google Play offers more flexibility but has recently tightened requirements for new developer accounts to ensure quality.</p>
              <div className="grid gap-4">
                <div className="p-4 rounded-lg border border-border bg-card/50">
                  <h3 className="font-bold mb-2">Key Requirements</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Google Play Console account ($25 one-time fee)</li>
                    <li>20 Testers for 14 Days requirement for personal accounts</li>
                    <li>D-U-N-S number for organization verification</li>
                    <li>Android App Bundle (.aab) format required</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="huawei" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" /> Huawei AppGallery Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>A growing marketplace offering access to millions of devices, especially in Asian and European markets.</p>
              <div className="grid gap-4">
                <div className="p-4 rounded-lg border border-border bg-card/50">
                  <h3 className="font-bold mb-2">Key Requirements</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Huawei Developer ID (Free)</li>
                    <li>Identity verification (Passport/ID + Bank Card)</li>
                    <li>Integration of HMS Core (Huawei Mobile Services)</li>
                    <li>Copyright certificate often required for games</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
