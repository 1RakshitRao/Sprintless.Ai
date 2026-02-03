import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Check, X, ArrowUpDown, Settings, Upload } from "lucide-react";
import { TaskCard } from "./TaskCard";
import { UserStoryModal, UserStoryDetails } from "./UserStoryModal";

type Task = {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  effort: number;
  badges: ("High Priority" | "Blocked" | "Behind Schedule")[];
  aiReasoning: string;
};

// Extended type for the suggestion with full details
type SuggestedTask = {
  id: string;
  title: string;
  reason: string;
  priority: "high" | "medium" | "low";
  details: Omit<UserStoryDetails, "id" | "title" | "priority">;
};
import { toast } from "@/hooks/use-toast";

const kanbanColumns = [
  { id: "todo", title: "To Do", aiSummary: "8 tasks · 3 need immediate attention" },
  { id: "inProgress", title: "In Progress", aiSummary: "5 tasks · On track for sprint goal" },
  { id: "inReview", title: "In Review", aiSummary: "3 tasks · 1 pending review >24hrs" },
  { id: "done", title: "Done", aiSummary: "12 tasks completed this week" },
];

const suggestedTasks: SuggestedTask[] = [
  { 
    id: "s1", 
    title: "Refactor authentication service", 
    reason: "High code complexity detected, suggests technical debt", 
    priority: "medium",
    details: {
      userStory: "As a system architect, I want to refactor the authentication service to decouple provider logic, so that adding new OAuth providers is simplified and testability is improved.",
      acceptanceCriteria: [
        "Given a new auth provider, When implementing the interface, Then no changes to core auth logic are required.",
        "Given the current auth flow, When the refactor is complete, Then all existing tests must pass without modification.",
        "Code complexity metrics (Cyclomatic complexity) should be reduced by 40%."
      ],
      subtasks: [
        "Analyze current AuthServiceImpl dependencies",
        "Define generic AuthProvider interface",
        "Extract GoogleAuthProvider and GitHubAuthProvider into separate classes",
        "Update dependency injection configuration"
      ],
      dependencies: [
        "backend/auth/auth_service.py",
        "backend/auth/models.py"
      ],
      blockers: [
        "Need to verify if legacy tokens will remain valid after refactor"
      ]
    }
  },
  { 
    id: "s2", 
    title: "Update API documentation", 
    reason: "15 undocumented endpoints found", 
    priority: "high",
    details: {
      userStory: "As a frontend developer, I want up-to-date Swagger documentation for all API endpoints, so that I can integrate new features without guessing request/response structures.",
      acceptanceCriteria: [
        "Given the API documentation page, When accessed, Then all 15 currently missing endpoints are listed.",
        "Given an endpoint definition, Then it must include request body schema, response schema, and example values.",
        "Automated documentation generation pipeline runs on every commit."
      ],
      subtasks: [
        "Audit all controller files for missing @ApiResponse annotations",
        "Add @Schema annotations to DTOs",
        "Configure SwaggerUI to group endpoints by domain",
        "Verify generated OpenAPI spec validity"
      ],
      dependencies: [
        "backend/api/controllers/",
        "backend/config/swagger.py"
      ],
      blockers: []
    }
  },
  { 
    id: "s3", 
    title: "Performance optimization for dashboard", 
    reason: "Load time increased 40% in last sprint", 
    priority: "high",
    details: {
      userStory: "As a dashboard user, I want the main dashboard to load in under 1.5 seconds, so that I can quickly access my daily metrics without frustration.",
      acceptanceCriteria: [
        "Given a user with average data volume, When they load the dashboard, Then Time to Interactive (TTI) is < 1.5s.",
        "Given the API response for dashboard metrics, When analyzed, Then payload size is reduced by at least 50%.",
        "React component re-renders are minimized to only when data changes."
      ],
      subtasks: [
        "Implement memoization for chart components",
        "Optimize database query for 'getDashboardMetrics'",
        "Implement Redis caching for aggregated metrics",
        "Lazy load non-critical widgets"
      ],
      dependencies: [
        "frontend/src/pages/Dashboard.tsx",
        "backend/services/metrics_service.py"
      ],
      blockers: [
        "Need access to production database replicas for query profiling"
      ]
    }
  },
];

const tasks: Record<string, Task[]> = {
  todo: [
    { id: "t1", title: "Implement user settings page", owner: "Alice Chen", dueDate: "2025-11-20", priority: "high", effort: 5, badges: ["High Priority"], aiReasoning: "Critical for Q4 release milestone" },
    { id: "t2", title: "Fix navigation bug on mobile", owner: "Bob Martinez", dueDate: "2025-11-19", priority: "high", effort: 3, badges: ["High Priority", "Behind Schedule"], aiReasoning: "Blocking 200+ mobile users, overdue by 2 days" },
    { id: "t3", title: "Write unit tests for API", owner: "Carol Singh", dueDate: "2025-11-25", priority: "medium", effort: 8, badges: [], aiReasoning: "Improves code coverage to 80%" },
  ],
  inProgress: [
    { id: "t4", title: "Integrate Stripe payments", owner: "David Kim", dueDate: "2025-11-22", priority: "high", effort: 13, badges: ["High Priority"], aiReasoning: "Revenue-critical feature, on schedule" },
    { id: "t5", title: "Design system refactor", owner: "Emma Wilson", dueDate: "2025-11-28", priority: "medium", effort: 8, badges: [], aiReasoning: "Reduces future UI inconsistencies" },
  ],
  inReview: [
    { id: "t6", title: "Database migration script", owner: "Alice Chen", dueDate: "2025-11-18", priority: "high", effort: 5, badges: ["High Priority", "Blocked"], aiReasoning: "Blocked by DevOps approval, needs review" },
    { id: "t7", title: "Add dark mode toggle", owner: "Bob Martinez", dueDate: "2025-11-21", priority: "low", effort: 3, badges: [], aiReasoning: "Nice-to-have feature, ready to merge" },
  ],
  done: [
    { id: "t8", title: "Optimize image loading", owner: "Carol Singh", dueDate: "2025-11-15", priority: "medium", effort: 5, badges: [], aiReasoning: "Completed ahead of schedule" },
    { id: "t9", title: "Update dependencies", owner: "David Kim", dueDate: "2025-11-16", priority: "low", effort: 2, badges: [], aiReasoning: "Security patches applied" },
  ],
};

export function KanbanBoard() {
  const [sortBy, setSortBy] = useState<"priority" | "effort" | "owner">("priority");
  const [acceptedSuggestions, setAcceptedSuggestions] = useState<string[]>([]);
  const [rejectedSuggestions, setRejectedSuggestions] = useState<string[]>([]);
  const [userNeeds, setUserNeeds] = useState("");
  const [selectedStory, setSelectedStory] = useState<UserStoryDetails | null>(null);

  const handleAcceptSuggestion = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAcceptedSuggestions([...acceptedSuggestions, id]);
  };

  const handleRejectSuggestion = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRejectedSuggestions([...rejectedSuggestions, id]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.name.endsWith(".docx")) {
        toast({
          title: "File received",
          description: `Processing ${file.name}...`,
        });
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a .docx file",
          variant: "destructive",
        });
      }
    }
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Handle folder drop
    const items = e.dataTransfer.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === 'file') {
          const entry = item.webkitGetAsEntry();
          if (entry?.isDirectory) {
            toast({
              title: "Folder received",
              description: `Scanning folder "${entry.name}" for documents...`,
            });
            return;
          }
        }
      }
    }

    // Handle regular file drop
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.name.endsWith(".docx")) {
        toast({
          title: "File received",
          description: `Processing ${file.name}...`,
        });
        // Here you would typically handle the file upload
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a .docx file",
          variant: "destructive",
        });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleSubmitIntegration = () => {
    if (!userNeeds.trim()) {
      toast({
        title: "No input provided",
        description: "Please describe your needs.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Configuration saved",
      description: `AI will generate tasks based on your needs.`,
    });

    console.log("Integration config:", { userNeeds });
  };

  const sortTasks = (tasksToSort: Task[]) => {
    return [...tasksToSort].sort((a, b) => {
      if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      } else if (sortBy === "effort") {
        return a.effort - b.effort;
      } else {
        return a.owner.localeCompare(b.owner);
      }
    });
  };

  const visibleSuggestions = suggestedTasks.filter(
    (s) => !acceptedSuggestions.includes(s.id) && !rejectedSuggestions.includes(s.id)
  );

  return (
    <div className="space-y-6">
      {/* Integration & User Needs Form */}
      <Card className="p-6 border border-border bg-card">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Configure AI Workflow</h3>
        </div>

        <div className="space-y-6">
          <div>
            <Label className="text-sm font-medium text-foreground mb-3 block">
              Upload Project Documents
            </Label>
            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer relative"
              onDrop={handleFileDrop}
              onDragOver={handleDragOver}
              onClick={() => document.getElementById('file-upload')?.click()}
            >
              <input
                id="file-upload"
                type="file"
                className="hidden"
                accept=".docx"
                onChange={handleFileSelect}
              />
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Drag and drop .docx files or folders here, or click to browse
                </p>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="userNeeds" className="text-sm font-medium text-foreground mb-2 block">
              Describe Your Needs & Goals
            </Label>
            <Textarea
              id="userNeeds"
              placeholder="e.g., Need to track bugs from GitHub, sync sprint tasks with Jira, and get daily summaries in Slack..."
              value={userNeeds}
              onChange={(e) => setUserNeeds(e.target.value)}
              className="min-h-[100px] bg-muted border-border focus-visible:ring-primary"
            />
          </div>

          <Button onClick={handleSubmitIntegration} className="w-full md:w-auto">
            <Sparkles className="w-4 h-4 mr-2" />
            Generate User Stories
          </Button>
        </div>
      </Card>

      {/* AI-Suggested Tasks Section */}
      {visibleSuggestions.length > 0 && (
        <Card className="p-6 border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Generated User Stories</h3>
          </div>
          <div className="space-y-3">
            {visibleSuggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                onClick={() => setSelectedStory({
                  id: suggestion.id,
                  title: suggestion.title,
                  priority: suggestion.priority,
                  ...suggestion.details
                })}
                className="flex items-center justify-between p-4 rounded-lg bg-card border border-border cursor-pointer hover:border-primary/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-foreground">{suggestion.title}</p>
                    <Badge variant={suggestion.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                      {suggestion.priority} priority
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => handleAcceptSuggestion(suggestion.id, e)}
                          className="border-success/30 hover:bg-success/10"
                        >
                          <Check className="w-4 h-4 text-success" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Accept and add to backlog</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => handleRejectSuggestion(suggestion.id, e)}
                          className="border-destructive/30 hover:bg-destructive/10"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Dismiss suggestion</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <UserStoryModal 
        story={selectedStory} 
        isOpen={!!selectedStory} 
        onClose={() => setSelectedStory(null)} 
      />

      {/* Sorting Controls */}
      <div className="flex items-center gap-3">
        <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Sort by:</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={sortBy === "priority" ? "default" : "outline"}
            onClick={() => setSortBy("priority")}
          >
            AI Priority
          </Button>
          <Button
            size="sm"
            variant={sortBy === "effort" ? "default" : "outline"}
            onClick={() => setSortBy("effort")}
          >
            Effort
          </Button>
          <Button
            size="sm"
            variant={sortBy === "owner" ? "default" : "outline"}
            onClick={() => setSortBy("owner")}
          >
            Owner
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kanbanColumns.map((column) => (
          <div key={column.id} className="flex flex-col">
            <Card className="p-4 mb-3 border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-2">{column.title}</h3>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <p className="text-xs text-muted-foreground">{column.aiSummary}</p>
              </div>
            </Card>
            <div className="space-y-3 flex-1">
              {sortTasks(tasks[column.id]).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
