import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Edit2, Save, X, Github, Trello } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export interface UserStoryDetails {
  id: string;
  title: string;
  priority: "high" | "medium" | "low";
  userStory: string;
  acceptanceCriteria: string[];
  subtasks: string[];
  dependencies: string[];
  blockers: string[];
}

interface UserStoryModalProps {
  story: UserStoryDetails | null;
  isOpen: boolean;
  onClose: () => void;
}

export function UserStoryModal({ story, isOpen, onClose }: UserStoryModalProps) {
  const [editedStory, setEditedStory] = useState<UserStoryDetails | null>(null);
  const [editingSection, setEditingSection] = useState<string | null>(null);

  useEffect(() => {
    setEditedStory(story);
  }, [story]);

  if (!story || !editedStory) return null;

  const handleSave = (section: string) => {
    setEditingSection(null);
    // In a real app, you would save the changes to the backend here
  };

  const handleCancel = (section: string) => {
    setEditedStory({ ...story });
    setEditingSection(null);
  };

  const handleUpload = (platform: "GitHub" | "Jira") => {
    toast({
      title: `Uploading to ${platform}`,
      description: `Syncing "${editedStory.title}" to your ${platform} project...`,
    });
    
    // Simulate API delay
    setTimeout(() => {
      toast({
        title: "Upload Complete",
        description: `Successfully created issue on ${platform}.`,
      });
    }, 1500);
  };

  const updateList = (
    field: keyof UserStoryDetails,
    index: number,
    value: string
  ) => {
    if (!editedStory) return;
    const newList = [...(editedStory[field] as string[])];
    newList[index] = value;
    setEditedStory({ ...editedStory, [field]: newList });
  };

  const addToList = (field: keyof UserStoryDetails) => {
    if (!editedStory) return;
    setEditedStory({
      ...editedStory,
      [field]: [...(editedStory[field] as string[]), ""],
    });
  };

  const removeFromList = (field: keyof UserStoryDetails, index: number) => {
    if (!editedStory) return;
    const newList = [...(editedStory[field] as string[])];
    newList.splice(index, 1);
    setEditedStory({ ...editedStory, [field]: newList });
  };

  const renderSectionHeader = (title: string, sectionKey: string) => (
    <div className="flex items-center justify-between mb-2">
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      {editingSection !== sectionKey ? (
        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0 hover:bg-muted"
          onClick={() => setEditingSection(sectionKey)}
        >
          <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      ) : (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-green-500/10 hover:text-green-600"
            onClick={() => handleSave(sectionKey)}
          >
            <Save className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-red-500/10 hover:text-red-600"
            onClick={() => handleCancel(sectionKey)}
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0 bg-card border-border">
        <DialogHeader className="p-6 pb-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 w-full">
              {editingSection === "title" ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={editedStory.title}
                    onChange={(e) =>
                      setEditedStory({ ...editedStory, title: e.target.value })
                    }
                    className="text-lg font-bold"
                  />
                  <Button size="icon" variant="ghost" onClick={() => handleSave("title")}>
                    <Save className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 group">
                  <DialogTitle className="text-xl font-bold leading-tight">
                    {editedStory.title}
                  </DialogTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => setEditingSection("title")}
                  >
                    <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </div>
              )}
              <Badge
                variant={story.priority === "high" ? "destructive" : "secondary"}
                className="text-xs font-medium"
              >
                {story.priority.toUpperCase()} PRIORITY
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-100px)]">
          <div className="p-6 pt-2 space-y-8">
            {/* User Story Section */}
            <div className="space-y-3 bg-muted/30 p-4 rounded-lg border border-border/50">
              {renderSectionHeader("User Story", "userStory")}
              {editingSection === "userStory" ? (
                <Textarea
                  value={editedStory.userStory}
                  onChange={(e) =>
                    setEditedStory({ ...editedStory, userStory: e.target.value })
                  }
                  className="min-h-[100px] bg-background"
                />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {editedStory.userStory}
                </p>
              )}
            </div>

            {/* Acceptance Criteria */}
            <div className="space-y-3">
              {renderSectionHeader("Acceptance Criteria", "acceptanceCriteria")}
              {editingSection === "acceptanceCriteria" ? (
                <div className="space-y-2">
                  {editedStory.acceptanceCriteria.map((criteria, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={criteria}
                        onChange={(e) =>
                          updateList("acceptanceCriteria", index, e.target.value)
                        }
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromList("acceptanceCriteria", index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addToList("acceptanceCriteria")}
                    className="w-full mt-2"
                  >
                    Add Criteria
                  </Button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {editedStory.acceptanceCriteria.map((criteria, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                      <span className="leading-relaxed">{criteria}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Subtasks */}
            <div className="space-y-3">
              {renderSectionHeader("Subtasks", "subtasks")}
              {editingSection === "subtasks" ? (
                <div className="space-y-2">
                  {editedStory.subtasks.map((task, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={task}
                        onChange={(e) =>
                          updateList("subtasks", index, e.target.value)
                        }
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromList("subtasks", index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addToList("subtasks")}
                    className="w-full mt-2"
                  >
                    Add Subtask
                  </Button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {editedStory.subtasks.map((task, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/60 shrink-0" />
                      <span className="leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dependencies */}
              <div className="space-y-3">
                {renderSectionHeader("Dependencies", "dependencies")}
                {editingSection === "dependencies" ? (
                  <div className="space-y-2">
                    {editedStory.dependencies.map((dep, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={dep}
                          onChange={(e) =>
                            updateList("dependencies", index, e.target.value)
                          }
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromList("dependencies", index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addToList("dependencies")}
                      className="w-full mt-2"
                    >
                      Add Dependency
                    </Button>
                  </div>
                ) : (
                  <>
                    {editedStory.dependencies.length > 0 ? (
                      <ul className="space-y-2">
                        {editedStory.dependencies.map((dep, index) => (
                          <li key={index} className="text-sm text-muted-foreground bg-muted/50 px-3 py-2 rounded border border-border/50">
                            {dep}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">No dependencies listed</p>
                    )}
                  </>
                )}
              </div>

              {/* Blockers / Open Questions */}
              <div className="space-y-3">
                {renderSectionHeader("Blockers / Open Questions", "blockers")}
                {editingSection === "blockers" ? (
                  <div className="space-y-2">
                    {editedStory.blockers.map((blocker, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={blocker}
                          onChange={(e) =>
                            updateList("blockers", index, e.target.value)
                          }
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromList("blockers", index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addToList("blockers")}
                      className="w-full mt-2"
                    >
                      Add Blocker
                    </Button>
                  </div>
                ) : (
                  <>
                    {editedStory.blockers.length > 0 ? (
                      <ul className="space-y-2">
                        {editedStory.blockers.map((blocker, index) => (
                          <li key={index} className="text-sm text-destructive/80 bg-destructive/10 px-3 py-2 rounded border border-destructive/20">
                            {blocker}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">No active blockers</p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="p-6 border-t border-border bg-muted/10">
          <div className="flex gap-3 w-full justify-center">
            <Button 
              variant="outline" 
              className="gap-2 h-11 px-6"
              onClick={() => handleUpload("GitHub")}
            >
              <Github className="h-5 w-5" />
              Upload to GitHub
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 h-11 px-6"
              onClick={() => handleUpload("Jira")}
            >
              <Trello className="h-5 w-5 text-blue-600" />
              Upload to Jira
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

