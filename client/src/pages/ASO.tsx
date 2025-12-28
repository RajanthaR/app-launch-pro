import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, BarChart2, Globe, Star, Smartphone, TrendingUp } from "lucide-react";

export default function ASO() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">ASO Strategy Center</h1>
        <p className="text-muted-foreground">Optimize visibility and conversion rates to secure your first 100 downloads.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-card/50 border-primary/20 lg:col-span-2">
          <CardHeader>
            <CardTitle>The ASO Flywheel</CardTitle>
            <CardDescription>Visualizing the core components of App Store Optimization.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center bg-black/20 rounded-lg p-8">
            <img 
              src="/images/aso_strategies.png" 
              alt="ASO Strategies Infographic" 
              className="max-w-full h-auto rounded-lg shadow-2xl"
            />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" /> Keyword Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Keywords are the foundation of discoverability. Place them strategically in your metadata.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm border-b border-border/50 pb-2">
                  <span className="font-medium">App Title</span>
                  <Badge>Weight: High</Badge>
                </div>
                <div className="flex justify-between text-sm border-b border-border/50 pb-2">
                  <span className="font-medium">Subtitle / Short Desc</span>
                  <Badge>Weight: Medium</Badge>
                </div>
                <div className="flex justify-between text-sm border-b border-border/50 pb-2">
                  <span className="font-medium">Keyword Field (iOS)</span>
                  <Badge>Weight: High</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Description (Android)</span>
                  <Badge>Weight: Medium</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-secondary" /> Localization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Don't limit yourself to English. Localizing your store listing can increase downloads by up to 300%.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-muted/50 rounded text-center text-sm">Spanish (LATAM)</div>
                <div className="p-2 bg-muted/50 rounded text-center text-sm">Portuguese (Brazil)</div>
                <div className="p-2 bg-muted/50 rounded text-center text-sm">Chinese (Simplified)</div>
                <div className="p-2 bg-muted/50 rounded text-center text-sm">French</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-accent-foreground" /> Visual Conversion
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Users decide to download in less than 3 seconds based on your visuals.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Use the first 3 screenshots to tell your core value story.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Include captions on screenshots to explain features.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <span>A/B test your app icon (it has the highest impact on CTR).</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" /> First 100 Downloads
              </CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src="/images/first_100_downloads.png" 
                alt="First 100 Downloads Strategy" 
                className="rounded-lg border border-border/50 mb-4 w-full"
              />
              <p className="text-sm text-muted-foreground">
                Leverage your personal network, relevant subreddits, and Product Hunt to get your initial traction.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
