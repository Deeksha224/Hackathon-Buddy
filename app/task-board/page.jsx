"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { KanbanColumn } from "@/components/kanban-column"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CheckSquare, Plus } from "lucide-react"

// Mock initial tasks
const initialTasks = [
  {
    id: "1",
    title: "Setup project repository",
    description: "Initialize Git repo and set up project structure",
    priority: "high",
    assignee: "Alex",
    dueDate: "Today",
    status: "done",
  },
  {
    id: "2",
    title: "Design database schema",
    description: "Plan and design the database structure",
    priority: "high",
    assignee: "Sarah",
    dueDate: "Tomorrow",
    status: "in-progress",
  },
  {
    id: "3",
    title: "Create API endpoints",
    description: "Build REST API for core features",
    priority: "medium",
    assignee: "Mike",
    dueDate: "In 2 days",
    status: "todo",
  },
  {
    id: "4",
    title: "Design UI mockups",
    description: "Create wireframes and high-fidelity designs",
    priority: "medium",
    assignee: "Emma",
    dueDate: "In 3 days",
    status: "todo",
  },
]

export default function TaskBoardPage() {
  const [tasks, setTasks] = useState(initialTasks)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignee: "",
    dueDate: "",
  })

  const handleAddTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: Math.random().toString(36).substr(2, 9),
        ...newTask,
        status: "todo",
      }
      setTasks([...tasks, task])
      setNewTask({
        title: "",
        description: "",
        priority: "medium",
        assignee: "",
        dueDate: "",
      })
      setIsDialogOpen(false)
    }
  }

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((t) => t.id !== taskId))
  }

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("taskId", taskId)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e, newStatus) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("taskId")
    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)))
  }

  const todoTasks = tasks.filter((t) => t.status === "todo")
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress")
  const doneTasks = tasks.filter((t) => t.status === "done")

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
              <CheckSquare className="w-8 h-8 text-primary" />
              Task Board
            </h1>
            <p className="text-muted-foreground">Manage your hackathon project tasks</p>
          </div>

          {/* Add Task Button */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border/40">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>Add a new task to your project board</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-foreground">
                    Task Title
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter task title"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    className="bg-background border-border/40 text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-foreground">
                    Description
                  </Label>
                  <Input
                    id="description"
                    placeholder="Enter task description"
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    className="bg-background border-border/40 text-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority" className="text-foreground">
                      Priority
                    </Label>
                    <Select
                      value={newTask.priority}
                      onValueChange={(value) => setNewTask({ ...newTask, priority: value })}
                    >
                      <SelectTrigger className="bg-background border-border/40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="assignee" className="text-foreground">
                      Assignee
                    </Label>
                    <Input
                      id="assignee"
                      placeholder="Team member name"
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                      className="bg-background border-border/40 text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dueDate" className="text-foreground">
                    Due Date
                  </Label>
                  <Input
                    id="dueDate"
                    placeholder="e.g., Tomorrow, In 2 days"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                    className="bg-background border-border/40 text-foreground"
                  />
                </div>

                <Button onClick={handleAddTask} className="w-full">
                  Create Task
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          <KanbanColumn
            title="To Do"
            status="todo"
            tasks={todoTasks}
            onAddTask={() => setIsDialogOpen(true)}
            onDeleteTask={handleDeleteTask}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "todo")}
          />

          <KanbanColumn
            title="In Progress"
            status="in-progress"
            tasks={inProgressTasks}
            onAddTask={() => setIsDialogOpen(true)}
            onDeleteTask={handleDeleteTask}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "in-progress")}
          />

          <KanbanColumn
            title="Done"
            status="done"
            tasks={doneTasks}
            onAddTask={() => setIsDialogOpen(true)}
            onDeleteTask={handleDeleteTask}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "done")}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}
