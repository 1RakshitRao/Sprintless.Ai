import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, AlertTriangle } from "lucide-react";

const modelMetrics = [
  {
    metric: "Summary Accuracy",
    value: 94,
    status: "excellent",
    feedback: 287,
  },
  {
    metric: "Estimation Accuracy",
    value: 87,
    status: "good",
    feedback: 156,
  },
  {
    metric: "Duplicate Detection",
    value: 96,
    status: "excellent",
    feedback: 203,
  },
];

export function AIModelPerformance() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-success";
      case "good":
        return "text-primary";
      case "needs-improvement":
        return "text-warning";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className="p-6 border border-primary/20 bg-card shadow-glow-primary">
      <div className="flex items-center gap-2 mb-6">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">AI Model Performance</h3>
        <Badge variant="outline" className="ml-auto border-primary/30 text-primary">Live Monitoring</Badge>
      </div>

      <div className="space-y-6">
        {modelMetrics.map((metric) => (
          <div key={metric.metric}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground font-medium">{metric.metric}</span>
              <div className="flex items-center gap-2">
                <span className={`text-lg font-bold ${getStatusColor(metric.status)}`}>
                  {metric.value}%
                </span>
                <TrendingUp className={`w-4 h-4 ${getStatusColor(metric.status)}`} />
              </div>
            </div>
            <Progress value={metric.value} className="h-2 mb-1" />
            <p className="text-xs text-muted-foreground">
              Based on {metric.feedback} user feedback samples
            </p>
          </div>
        ))}

        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
            <AlertTriangle className="w-4 h-4 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">Model Health</p>
              <p className="text-xs text-muted-foreground">
                All models performing within acceptable ranges. No drift detected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
