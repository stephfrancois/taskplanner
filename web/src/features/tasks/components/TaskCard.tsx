import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { Task, Priority } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggleTask: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

// Adding Colors Priority
const priorityStyles: Record<
  Priority,
  { bg: string; text: string; label: string }
> = {
  high: { bg: "bg-red-500/10", text: "text-red-500", label: "High" },
  medium: { bg: "bg-amber-500/10", text: "text-amber-500", label: "Medium" },
  low: { bg: "bg-emerald-500/10", text: "text-emerald-500", label: "Low" },
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleTask,
  onToggleSubtask,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const priorityInfo = priorityStyles[task.priority];

  // Subtask calculation
  const completedSubtasksCount = task.subtasks.filter(
    (s) => s.completed,
  ).length;

  return (
    <div
      className={`p-4 rounded-xl border transition-all duration-200 bg-slate-800/50 backdrop-blur-sm ${
        task.completed
          ? "border-slate-800 opacity-60"
          : "border-slate-700/60 hover:border-slate-600"
      }`}
    >
      {/* Card Header */}
      <div className="flex items-start gap-3">
        {/* Main Checkbox Button  */}
        <button
          onClick={() => onToggleTask(task.id)}
          className="mt-0.5 p-1 text-slate-400 hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center -m-1"
          aria-label="Mark task as completed"
        >
          {task.completed ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        {/* text Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3
              className={`font-semibold text-slate-100 text-base ${
                task.completed ? "line-through text-slate-400" : ""
              }`}
            >
              {task.title}
            </h3>

            {/* Priority Badge */}
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${priorityInfo.bg} ${priorityInfo.text}`}
            >
              {priorityInfo.label}
            </span>
          </div>

          {task.description && (
            <p className="text-sm text-slate-400 line-clamp-2 mb-2">
              {task.description}
            </p>
          )}

          {/* Meta Information: Date + Subtasks Counter */}
          <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
            {task.dueDate && (
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{task.dueDate}</span>
              </div>
            )}

            {task.subtasks.length > 0 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1"
              >
                <span>
                  {completedSubtasksCount}/{task.subtasks.length} sous-tâches
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Subtasks Accordion */}
      {isExpanded && task.subtasks.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-700/50 pl-9 space-y-2">
          {task.subtasks.map((subtask) => (
            <div
              key={subtask.id}
              onClick={() => onToggleSubtask(task.id, subtask.id)}
              className="flex items-center gap-2 cursor-pointer group text-sm py-1"
            >
              <div className="p-0.5">
                {subtask.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-500 group-hover:text-sky-400" />
                )}
              </div>
              <span
                className={
                  subtask.completed
                    ? "line-through text-slate-500"
                    : "text-slate-300"
                }
              >
                {subtask.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
