import { SprintHealthPanel } from "@/components/SprintHealthPanel";
import { RetroInsights } from "@/components/RetroInsights";

const SprintHealth = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Sprint Health & Retrospectives
        </h1>
        <p className="text-muted-foreground">
          Monitor sprint health and gain AI-powered retrospective insights
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SprintHealthPanel />
        <RetroInsights />
      </div>
    </div>
  );
};

export default SprintHealth;
