import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, MoreVertical, Users } from "lucide-react";

export default function ProjectsPage() {
  // Mock data - replace with API later
  const projects = [
    {
      id: 1,
      name: "Development",
      description: "Core product development tasks",
      color: "from-blue-600 to-indigo-600",
      tasks: { total: 12, completed: 7 },
      team: 5,
    },
    {
      id: 2,
      name: "Design System",
      description: "UI component library",
      color: "from-violet-600 to-purple-600",
      tasks: { total: 8, completed: 3 },
      team: 3,
    },
    {
      id: 3,
      name: "Documentation",
      description: "Technical documentation",
      color: "from-green-600 to-emerald-600",
      tasks: { total: 15, completed: 12 },
      team: 2,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            Projects
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Organize your work into projects
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
              >
                <span className="text-xl font-bold text-white">
                  {project.name.charAt(0)}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-50">
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {project.description}
            </p>

            <div className="mt-4 space-y-3">
              {/* Progress */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-600 dark:text-slate-400">
                    Progress
                  </span>
                  <span className="font-medium text-slate-900 dark:text-slate-50">
                    {project.tasks.completed}/{project.tasks.total}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${project.color} rounded-full transition-all`}
                    style={{
                      width: `${
                        (project.tasks.completed / project.tasks.total) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Team */}
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Users className="h-4 w-4" />
                <span>{project.team} members</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
