"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface MediaItem {
  id: string
  type: "image" | "video"
  src: string
  caption: string
  thumbnail?: string
}

interface WeekData {
  week: number
  title: string
  media: MediaItem[]
}

const weeklyData: WeekData[] = [
  {
    week: 1,
    title: "Onboarding & Setup",
    media: [
      {
        id: "w1-1",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Office+Setup",
        caption: "Setting up my workspace and getting familiar with the development environment",
      },
      {
        id: "w1-2",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Team+Meeting",
        caption: "First team meeting - getting introduced to project stakeholders and team dynamics",
      },
      {
        id: "w1-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Code+Review",
        caption: "Learning the codebase structure and participating in my first code review session",
      },
      {
        id: "w1-4",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Lunch+Break",
        caption: "Lunch break conversations - building relationships with team members",
      },
    ],
  },
  {
    week: 2,
    title: "First Development Tasks",
    media: [
      {
        id: "w2-1",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Bug+Fix",
        caption: "Successfully fixed my first bug - a small but significant milestone!",
      },
      {
        id: "w2-2",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Pair+Programming",
        caption: "Pair programming session with my mentor - learning best practices",
      },
      {
        id: "w2-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Testing",
        caption: "Writing unit tests for the first time - understanding the importance of testing",
      },
      {
        id: "w2-4",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Documentation",
        caption: "Creating technical documentation for the features I'm working on",
      },
    ],
  },
  {
    week: 3,
    title: "Feature Development",
    media: [
      {
        id: "w3-1",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Feature+Planning",
        caption: "Planning my first major feature implementation with the product team",
      },
      {
        id: "w3-2",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Coding+Session",
        caption: "Deep focus coding session - implementing the core functionality",
      },
      {
        id: "w3-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Database+Work",
        caption: "Working with databases and learning about data modeling",
      },
      {
        id: "w3-4",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=API+Integration",
        caption: "Integrating with external APIs and handling data flow",
      },
    ],
  },
  {
    week: 4,
    title: "Mid-Point Review & Challenges",
    media: [
      {
        id: "w4-1",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Review+Meeting",
        caption: "Mid-internship review with my supervisor - discussing progress and goals",
      },
      {
        id: "w4-2",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Problem+Solving",
        caption: "Tackling a complex bug that took most of the day to solve",
      },
      {
        id: "w4-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Team+Lunch",
        caption: "Team lunch celebration for reaching project milestones",
      },
      {
        id: "w4-4",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Learning+Session",
        caption: "Attending a tech talk about industry best practices",
      },
    ],
  },
  {
    week: 5,
    title: "Project Integration & Testing",
    media: [
      {
        id: "w5-1",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Code+Integration",
        caption: "Integrating my feature with the main application - nerve-wracking but exciting!",
      },
      {
        id: "w5-2",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Testing+Phase",
        caption: "Comprehensive testing phase - ensuring everything works perfectly",
      },
      {
        id: "w5-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=User+Testing",
        caption: "Watching real users interact with my feature for the first time",
      },
      {
        id: "w5-4",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Performance+Optimization",
        caption: "Optimizing performance and fixing edge cases discovered during testing",
      },
    ],
  },
  {
    week: 6,
    title: "Final Presentation & Wrap-up",
    media: [
      {
        id: "w6-1",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Final+Presentation",
        caption: "Presenting my completed project to the entire development team",
      },
      {
        id: "w6-2",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Certificate",
        caption: "Receiving my internship completion certificate - mission accomplished!",
      },
      {
        id: "w6-3",
        type: "image",
        src: "/placeholder.svg?height=300&width=300&text=Team+Photo",
        caption: "Final team photo with all the amazing people I worked with",
      },
      {
        id: "w6-4",
        type: "video",
        src: "/placeholder-video.mp4",
        thumbnail: "/placeholder.svg?height=300&width=300&text=Farewell",
        caption: "Farewell messages and reflections on an incredible 6-week journey",
      },
    ],
  },
]

export function WeeklyGallery() {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const [visibleWeeks, setVisibleWeeks] = useState(3)

  const currentWeekData = weeklyData.find((week) => week.week === selectedWeek)

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Weekly Documentation</h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive gallery of my weekly progress, tasks accomplished, and project milestones
          </p>
        </div>

        {/* Week Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {Array.from({ length: 6 }, (_, i) => i + 1).map((week) => (
            <Button
              key={week}
              variant="outline"
              size="sm"
              onClick={() => setSelectedWeek(week)}
              className={`border-primary text-primary hover:bg-primary hover:text-white bg-transparent transition-all duration-200 ${
                week === selectedWeek ? "bg-primary text-white" : ""
              }`}
            >
              Week {week}
            </Button>
          ))}
        </div>

        {/* Selected Week Content */}
        {currentWeekData && (
          <div className="space-y-6 mb-16">
            <div className="flex items-center gap-3 justify-center">
              <Badge className="bg-secondary text-white">Week {currentWeekData.week}</Badge>
              <h3 className="text-2xl font-bold">{currentWeekData.title}</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentWeekData.media.map((item) => (
                <MediaCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* All Weeks Overview */}
        <div className="space-y-16">
          {weeklyData.slice(0, visibleWeeks).map((weekData) => (
            <div key={weekData.week} className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge className="bg-secondary text-white">Week {weekData.week}</Badge>
                <h3 className="text-2xl font-bold">{weekData.title}</h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {weekData.media.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleWeeks < 6 && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setVisibleWeeks((prev) => Math.min(prev + 3, 6))}
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              Load More Weeks
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function MediaCard({ item }: { item: MediaItem }) {
  if (item.type === "video") {
    return (
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden relative">
          <video
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            poster={item.thumbnail}
            muted
            onMouseEnter={(e) => e.currentTarget.play()}
            onMouseLeave={(e) => {
              e.currentTarget.pause()
              e.currentTarget.currentTime = 0
            }}
          >
            <source src={item.src} type="video/mp4" />
          </video>
          {/* Play Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-0 transition-opacity duration-300">
            <div className="bg-white/90 rounded-full p-3">
              <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
        {/* Hover Caption Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">{item.caption}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="aspect-square overflow-hidden">
        <Image
          src={item.src || "/placeholder.svg"}
          alt={item.caption}
          width={300}
          height={300}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      {/* Hover Caption Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
        <div className="p-4 text-white">
          <p className="text-sm font-medium">{item.caption}</p>
        </div>
      </div>
    </div>
  )
}
