import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smile, Meh, Frown, Lightbulb } from "lucide-react";

const sentimentData = [
  { type: "positive", count: 47, percentage: 62, icon: Smile, color: "text-success" },
  { type: "neutral", count: 18, percentage: 24, icon: Meh, color: "text-warning" },
  { type: "negative", count: 11, percentage: 14, icon: Frown, color: "text-destructive" },
];

const insights = [
  { theme: "Communication", sentiment: "positive", message: "Strong async communication improving team sync" },
  { theme: "Process", sentiment: "neutral", message: "Standup duration could be optimized" },
  { theme: "Tooling", sentiment: "negative", message: "CI/CD pipeline causing delays" },
];

const actionItems = [
  "Implement automated standup reports",
  "Review and optimize CI/CD configuration",
  "Schedule 1:1s for blocked team members",
];

export function RetroInsights() {
  return (
    <Card className="p-6 border border-secondary/20 bg-card shadow-glow-secondary">
      <h3 className="text-lg font-semibold text-foreground mb-6">Retrospective Insights</h3>

      {/* Sentiment Distribution */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {sentimentData.map((item) => (
          <div key={item.type} className="text-center p-4 rounded-lg bg-muted/50">
            <item.icon className={`w-8 h-8 mx-auto mb-2 ${item.color}`} />
            <p className="text-2xl font-bold text-foreground">{item.count}</p>
            <p className="text-xs text-muted-foreground capitalize">{item.type}</p>
            <p className="text-xs text-primary font-medium mt-1">{item.percentage}%</p>
          </div>
        ))}
      </div>

      {/* Themed Insights */}
      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-medium text-foreground">Key Themes</h4>
        {insights.map((insight, idx) => (
          <div key={idx} className="p-3 rounded-lg border border-border bg-card-glow">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">{insight.theme}</Badge>
              <Badge
                variant="outline"
                className={`text-xs ${
                  insight.sentiment === "positive"
                    ? "border-success/30 text-success"
                    : insight.sentiment === "neutral"
                    ? "border-warning/30 text-warning"
                    : "border-destructive/30 text-destructive"
                }`}
              >
                {insight.sentiment}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{insight.message}</p>
          </div>
        ))}
      </div>

      {/* Action Items */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-primary" />
          <h4 className="text-sm font-medium text-foreground">AI-Generated Action Items</h4>
        </div>
        <ul className="space-y-2">
          {actionItems.map((action, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="text-primary mt-0.5">•</span>
              {action}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
