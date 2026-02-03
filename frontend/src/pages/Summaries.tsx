import { AISummaryPanel } from "@/components/AISummaryPanel";

const Summaries = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          AI Summaries
        </h1>
        <p className="text-muted-foreground">
          Daily AI-generated summaries, blockers, and priorities
        </p>
      </div>

      <AISummaryPanel />
    </div>
  );
};

export default Summaries;
