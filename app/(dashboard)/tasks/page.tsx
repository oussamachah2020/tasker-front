import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Filter, MoreVertical } from "lucide-react";

export default function TasksPage() {
  // Mock data - replace with API later
  const tasks = [
    {
      id: 1,
      title: "Review pull requests",
      description: "Check and approve pending PRs",
      project: "Development",
      priority: "high",
      dueDate: "2024-01-10",
      completed: false,
    },
    {
      id: 2,
      title: "Update documentation",
      description: "Add new API endpoints to docs",
      project: "Docs",
      priority: "medium",
      dueDate: "2024-01-12",
      completed: true,
    },
    {
      id: 3,
      title: "Design system updates",
      description: "Update button components",
      project: "Design",
      priority: "low",
      dueDate: "2024-01-15",
      completed: false,
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400";
      case "medium":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-400";
      case "low":
        return "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            Tasks
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Manage and track your tasks
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25">
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              All
            </Button>
            <Button variant="outline" size="sm">
              Active
            </Button>
            <Button variant="outline" size="sm">
              Completed
            </Button>
          </div>
        </div>
      </Card>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <Card
            key={task.id}
            className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <input
                type="checkbox"
                checked={task.completed}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                readOnly
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3
                      className={`text-base font-semibold ${
                        task.completed
                          ? "line-through text-slate-400 dark:text-slate-600"
                          : "text-slate-900 dark:text-slate-50"
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {task.description}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    {task.project}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Due {task.dueDate}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
