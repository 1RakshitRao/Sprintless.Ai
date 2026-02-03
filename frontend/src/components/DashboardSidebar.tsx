import { LayoutDashboard, TrendingUp, MessageSquare, ListChecks, Users, Plug, Brain, DollarSign } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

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

export function DashboardSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="px-3 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Brain className="w-5 h-5 text-background" />
            </div>
            {!isCollapsed && (
              <div>
                <h2 className="text-sm font-semibold text-foreground">SprintLess AI</h2>
                <p className="text-xs text-muted-foreground">Command Center</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-sidebar-accent text-sidebar-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium shadow-glow-primary"
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
