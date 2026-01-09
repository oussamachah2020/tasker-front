"use client";
import { StatsCard } from "@/components/dashboard/stats-card";
import { CheckSquare, FolderKanban, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuthStore } from "@/zustand/auth-store";

export default function DashboardPage() {
  const { user } = useAuthStore();
  // Mock data - replace with real API calls later
  const stats = [
    {
      title: "Total Tasks",
      value: 24,
      change: "+3 from last week",
      changeType: "positive" as const,
      icon: CheckSquare,
      iconColor: "from-blue-600 to-indigo-600",
    },
    {
      title: "Active Projects",
      value: 5,
      change: "2 near deadline",
      changeType: "neutral" as const,
      icon: FolderKanban,
      iconColor: "from-violet-600 to-purple-600",
    },
    {
      title: "Completed Today",
      value: 8,
      change: "+2 from yesterday",
      changeType: "positive" as const,
      icon: TrendingUp,
      iconColor: "from-green-600 to-emerald-600",
    },
    {
      title: "Hours Tracked",
      value: "12.5",
      change: "This week",
      changeType: "neutral" as const,
      icon: Clock,
      iconColor: "from-orange-600 to-amber-600",
    },
  ];

  const recentTasks = [
    {
      id: 1,
      title: "Review pull requests",
      project: "Development",
      completed: false,
    },
    { id: 2, title: "Update documentation", project: "Docs", completed: true },
    {
      id: 3,
      title: "Team standup meeting",
      project: "Management",
      completed: true,
    },
    {
      id: 4,
      title: "Design system updates",
      project: "Design",
      completed: false,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Welcome back, {user?.fullName.split(" ")[0] || "John"} 👋
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Here's what's happening with your projects today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Tasks */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              Today's Tasks
            </h2>
            <Button variant="ghost" size="sm">
              View all
            </Button>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  readOnly
                />
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.completed
                        ? "line-through text-slate-400 dark:text-slate-600"
                        : "text-slate-900 dark:text-slate-50"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {task.project}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
            Quick Actions
          </h2>
          <div className="grid gap-3">
            <Button
              variant="outline"
              className="justify-start gap-2 h-auto py-3"
            >
              <CheckSquare className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">Create Task</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Add a new task to your list
                </div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="justify-start gap-2 h-auto py-3"
            >
              <FolderKanban className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">New Project</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Start a new project
                </div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="justify-start gap-2 h-auto py-3"
            >
              <Clock className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">View Timeline</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  See your schedule
                </div>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
