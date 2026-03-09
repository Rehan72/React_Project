import { Bell, CreditCard, Eye, Lock, Settings, Users } from 'lucide-react'
import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card"
import { ScrollArea } from "../../components/ui/scroll-area"
import { Switch } from "../../components/ui/switch"

const mockData = {
   name: "Jane Doe",
   email: "jane.doe@example.com",
   avatar: "/placeholder.svg?height=80&width=80",
   familyMembers: [
     { id: "1", name: "John Doe", role: "Spouse", avatar: "/placeholder.svg?height=40&width=40" },
     { id: "2", name: "Jimmy Doe", role: "Child", avatar: "/placeholder.svg?height=40&width=40" },
     { id: "3", name: "Jenny Doe", role: "Child", avatar: "/placeholder.svg?height=40&width=40" },
   ],
   recentActivity: [
     { id: "1", description: "Approved Jimmy's purchase request", timestamp: "2 hours ago" },
     { id: "2", description: "Updated Jenny's spending limit", timestamp: "Yesterday" },
     { id: "3", description: "Reviewed family budget", timestamp: "3 days ago" },
     { id: "4", description: "Added new savings goal", timestamp: "1 week ago" },
   ],
 }


 function ParentProfile() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
const {name, email, avatar, familyMembers, recentActivity}={...mockData}
  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{name?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{name}</CardTitle>
            <CardDescription>{email}</CardDescription>
            <Badge variant="secondary" className="mt-2">Parent</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Family Members</h3>
          <div className="flex flex-wrap gap-2">
            {familyMembers?.map((member) => (
              <Badge key={member.id} variant="outline" className="text-sm">
                {member.name} ({member.role})
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-lg font-semibold">Parental Controls</h3>
          <div className="flex items-center space-x-2">
            <Switch
              id="notifications"
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
            />
            <label htmlFor="notifications">Enable Notifications</label>
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-lg font-semibold">Recent Activity</h3>
          <ScrollArea className="h-[200px] w-full rounded-md border p-4">
            {recentActivity?.map((activity) => (
              <div key={activity.id} className="mb-4 last:mb-0">
                <p className="text-sm">{activity.description}</p>
                <p className="text-xs text-gray-500">{activity.timestamp}</p>
              </div>
            ))}
          </ScrollArea>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" size="icon">
          <Settings className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <CreditCard className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Users className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Eye className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Lock className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Bell className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ParentProfile