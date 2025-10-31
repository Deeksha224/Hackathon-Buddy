"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { IdeaCard } from "@/components/idea-card"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Lightbulb, Sparkles } from "lucide-react"

const categories = ["Web App", "Mobile App", "AI/ML", "IoT", "Blockchain", "Game", "Social", "Productivity"]

const difficulties = ["Beginner", "Intermediate", "Advanced"]

const themes = [
  "Sustainability",
  "Health & Wellness",
  "Education",
  "Finance",
  "Entertainment",
  "Social Good",
  "Open Theme",
]

export default function IdeaGeneratorPage() {
  const [category, setCategory] = useState("Web App")
  const [difficulty, setDifficulty] = useState("Intermediate")
  const [theme, setTheme] = useState("Open Theme")
  const [isLoading, setIsLoading] = useState(false)
  const [ideas, setIdeas] = useState([])
  const [error, setError] = useState("")

  const handleGenerateIdea = async () => {
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/ideas/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, difficulty, theme }),
      })

      const data = await response.json()

      if (data.success) {
        setIdeas([data.idea, ...ideas])
      } else {
        setError(data.error || "Failed to generate idea")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="w-8 h-8 text-primary" />
            Idea Generator
          </h1>
          <p className="text-muted-foreground">Generate innovative hackathon project ideas powered by AI</p>
        </div>

        {/* Generator Card */}
        <Card className="p-6 md:p-8 bg-card border-border/40 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">Generate Your Next Big Idea</h2>

          {/* Filters */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-background border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Difficulty</label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="bg-background border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map((diff) => (
                    <SelectItem key={diff} value={diff}>
                      {diff}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Theme</label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="bg-background border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {themes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <Button onClick={handleGenerateIdea} disabled={isLoading} className="w-full gap-2 md:w-auto" size="lg">
            <Sparkles className="w-5 h-5" />
            {isLoading ? "Generating..." : "Generate Idea"}
          </Button>
        </Card>

        {/* Ideas List */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {ideas.length > 0 ? "Generated Ideas" : "No ideas yet"}
          </h2>

          {ideas.length > 0 ? (
            <div className="space-y-6">
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} {...idea} />
              ))}
            </div>
          ) : (
            <Card className="p-12 bg-card border-border/40 text-center">
              <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-4">
                Select your preferences and click "Generate Idea" to get started!
              </p>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
