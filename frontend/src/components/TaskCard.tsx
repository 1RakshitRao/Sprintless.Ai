import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Calendar, User, AlertCircle, Clock, Sparkles } from "lucide-react";

type Task = {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  effort: number;
  badges: ("High Priority" | "Blocked" | "Behind Schedule")[];
  aiReasoning: string;
};

export function TaskCard({ task }: { task: Task }) {
  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case "High Priority":
        return "destructive";
      case "Blocked":
        return "destructive";
      case "Behind Schedule":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case "Blocked":
        return <AlertCircle className="w-3 h-3" />;
      case "Behind Schedule":
        return <Clock className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <Card className="p-4 border border-border bg-card hover:border-primary/30 transition-all cursor-pointer group">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-medium text-foreground leading-tight flex-1">{task.title}</h4>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="cursor-help">
                  <Sparkles className="w-4 h-4 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-xs">{task.aiReasoning}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {task.badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {task.badges.map((badge) => (
              <Badge
                key={badge}
                variant={getBadgeVariant(badge)}
                className="text-xs px-2 py-0.5 flex items-center gap-1"
              >
                {getBadgeIcon(badge)}
                {badge}
              </Badge>
            ))}
          </div>
        )}

        <div className="space-y-2 pt-2 border-t border-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <User className="w-3.5 h-3.5" />
            <span>{task.owner}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Effort: {task.effort} pts</span>
            <Badge variant="outline" className="text-xs">
              {task.priority}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
