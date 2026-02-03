import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, RefreshCw } from "lucide-react";

const integrations = [
  {
    name: "Slack",
    status: "connected",
    lastSync: "2 min ago",
    syncs: { messages: 1247 },
  },
  {
    name: "Jira",
    status: "connected",
    lastSync: "5 min ago",
    syncs: { issues: 342, updates: 89 },
  },
  {
    name: "GitHub",
    status: "error",
    lastSync: "1 hour ago",
    syncs: { commits: 0, prs: 0 },
    error: "Rate limit exceeded",
  },
];

export function IntegrationStatus() {
  return (
    <Card className="p-6 border border-border bg-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Integration Health</h3>

      <div className="space-y-4">
        {integrations.map((integration) => (
          <div
            key={integration.name}
            className="p-4 rounded-lg border border-border bg-card-glow hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center text-lg font-bold text-background">
                  {integration.name[0]}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">{integration.name}</h4>
                  <p className="text-xs text-muted-foreground">Last sync: {integration.lastSync}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {integration.status === "connected" ? (
                  <Badge className="bg-success text-success-foreground">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <XCircle className="w-3 h-3 mr-1" />
                    Error
                  </Badge>
                )}
              </div>
            </div>

            {integration.error ? (
              <div className="mb-3 p-2 rounded bg-destructive/10 border border-destructive/20">
                <p className="text-xs text-destructive">{integration.error}</p>
              </div>
            ) : (
              <div className="flex gap-4 mb-3">
                {Object.entries(integration.syncs).map(([key, value]) => (
                  <div key={key} className="text-xs">
                    <span className="text-muted-foreground capitalize">{key}: </span>
                    <span className="text-foreground font-medium">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <Button variant="outline" size="sm" className="w-full hover:bg-primary hover:text-primary-foreground">
              <RefreshCw className="w-3 h-3 mr-2" />
              Retry Sync
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
