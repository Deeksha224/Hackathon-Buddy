"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { HackathonCard } from "@/components/hackathon-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Trophy } from "lucide-react"

// Mock hackathon data
const mockHackathons = [
  {
    id: "1",
    name: "TechCrunch Disrupt 2025",
    description: "The world's leading startup conference and competition",
    date: "Jan 15-17, 2025",
    location: "San Francisco, CA",
    mode: "offline",
    domain: "General Tech",
    level: "international",
    participants: 5000,
    prizePool: "$500,000",
  },
  {
    id: "2",
    name: "AI Innovation Hackathon",
    description: "Build the next generation of AI-powered applications",
    date: "Feb 1-3, 2025",
    location: "Online",
    mode: "online",
    domain: "AI/ML",
    level: "national",
    participants: 2000,
    prizePool: "$100,000",
  },
  {
    id: "3",
    name: "Sustainability Challenge",
    description: "Create solutions for environmental and climate challenges",
    date: "Feb 8-10, 2025",
    location: "New York, NY",
    mode: "hybrid",
    domain: "Sustainability",
    level: "national",
    participants: 1500,
    prizePool: "$75,000",
  },
  {
    id: "4",
    name: "FinTech Innovation Summit",
    description: "Build the future of financial technology",
    date: "Feb 15-17, 2025",
    location: "New York, NY",
    mode: "offline",
    domain: "FinTech",
    level: "international",
    participants: 3000,
    prizePool: "$250,000",
  },
  {
    id: "5",
    name: "College Coding Challenge",
    description: "Compete with students from top universities",
    date: "Feb 22-24, 2025",
    location: "Boston, MA",
    mode: "offline",
    domain: "General Tech",
    level: "college",
    participants: 800,
    prizePool: "$50,000",
  },
  {
    id: "6",
    name: "Web3 Builders Hackathon",
    description: "Build decentralized applications and smart contracts",
    date: "Mar 1-3, 2025",
    location: "Online",
    mode: "online",
    domain: "Blockchain",
    level: "national",
    participants: 1200,
    prizePool: "$150,000",
  },
  {
    id: "7",
    name: "Healthcare Tech Hackathon",
    description: "Innovate solutions for modern healthcare challenges",
    date: "Mar 8-10, 2025",
    location: "San Francisco, CA",
    mode: "hybrid",
    domain: "Healthcare",
    level: "national",
    participants: 1000,
    prizePool: "$80,000",
  },
  {
    id: "8",
    name: "Gaming & VR Hackathon",
    description: "Create immersive gaming and VR experiences",
    date: "Mar 15-17, 2025",
    location: "Los Angeles, CA",
    mode: "offline",
    domain: "Gaming",
    level: "national",
    participants: 1500,
    prizePool: "$120,000",
  },
]

const domains = [
  "All Domains",
  "General Tech",
  "AI/ML",
  "Blockchain",
  "FinTech",
  "Sustainability",
  "Healthcare",
  "Gaming",
]
const modes = ["All Modes", "Online", "Offline", "Hybrid"]
const levels = ["All Levels", "College", "National", "International"]

export default function HackathonFinderPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDomain, setSelectedDomain] = useState("All Domains")
  const [selectedMode, setSelectedMode] = useState("All Modes")
  const [selectedLevel, setSelectedLevel] = useState("All Levels")

  const filteredHackathons = mockHackathons.filter((hackathon) => {
    const matchesSearch =
      hackathon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hackathon.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hackathon.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDomain = selectedDomain === "All Domains" || hackathon.domain === selectedDomain
    const matchesMode = selectedMode === "All Modes" || hackathon.mode === selectedMode.toLowerCase()
    const matchesLevel = selectedLevel === "All Levels" || hackathon.level === selectedLevel.toLowerCase()

    return matchesSearch && matchesDomain && matchesMode && matchesLevel
  })

  const handleRegister = (hackathonId) => {
    alert(`Successfully registered for hackathon ${hackathonId}!`)
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
            <Trophy className="w-8 h-8 text-primary" />
            Hackathon Finder
          </h1>
          <p className="text-muted-foreground">Discover and join upcoming hackathons around the world</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card border border-border/40 rounded-lg p-6 mb-8">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search hackathons by name, location, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border/40"
              />
            </div>

            {/* Filter Row */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Domain</label>
                <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                  <SelectTrigger className="bg-background border-border/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {domains.map((domain) => (
                      <SelectItem key={domain} value={domain}>
                        {domain}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Mode</label>
                <Select value={selectedMode} onValueChange={setSelectedMode}>
                  <SelectTrigger className="bg-background border-border/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {modes.map((mode) => (
                      <SelectItem key={mode} value={mode}>
                        {mode}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Level</label>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="bg-background border-border/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              Showing {filteredHackathons.length} of {mockHackathons.length} hackathons
            </div>
          </div>
        </div>

        {/* Hackathons Grid */}
        <div>
          {filteredHackathons.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHackathons.map((hackathon) => (
                <HackathonCard key={hackathon.id} {...hackathon} onRegister={() => handleRegister(hackathon.id)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-4">No hackathons found matching your filters</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedDomain("All Domains")
                  setSelectedMode("All Modes")
                  setSelectedLevel("All Levels")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
