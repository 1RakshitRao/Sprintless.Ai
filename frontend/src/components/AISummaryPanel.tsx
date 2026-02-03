import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Clock, Zap } from "lucide-react";

const summaryData = {
  blockers: [
    { id: 1, text: "API rate limiting affecting user service", severity: "high" },
    { id: 2, text: "CI/CD pipeline failing on staging", severity: "medium" },
  ],
  progress: [
    { id: 1, text: "Authentication module completed", team: "Backend" },
    { id: 2, text: "Dashboard UI v2 merged to main", team: "Frontend" },
  ],
  atRiskTasks: [
    { id: 1, text: "Payment integration testing", dueIn: "2 days" },
  ],
  suggestions: [
    { id: 1, text: "Schedule backlog refinement for orphan tasks" },
    { id: 2, text: "Review sprint capacity for next iteration" },
  ],
};

export function AISummaryPanel() {
  return (
    <Card className="p-6 border border-primary/20 bg-card shadow-glow-primary">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Today's AI Summary</h3>
        <Badge variant="outline" className="ml-auto border-primary/30 text-primary">Live</Badge>
      </div>

      <div className="space-y-4">
        {/* Blockers */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h4 className="text-sm font-medium text-foreground">Blockers</h4>
          </div>
          <div className="space-y-2">
            {summaryData.blockers.map((blocker) => (
              <div key={blocker.id} className="flex items-start gap-2 p-2 rounded bg-muted/50">
                <Badge
                  variant={blocker.severity === "high" ? "destructive" : "secondary"}
                  className="text-xs"
                >
                  {blocker.severity}
                </Badge>
                <p className="text-sm text-muted-foreground flex-1">{blocker.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-success" />
            <h4 className="text-sm font-medium text-foreground">Progress Updates</h4>
          </div>
          <div className="space-y-2">
            {summaryData.progress.map((item) => (
              <div key={item.id} className="flex items-start gap-2 p-2 rounded bg-muted/50">
                <Badge variant="outline" className="text-xs border-success/30 text-success">
                  {item.team}
                </Badge>
                <p className="text-sm text-muted-foreground flex-1">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* At-Risk Tasks */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-warning" />
            <h4 className="text-sm font-medium text-foreground">At-Risk Tasks</h4>
          </div>
          <div className="space-y-2">
            {summaryData.atRiskTasks.map((task) => (
              <div key={task.id} className="flex items-start justify-between gap-2 p-2 rounded bg-muted/50">
                <p className="text-sm text-muted-foreground">{task.text}</p>
                <Badge variant="outline" className="text-xs border-warning/30 text-warning">
                  {task.dueIn}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-primary mb-2">AI Suggestions</h4>
          <ul className="space-y-1">
            {summaryData.suggestions.map((suggestion) => (
              <li key={suggestion.id} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-primary">→</span>
                {suggestion.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
