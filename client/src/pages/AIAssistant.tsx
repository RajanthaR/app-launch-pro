import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Sparkles } from "lucide-react";

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Greetings, Commander. I am your Launch Assistant. Ask me anything about app store guidelines, ASO strategies, or submission requirements." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let response = "I can help with that. Based on current 2025 guidelines, you should focus on ensuring your app meets the specific privacy requirements for that platform.";
      
      if (input.toLowerCase().includes("apple")) {
        response = "For Apple App Store submission, ensure you have your D-U-N-S number ready if you're an organization. Review times are currently averaging 24-48 hours.";
      } else if (input.toLowerCase().includes("google")) {
        response = "Google Play now requires 20 testers for 14 days for personal accounts before you can publish to production. Make sure to plan for this delay.";
      } else if (input.toLowerCase().includes("aso")) {
        response = "For ASO, focus on your app title and subtitle. These have the highest weight for search ranking. Localizing these fields can boost downloads by up to 300%.";
      }

      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" /> AI Launch Assistant
        </h1>
        <p className="text-muted-foreground">Your intelligent co-pilot for navigating the app ecosystem.</p>
      </div>

      <Card className="flex-1 flex flex-col border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="border-b border-border/40 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_10px_var(--primary)]">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Mission Control AI</CardTitle>
              <CardDescription className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Online & Ready
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 p-0 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--primary)_0%,_transparent_70%)] opacity-5 pointer-events-none" />
          
          <ScrollArea className="h-full p-4">
            <div className="space-y-4 max-w-3xl mx-auto">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  
                  <div className={`rounded-lg p-3 max-w-[80%] ${
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted border border-border/50"
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>

                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30 shrink-0">
                      <User className="w-4 h-4 text-secondary" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted border border-border/50 rounded-lg p-4 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="p-4 border-t border-border/40 bg-muted/20">
          <div className="flex w-full max-w-3xl mx-auto gap-2">
            <Input 
              placeholder="Ask about submission guidelines, ASO, or launch strategies..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="bg-background/50 border-primary/20 focus-visible:ring-primary/50"
            />
            <Button onClick={handleSend} disabled={!input.trim() || isTyping} className="shadow-[0_0_10px_rgba(0,240,255,0.2)]">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
