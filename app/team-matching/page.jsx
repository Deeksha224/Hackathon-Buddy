"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { MemberCard } from "@/components/member-card"
import { TeamCard } from "@/components/team-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus } from "lucide-react"

// Mock data
const mockMembers = [
  {
    id: "1",
    name: "Alex Chen",
    role: "Full Stack Developer",
    skills: ["React", "Node.js", "TypeScript"],
    bio: "Passionate about building scalable web applications",
  },
  {
    id: "2",
    name: "Sarah Patel",
    role: "UI/UX Designer",
    skills: ["Figma", "Design Systems", "Prototyping"],
    bio: "Creating beautiful and intuitive user experiences",
  },
  {
    id: "3",
    name: "Mike Johnson",
    role: "Backend Engineer",
    skills: ["Python", "PostgreSQL", "AWS"],
    bio: "Building robust backend systems and APIs",
  },
  {
    id: "4",
    name: "Emma Wilson",
    role: "Data Scientist",
    skills: ["Machine Learning", "Python", "TensorFlow"],
    bio: "Turning data into actionable insights",
  },
  {
    id: "5",
    name: "James Lee",
    role: "Mobile Developer",
    skills: ["React Native", "Swift", "Firebase"],
    bio: "Creating amazing mobile experiences",
  },
  {
    id: "6",
    name: "Lisa Zhang",
    role: "Product Manager",
    skills: ["Product Strategy", "Analytics", "User Research"],
    bio: "Driving product vision and user satisfaction",
  },
]

const mockTeams = [
  {
    id: "team-1",
    name: "AI Innovators",
    description: "Building an AI-powered productivity tool",
    memberCount: 2,
    maxMembers: 4,
    skills: ["Machine Learning", "React", "Python"],
    status: "open",
  },
  {
    id: "team-2",
    name: "FinTech Squad",
    description: "Creating a blockchain-based payment system",
    memberCount: 3,
    maxMembers: 4,
    skills: ["Blockchain", "Solidity", "Web3"],
    status: "open",
  },
  {
    id: "team-3",
    name: "Health Tech Collective",
    description: "Developing a health monitoring app",
    memberCount: 4,
    maxMembers: 4,
    skills: ["React Native", "Healthcare", "Data Analysis"],
    status: "full",
  },
  {
    id: "team-4",
    name: "Sustainability Hub",
    description: "Building tools for environmental impact",
    memberCount: 1,
    maxMembers: 5,
    skills: ["Full Stack", "Data Visualization", "GIS"],
    status: "open",
  },
]

export default function TeamMatchingPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("members")

  const filteredMembers = mockMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const filteredTeams = mockTeams.filter(
    (team) =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleConnect = (memberId) => {
    alert(`Connection request sent to member ${memberId}!`)
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Team Matching</h1>
          <p className="text-muted-foreground">Find teammates or join an existing team for your hackathon project</p>
        </div>

        {/* Search and Create */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search members, teams, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border/40"
            />
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Create Team
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 bg-card border-border/40">
            <TabsTrigger value="members">Find Members</TabsTrigger>
            <TabsTrigger value="teams">Join Teams</TabsTrigger>
          </TabsList>

          {/* Members Tab */}
          <TabsContent value="members" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <MemberCard key={member.id} {...member} onConnect={() => handleConnect(member.id)} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No members found matching your search</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Teams Tab */}
          <TabsContent value="teams" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTeams.length > 0 ? (
                filteredTeams.map((team) => <TeamCard key={team.id} {...team} />)
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No teams found matching your search</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
