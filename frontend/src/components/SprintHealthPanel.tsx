import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Copy, Ghost, TrendingUp } from "lucide-react";

export function SprintHealthPanel() {
  return (
    <Card className="p-6 border border-border bg-card">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-success" />
        <h3 className="text-lg font-semibold text-foreground">Sprint Health</h3>
        <Badge className="ml-auto bg-success text-success-foreground">Healthy</Badge>
      </div>

      <div className="space-y-6">
        {/* Sprint Health Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Overall Health Score</span>
            <span className="text-lg font-semibold text-success">87%</span>
          </div>
          <Progress value={87} className="h-2 bg-muted" />
        </div>

        {/* AI Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Backlog Refinement</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">23</p>
            <p className="text-xs text-muted-foreground">stories need estimation</p>
          </div>

          <div className="p-4 rounded-lg border border-secondary/20 bg-secondary/5">
            <div className="flex items-center gap-2 mb-2">
              <Copy className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-foreground">Duplicates</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">5</p>
            <p className="text-xs text-muted-foreground">potential duplicates flagged</p>
          </div>

          <div className="p-4 rounded-lg border border-warning/20 bg-warning/5">
            <div className="flex items-center gap-2 mb-2">
              <Ghost className="w-4 h-4 text-warning" />
              <span className="text-sm font-medium text-foreground">Orphan Tasks</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">8</p>
            <p className="text-xs text-muted-foreground">tasks need refinement</p>
          </div>

          <div className="p-4 rounded-lg border border-success/20 bg-success/5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-foreground">AI Estimations</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">45</p>
            <p className="text-xs text-muted-foreground">story points estimated</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
