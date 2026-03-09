"use client"

import React from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeSelector } from "./ThemeSelector"
import { Button } from "./ui/button"
import { User, Bell, Search } from "lucide-react"

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        {/* Left side: Sidebar trigger and branding */}
        <div className="flex items-center gap-4">
          {/* Mobile sidebar trigger */}
          <SidebarTrigger className="md:hidden" />

          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="text-sm font-bold">A</span>
            </div>
            <h1 className="text-lg font-semibold hidden sm:block">Acme Inc</h1>
          </div>
        </div>

        {/* Center: Search or other content */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {/* Right side: Actions and theme selector */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Bell className="h-4 w-4" />
          </Button>

          {/* Theme Selector - properly aligned */}
          <div className="flex items-center">
            <ThemeSelector variant="header" />
          </div>

          {/* User menu */}
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header
