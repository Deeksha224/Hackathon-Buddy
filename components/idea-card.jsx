"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2, Copy } from "lucide-react"
import { useState } from "react"

export function IdeaCard({
  id,
  name,
  description,
  features,
  techStack,
  whyItsCool,
  category,
  difficulty,
  theme,
  onSave,
}) {
  const [isSaved, setIsSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSave = () => {
    setIsSaved(!isSaved)
    onSave?.()
  }

  const handleCopy = () => {
    const ideaText = `${name}\n\n${description}\n\nFeatures:\n${features.map((f) => `- ${f}`).join("\n")}\n\nTech Stack: ${techStack.join(", ")}`
    navigator.clipboard.writeText(ideaText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6 bg-card border-border/40 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <button onClick={handleSave} className="ml-4 p-2 rounded-lg hover:bg-primary/10 transition-colors">
          <Heart className={`w-5 h-5 ${isSaved ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Badge variant="secondary" className="text-xs">
          {category}
        </Badge>
        <Badge variant="secondary" className="text-xs">
          {difficulty}
        </Badge>
        <Badge variant="secondary" className="text-xs">
          {theme}
        </Badge>
      </div>

      {/* Why It's Cool */}
      <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-sm font-semibold text-foreground mb-2">Why it's cool:</p>
        <p className="text-sm text-muted-foreground">{whyItsCool}</p>
      </div>

      {/* Features */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-foreground mb-3">Key Features:</p>
        <ul className="space-y-2">
          {features.map((feature, i) => (
            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-foreground mb-3">Recommended Tech Stack:</p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button onClick={handleCopy} variant="outline" className="flex-1 gap-2 bg-transparent" size="sm">
          <Copy className="w-4 h-4" />
          {copied ? "Copied!" : "Copy"}
        </Button>
        <Button variant="outline" className="flex-1 gap-2 bg-transparent" size="sm">
          <Share2 className="w-4 h-4" />
          Share
        </Button>
      </div>
    </Card>
  )
}
