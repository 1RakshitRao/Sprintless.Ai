import { ROIDashboard } from "@/components/ROIDashboard";

const ROI = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          ROI Dashboard
        </h1>
        <p className="text-muted-foreground">
          Executive metrics: cost savings, velocity, and team morale
        </p>
      </div>

      <ROIDashboard />
    </div>
  );
};

export default ROI;
