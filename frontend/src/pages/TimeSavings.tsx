import { Clock, TrendingUp, Zap } from "lucide-react";
import { KPICard } from "@/components/KPICard";
import { TimeChart } from "@/components/TimeChart";

const TimeSavings = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Time Savings Analytics
        </h1>
        <p className="text-muted-foreground">
          Track how AI reduces meeting time and recovers deep work hours
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          title="Meeting Time Saved"
          value="42.5 hrs"
          change="+68% this week"
          trend="up"
          icon={Clock}
          variant="primary"
        />
        <KPICard
          title="Meeting Reduction"
          value="65%"
          change="+12% from last sprint"
          trend="up"
          icon={TrendingUp}
          variant="secondary"
        />
        <KPICard
          title="Deep Work Hours"
          value="156 hrs"
          change="+45 hrs recovered"
          trend="up"
          icon={Zap}
          variant="success"
        />
      </div>

      <TimeChart />
    </div>
  );
};

export default TimeSavings;
