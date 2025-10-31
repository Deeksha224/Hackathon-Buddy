"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Lightbulb, CheckSquare, Trophy, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const features = [
    {
      icon: Users,
      title: "Team Matching",
      description: "Find teammates with complementary skills",
      href: "/team-matching",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Lightbulb,
      title: "Idea Generator",
      description: "Generate innovative hackathon ideas with AI",
      href: "/idea-generator",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: CheckSquare,
      title: "Task Board",
      description: "Manage your hackathon project tasks",
      href: "/task-board",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Trophy,
      title: "Hackathon Finder",
      description: "Discover upcoming hackathons near you",
      href: "/hackathon-finder",
      color: "from-purple-500 to-purple-600",
    },
  ]

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back, {user?.name || "Hacker"}! 👋
          </h1>
          <p className="text-muted-foreground">Ready to build something amazing? Let's get started.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Teams Joined", value: "0" },
            { label: "Ideas Generated", value: "0" },
            { label: "Tasks Completed", value: "0" },
            { label: "Hackathons Attended", value: "0" },
          ].map((stat, i) => (
            <Card key={i} className="p-6 bg-card border-border/40">
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Get Started</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <Link key={i} href={feature.href}>
                <Card className="p-6 bg-card border-border/40 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10 cursor-pointer h-full">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    Explore <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Recent Activity</h2>
          <Card className="p-8 bg-card border-border/40 text-center">
            <p className="text-muted-foreground mb-4">No activity yet. Start by exploring the features above!</p>
            <Link href="/team-matching">
              <Button>Find Your Team</Button>
            </Link>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
