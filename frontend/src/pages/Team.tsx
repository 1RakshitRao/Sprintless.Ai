import { TeamHeatmap } from "@/components/TeamHeatmap";

const Team = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Team Performance
        </h1>
        <p className="text-muted-foreground">
          Workload distribution and capacity insights across your team
        </p>
      </div>

      <TeamHeatmap />
    </div>
  );
};

export default Team;
