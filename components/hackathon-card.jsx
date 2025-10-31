"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Trophy, ArrowRight } from "lucide-react"

const modeColors = {
  online: "bg-blue-500/10 text-blue-700 border-blue-200",
  offline: "bg-green-500/10 text-green-700 border-green-200",
  hybrid: "bg-purple-500/10 text-purple-700 border-purple-200",
}

const levelColors = {
  college: "bg-slate-500/10 text-slate-700 border-slate-200",
  national: "bg-orange-500/10 text-orange-700 border-orange-200",
  international: "bg-red-500/10 text-red-700 border-red-200",
}

export function HackathonCard({
  id,
  name,
  description,
  date,
  location,
  mode,
  domain,
  level,
  participants,
  prizePool,
  onRegister,
}) {
  return (
    <Card className="p-6 bg-card border-border/40 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="outline" className={`text-xs ${modeColors[mode]}`}>
          {mode.charAt(0).toUpperCase() + mode.slice(1)}
        </Badge>
        <Badge variant="outline" className={`text-xs ${levelColors[level]}`}>
          {level.charAt(0).toUpperCase() + level.slice(1)}
        </Badge>
        <Badge variant="secondary" className="text-xs">
          {domain}
        </Badge>
      </div>

      {/* Details Grid */}
      <div className="space-y-3 mb-6 pb-6 border-b border-border/40">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 text-primary" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4 text-primary" />
          <span>{participants} participants</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Trophy className="w-4 h-4 text-primary" />
          <span>Prize Pool: {prizePool}</span>
        </div>
      </div>

      {/* Register Button */}
      <Button onClick={onRegister} className="w-full gap-2">
        Register Now
        <ArrowRight className="w-4 h-4" />
      </Button>
    </Card>
  )
}
