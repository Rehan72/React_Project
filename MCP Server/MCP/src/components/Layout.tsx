"use client"

import React from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Header from "./Header"
import Footer from "./Footer"

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        {/* Sidebar - Hidden on mobile, visible on desktop */}
        <div className="hidden md:block">
          <AppSidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col w-full">
          {/* Header with sidebar trigger */}
          <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
            <div className="flex items-center justify-between h-14 px-4 md:px-6">
              <div className="flex items-center gap-4">
                {/* Mobile sidebar trigger */}
                <SidebarTrigger className="md:hidden" />
                {/* Desktop sidebar trigger */}
                <SidebarTrigger className="hidden md:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors" />
              </div>
              
              {/* Header content */}
              <div className="flex-1">
                <Header />
              </div>
            </div>
          </header>

          {/* Main content with proper spacing */}
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto w-full">
              {children}
            </div>
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  )
}

export default Layout