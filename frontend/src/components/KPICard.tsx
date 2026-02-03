import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  variant?: "primary" | "secondary" | "success" | "warning";
}

export function KPICard({ title, value, change, trend, icon: Icon, variant = "primary" }: KPICardProps) {
  const variantStyles = {
    primary: "border-primary/20 shadow-glow-primary",
    secondary: "border-secondary/20 shadow-glow-secondary",
    success: "border-success/20",
    warning: "border-warning/20",
  };

  const iconBgStyles = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  };

  const trendColors = {
    up: "text-success",
    down: "text-destructive",
    neutral: "text-muted-foreground",
  };

  return (
    <Card className={`p-6 border ${variantStyles[variant]} bg-card hover:bg-card-glow transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
          {change && trend && (
            <p className={`text-sm font-medium ${trendColors[trend]}`}>
              {trend === "up" && "↑"} {trend === "down" && "↓"} {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${iconBgStyles[variant]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
