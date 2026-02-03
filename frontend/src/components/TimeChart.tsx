import { Card } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { week: "Week 1", baseline: 18, current: 18 },
  { week: "Week 2", baseline: 20, current: 15 },
  { week: "Week 3", baseline: 19, current: 12 },
  { week: "Week 4", baseline: 21, current: 10 },
  { week: "Week 5", baseline: 18, current: 8 },
  { week: "Week 6", baseline: 22, current: 7 },
];

export function TimeChart() {
  return (
    <Card className="p-6 border border-border bg-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Meeting Time Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="baseline"
            stroke="hsl(var(--muted-foreground))"
            fillOpacity={1}
            fill="url(#colorBaseline)"
            name="Baseline (hrs)"
          />
          <Area
            type="monotone"
            dataKey="current"
            stroke="hsl(var(--primary))"
            fillOpacity={1}
            fill="url(#colorCurrent)"
            name="Current (hrs)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
