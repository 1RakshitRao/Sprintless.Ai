import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const teamData = [
  { name: "Alice Chen", workload: 85, capacity: 90, status: "optimal" },
  { name: "Bob Martinez", workload: 95, capacity: 80, status: "overloaded" },
  { name: "Carol Singh", workload: 60, capacity: 90, status: "available" },
  { name: "David Kim", workload: 88, capacity: 90, status: "optimal" },
  { name: "Emma Wilson", workload: 72, capacity: 85, status: "optimal" },
];

export function TeamHeatmap() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "overloaded":
        return "bg-destructive/80";
      case "optimal":
        return "bg-success/80";
      case "available":
        return "bg-primary/60";
      default:
        return "bg-muted";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "overloaded":
        return <Badge variant="destructive" className="text-xs">⚠ Overloaded</Badge>;
      case "optimal":
        return <Badge className="text-xs bg-success text-success-foreground">✓ Optimal</Badge>;
      case "available":
        return <Badge variant="outline" className="text-xs border-primary/30 text-primary">◯ Available</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="p-6 border border-border bg-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Team Workload Distribution</h3>

      <div className="space-y-4">
        {teamData.map((member) => (
          <div key={member.name}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">{member.name}</span>
                {getStatusBadge(member.status)}
              </div>
              <span className="text-sm text-muted-foreground">
                {member.workload}% / {member.capacity}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${getStatusColor(member.status)} transition-all duration-300`}
                style={{ width: `${Math.min((member.workload / member.capacity) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
        <p className="text-sm text-warning font-medium mb-1">Capacity Alert</p>
        <p className="text-sm text-muted-foreground">Bob Martinez is operating above capacity. Consider redistributing workload.</p>
      </div>
    </Card>
  );
}
