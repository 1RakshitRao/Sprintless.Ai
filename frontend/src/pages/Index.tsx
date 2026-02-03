import { Target } from "lucide-react";
import { KPICard } from "@/components/KPICard";
import { KanbanBoard } from "@/components/KanbanBoard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          SprintLess AI Dashboard
        </h1>
        <p className="text-muted-foreground">
          Your AI-powered command center for productivity and team alignment
        </p>
      </div>

      <KanbanBoard />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Sprint Alignment"
          value="94%"
          change="+8% improvement"
          trend="up"
          icon={Target}
          variant="primary"
        />
        <KPICard
          title="Active Tasks"
          value="24"
          change="8 completed today"
          trend="up"
          icon={Target}
          variant="secondary"
        />
        <KPICard
          title="Team Velocity"
          value="42 pts"
          change="+15% vs last sprint"
          trend="up"
          icon={Target}
          variant="success"
        />
        <KPICard
          title="On-Time Delivery"
          value="89%"
          change="+5% improvement"
          trend="up"
          icon={Target}
          variant="primary"
        />
      </div>
    </div>
  );
};

export default Index;
