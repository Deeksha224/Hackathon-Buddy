"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, UserPlus } from "lucide-react"

export function MemberCard({ id, name, role, skills, bio, avatar, onConnect }) {
  return (
    <Card className="p-6 bg-card border-border/40 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Avatar */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-xl mb-4">
        {avatar || name.charAt(0)}
      </div>

      {/* Name and Role */}
      <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{role}</p>

      {/* Bio */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{bio}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button onClick={onConnect} className="flex-1 gap-2" size="sm">
          <UserPlus className="w-4 h-4" />
          Connect
        </Button>
        <Button variant="outline" className="flex-1 gap-2 bg-transparent" size="sm">
          <MessageCircle className="w-4 h-4" />
          Message
        </Button>
      </div>
    </Card>
  )
}
