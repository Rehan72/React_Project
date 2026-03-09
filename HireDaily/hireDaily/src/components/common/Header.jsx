import { Bell, Settings, Users } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";


function Header() {
   // Mock user data - in real app this would come from authentication
const currentUser = {
  id: 1,
  name: "Rehan Haque",
  email: "john@example.com",
  role: "customer", // or "worker"
  avatar: "/placeholder.svg?height=100&width=100&text=JD",
}
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="ml-4px mr-4px mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold text-foreground">HireDaily</span>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-primary/10 hover:text-primary rounded-xl transition-all duration-200"
              >
                <Bell className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-primary/10 hover:text-primary rounded-xl transition-all duration-200"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Avatar className="ring-4 ring-primary/10">
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {currentUser.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

  )
  
  ;
}

export default Header;
