"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, ArrowRight } from "lucide-react"
import Link from "next/link"

export function TeamCard({ id, name, description, memberCount, maxMembers, skills, status }) {
  return (
    <Card className="p-6 bg-card border-border/40 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <Badge variant={status === "open" ? "default" : "secondary"}>{status === "open" ? "Open" : "Full"}</Badge>
      </div>

      {/* Members */}
      <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
        <Users className="w-4 h-4" />
        <span>
          {memberCount} / {maxMembers} members
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      {/* Action */}
      <Link href={`/team-matching/${id}`}>
        <Button className="w-full gap-2" disabled={status === "full"}>
          {status === "full" ? "Team Full" : "View Team"}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Link>
    </Card>
  )
}
