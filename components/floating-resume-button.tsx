"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function FloatingResumeButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <a
      href="/Modern-Resume_RosaryGarcia.pdf"
      download="Resume_RosaryGarcia.pdf"
      className="fixed bottom-6 right-6 z-40 transition-opacity duration-500 animate-fade-in"
    >
      <Button
        className="bg-secondary hover:bg-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-full px-6 py-3"
        size="lg"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        Resume
      </Button>
    </a>
  )
}
