import { Search, Bell, Settings, LayoutDashboard, TrendingUp, MessageSquare, ListChecks, Users, Plug, Brain, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NavLink } from "@/components/NavLink";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const menuItems = [
  { title: "Overview", url: "/", icon: LayoutDashboard },
  { title: "Time Savings", url: "/time-savings", icon: TrendingUp },
  { title: "AI Summaries", url: "/summaries", icon: MessageSquare },
  { title: "Sprint Health", url: "/sprint-health", icon: ListChecks },
  { title: "Team Performance", url: "/team", icon: Users },
  { title: "Integrations", url: "/integrations", icon: Plug },
  { title: "AI Performance", url: "/ai-metrics", icon: Brain },
  { title: "ROI Dashboard", url: "/roi", icon: DollarSign },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="relative flex h-16 items-center px-6 justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground">SprintLess AI</h2>
            </div>
          </div>
        </div>
        
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search dashboard..."
              className="pl-10 bg-muted border-border focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <TooltipProvider>
            <nav className="flex items-center gap-1">
              {menuItems.map((item) => (
                <Tooltip key={item.title}>
                  <TooltipTrigger asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center justify-center w-9 h-9 rounded-lg text-sm transition-all duration-200 hover:bg-muted text-muted-foreground"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="w-4 h-4" />
                    </NavLink>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.title}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </nav>
          </TooltipProvider>

          <div className="h-6 w-px bg-border mx-2" />

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative hover:bg-muted">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
            </Button>
            
            <Button variant="ghost" size="icon" className="hover:bg-muted">
              <Settings className="w-5 h-5" />
            </Button>

            <Avatar className="w-8 h-8 border border-primary/20">
              <AvatarImage src="" alt="User" />
              <AvatarFallback className="bg-gradient-primary text-background text-xs">AI</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
