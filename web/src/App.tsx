import { useState } from "react";
import { CheckSquare } from "lucide-react";
import { INITIAL_MOCK_TASKS } from "./features/tasks/data/mockTasks";
import { TaskCard } from "./features/tasks/components/TaskCard";
import type { Task } from "./features/tasks/types/task";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_MOCK_TASKS);

  // Basculer l'état complété d'une tâche principale
  const handleToggleTask = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Basculer l'état complété d'une sous-tâche
  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        const updatedSubtasks = task.subtasks.map((subtask) =>
          subtask.id === subtaskId
            ? { ...subtask, completed: !subtask.completed }
            : subtask,
        );

        return { ...task, subtasks: updatedSubtasks };
      }),
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header de l'application */}
        <header className="flex items-center gap-3 pb-6 border-b border-slate-800">
          <div className="p-2.5 bg-sky-500/10 text-sky-400 rounded-xl">
            <CheckSquare className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Task Planner
            </h1>
            <p className="text-sm text-slate-400">
              Manage your daily operations & workflows efficiently
            </p>
          </div>
        </header>

        {/* Liste des cartes de tâches */}
        <main className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-200">
            Tasks ({tasks.length})
          </h2>

          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleTask={handleToggleTask}
                onToggleSubtask={handleToggleSubtask}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
