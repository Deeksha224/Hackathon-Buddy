"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit2 } from "lucide-react"

const priorityColors = {
  low: "bg-blue-500/10 text-blue-700 border-blue-200",
  medium: "bg-yellow-500/10 text-yellow-700 border-yellow-200",
  high: "bg-red-500/10 text-red-700 border-red-200",
}

export function TaskCard({ id, title, description, priority, assignee, dueDate, onDelete, onEdit, draggable = true }) {
  return (
    <Card
      draggable={draggable}
      className="p-4 bg-card border-border/40 hover:border-primary/40 transition-all cursor-move hover:shadow-md"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-foreground text-sm flex-1 pr-2">{title}</h4>
        <div className="flex gap-1">
          <button onClick={onEdit} className="p-1 hover:bg-primary/10 rounded transition-colors">
            <Edit2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </button>
          <button onClick={onDelete} className="p-1 hover:bg-destructive/10 rounded transition-colors">
            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{description}</p>

      {/* Priority Badge */}
      <div className="flex items-center justify-between mb-3">
        <Badge variant="outline" className={`text-xs ${priorityColors[priority]}`}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </Badge>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        {assignee && <span>{assignee}</span>}
        {dueDate && <span>{dueDate}</span>}
      </div>
    </Card>
  )
}
