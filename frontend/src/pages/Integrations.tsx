import { IntegrationStatus } from "@/components/IntegrationStatus";

const Integrations = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Integration Health
        </h1>
        <p className="text-muted-foreground">
          Monitor status and sync health of connected tools
        </p>
      </div>

      <IntegrationStatus />
    </div>
  );
};

export default Integrations;
