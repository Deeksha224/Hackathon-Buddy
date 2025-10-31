"use client"

import { Button } from "@/components/ui/button"
import { TaskCard } from "./task-card"
import { Plus } from "lucide-react"

const statusColors = {
  todo: "bg-slate-500/10",
  "in-progress": "bg-blue-500/10",
  done: "bg-green-500/10",
}

export function KanbanColumn({ title, status, tasks, onAddTask, onDeleteTask, onEditTask, onDragOver, onDrop }) {
  return (
    <div onDragOver={onDragOver} onDrop={onDrop} className="flex flex-col bg-background rounded-lg p-4 min-h-96 flex-1">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            {tasks.length}
          </span>
        </div>
        <Button onClick={onAddTask} variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Tasks */}
      <div className="space-y-3 flex-1">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              {...task}
              onDelete={() => onDeleteTask?.(task.id)}
              onEdit={() => onEditTask?.(task.id)}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">No tasks yet</div>
        )}
      </div>
    </div>
  )
}
