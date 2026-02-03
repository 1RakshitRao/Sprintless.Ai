import { AIModelPerformance } from "@/components/AIModelPerformance";

const AIMetrics = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          AI Model Performance
        </h1>
        <p className="text-muted-foreground">
          Transparency into AI accuracy, model health, and performance metrics
        </p>
      </div>

      <AIModelPerformance />
    </div>
  );
};

export default AIMetrics;
