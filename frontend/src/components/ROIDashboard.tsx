import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Clock, Smile } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const costSavingsData = [
  { month: "Jan", savings: 4200 },
  { month: "Feb", savings: 5800 },
  { month: "Mar", savings: 7200 },
  { month: "Apr", savings: 8900 },
  { month: "May", savings: 11400 },
  { month: "Jun", savings: 13200 },
];

export function ROIDashboard() {
  return (
    <Card className="p-6 border border-border bg-card">
      <div className="flex items-center gap-2 mb-6">
        <DollarSign className="w-5 h-5 text-success" />
        <h3 className="text-lg font-semibold text-foreground">Executive ROI Dashboard</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-lg border border-success/20 bg-success/5">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-success" />
            <span className="text-xs text-muted-foreground">Total Savings</span>
          </div>
          <p className="text-2xl font-bold text-success">$51,700</p>
          <p className="text-xs text-muted-foreground mt-1">This quarter</p>
        </div>

        <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Velocity Increase</span>
          </div>
          <p className="text-2xl font-bold text-primary">+34%</p>
          <p className="text-xs text-muted-foreground mt-1">vs last quarter</p>
        </div>

        <div className="p-4 rounded-lg border border-secondary/20 bg-secondary/5">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-secondary" />
            <span className="text-xs text-muted-foreground">Cycle Time</span>
          </div>
          <p className="text-2xl font-bold text-secondary">4.2 days</p>
          <p className="text-xs text-muted-foreground mt-1">-28% improvement</p>
        </div>

        <div className="p-4 rounded-lg border border-warning/20 bg-warning/5">
          <div className="flex items-center gap-2 mb-2">
            <Smile className="w-4 h-4 text-warning" />
            <span className="text-xs text-muted-foreground">Team Morale</span>
          </div>
          <p className="text-2xl font-bold text-warning">8.4/10</p>
          <p className="text-xs text-muted-foreground mt-1">+12% this month</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-foreground">Monthly Cost Savings</h4>
          <Badge className="bg-success text-success-foreground">$13.2K saved in June</Badge>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={costSavingsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="savings" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-gradient-glow border border-primary/20">
        <p className="text-sm font-medium text-foreground mb-2">Release Frequency</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-primary">23</span>
          <span className="text-sm text-muted-foreground">releases this quarter</span>
          <Badge variant="outline" className="ml-auto border-success/30 text-success">+56%</Badge>
        </div>
      </div>
    </Card>
  );
}
