import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  Users,
  FileText,
  BarChart3,
  Bell,
  HelpCircle,
  Plus,
  Star,
  Download,
  Upload,
  Trash2,
  Folder,
  Zap,
  ChevronDown,
  Crown
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
} from "@/components/ui/sidebar"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { ThemeSelector } from "./ThemeSelector"

// Menu items with categories for better organization
const navigationItems = [
  {
    category: "Main",
    items: [
      {
        title: "Dashboard",
        url: "#",
        icon: Home,
        isActive: true,
        badge: null,
      },
      {
        title: "Inbox",
        url: "#",
        icon: Inbox,
        isActive: false,
        badge: "3",
        isNew: false,
      },
      {
        title: "Calendar",
        url: "#",
        icon: Calendar,
        isActive: false,
        badge: null,
        isNew: true,
      },
    ]
  },
  {
    category: "Analytics",
    items: [
      {
        title: "Search",
        url: "#",
        icon: Search,
        isActive: false,
        badge: null,
      },
      {
        title: "Reports",
        url: "#",
        icon: BarChart3,
        isActive: false,
        badge: "New",
        isNew: true,
      },
      {
        title: "Documents",
        url: "#",
        icon: FileText,
        isActive: false,
        badge: "12",
      },
    ]
  },
  {
    category: "Workspace",
    items: [
      {
        title: "Team",
        url: "#",
        icon: Users,
        isActive: false,
        badge: null,
      },
      {
        title: "Projects",
        url: "#",
        icon: Folder,
        isActive: false,
        badge: "5",
      },
      {
        title: "Settings",
        url: "#",
        icon: Settings,
        isActive: false,
        badge: null,
      },
      {
        title: "Notifications",
        url: "#",
        icon: Bell,
        isActive: false,
        badge: "12+",
      },
    ]
  }
]

const quickActions = [
  { title: "New Project", icon: Plus, color: "text-blue-500" },
  { title: "Export Data", icon: Download, color: "text-green-500" },
  { title: "Quick Upload", icon: Upload, color: "text-purple-500" },
  { title: "Clean Up", icon: Trash2, color: "text-red-500" },
]

const recentProjects = [
  { name: "Website Redesign", progress: 75, color: "bg-blue-500" },
  { name: "Mobile App", progress: 45, color: "bg-green-500" },
  { name: "Q4 Report", progress: 90, color: "bg-purple-500" },
]

export function AppSidebar() {
  const [isUpgradeVisible, setIsUpgradeVisible] = useState(true)

  return (
    <Sidebar className="border-r-0 bg-gradient-to-b from-background to-background/95 backdrop-blur-sm">
      <SidebarHeader className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-lg tracking-tight truncate">Acme Inc</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="truncate">Professional Workspace</span>
              <Badge variant="secondary" className="ml-1 text-xs px-1.5 py-0 h-4">
                PRO
              </Badge>
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 flex-1 overflow-y-auto">
        {/* Search Bar with Advanced Options */}
        <div className="relative mb-6 mx-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects, files, people..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-muted/30 border border-border/50 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary/50 focus:bg-background transition-all duration-200"
          />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-7 w-7">
            <ChevronDown className="h-3 w-3" />
          </Button>
        </div>

        {/* Upgrade Banner */}
        {isUpgradeVisible && (
          <div className="mb-6 mx-2 p-3 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 rounded-xl relative">
            <button 
              onClick={() => setIsUpgradeVisible(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="sr-only">Close</span>
              <span className="text-xs">×</span>
            </button>
            <div className="flex items-start gap-2">
              <Crown className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground">Upgrade to Pro</p>
                <p className="text-xs text-muted-foreground mt-0.5">Get access to all features</p>
                <Button size="sm" className="w-full mt-2 text-xs h-7 bg-purple-500 hover:bg-purple-600">
                  Upgrade Now
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {/* <SidebarGroup className="mb-6">
          <SidebarGroupLabel className="flex items-center justify-between text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-3">
            <span>Quick Actions</span>
            <Zap className="h-3 w-3" />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="grid grid-cols-2 gap-2 px-2">
              {quickActions.map((action) => (
                <Button
                  key={action.title}
                  variant="outline"
                  size="sm"
                  className="h-16 flex-col gap-1.5 text-xs font-normal hover:bg-muted/50 hover:border-primary/20 transition-all duration-200"
                >
                  <action.icon className={`h-4 w-4 ${action.color}`} />
                  <span className="text-xs leading-tight">{action.title}</span>
                </Button>
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup> */}

        {/* Navigation Groups */}
        {navigationItems.map((group) => (
          <SidebarGroup key={group.category} className="mb-6">
            <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-2">
              {group.category}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      isActive={item.isActive}
                      className={`group relative transition-all duration-200 rounded-xl ${
                        item.isActive 
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                          : 'hover:bg-muted/80 hover:text-foreground hover:shadow-md'
                      }`}
                    >
                      <a href={item.url} className="flex items-center gap-3 px-3 py-2.5">
                        <div className={`relative ${item.isActive ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                          <item.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                          {item.isNew && (
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-background" />
                          )}
                        </div>
                        <span className="font-medium text-sm flex-1">{item.title}</span>
                        
                        {/* Badge */}
                        {item.badge && (
                          <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
                            item.isActive
                              ? 'bg-primary-foreground/20 text-primary-foreground'
                              : 'bg-primary/10 text-primary font-medium'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        <SidebarSeparator className="my-6" />

        {/* Recent Projects Progress */}
        {/* <SidebarGroup className="mb-6">
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-3">
            Recent Projects
          </SidebarGroupLabel>
          <SidebarGroupContent className="space-y-3 px-2">
            {recentProjects.map((project) => (
              <div key={project.name} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium truncate">{project.name}</span>
                  <span className="text-muted-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-1.5" />
              </div>
            ))}
          </SidebarGroupContent>
        </SidebarGroup> */}

        {/* Theme Selector */}
        {/* <div className="px-2 mb-6">
          <div className="p-3 bg-muted/30 rounded-lg">
            <ThemeSelector variant="sidebar" />
          </div>
        </div> */}
      </SidebarContent>

      {/* User Profile & Support Footer */}
      <SidebarFooter className="p-4 border-t bg-muted/20">
        <div className="space-y-3">
          {/* User Profile */}
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <Avatar className="h-8 w-8 border">
              <AvatarImage src="/avatar.png" alt="User" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">UN</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">User Name</p>
              <p className="text-xs text-muted-foreground truncate">user@example.com</p>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <ChevronDown className="h-3 w-3" />
            </Button>
          </div>

          {/* Support & Help */}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton 
                asChild
                className="group transition-all duration-200 rounded-lg hover:bg-muted/80"
              >
                <a href="#" className="flex items-center gap-3 px-2 py-2">
                  <HelpCircle className="h-4 w-4 text-muted-foreground transition-transform group-hover:scale-110" />
                  <span className="font-medium text-sm text-muted-foreground group-hover:text-foreground">
                    Help & Support
                  </span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}