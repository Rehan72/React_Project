import { Briefcase, CalendarIcon, Clock, CreditCard, DollarSign, Heart, MapPin, Settings, User, Users } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select"
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs"
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";

function Dashboard() {
   //   const [selectedDate, setSelectedDate] = useState(new Date())
  const [isAvailable, setIsAvailable] = useState(true)
  const [userRole, setUserRole] = useState()
  // Mock user data - in real app this would come from authentication
const currentUser = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  role: "customer", // or "worker"
  avatar: "/placeholder.svg?height=100&width=100&text=JD",
  memberSince: "January 2024",
}
  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming":
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

// Mock booking data
const customerBookings = [
  {
    id: 1,
    worker: {
      name: "Sarah Johnson",
      service: "Housekeeping",
      image: "/professional-woman-smiling.png",
      rating: 4.9,
    },
    date: "2024-01-20",
    time: "10:00 AM",
    duration: 3,
    status: "upcoming",
    total: 82.5,
    address: "123 Main St, Downtown",
  },
  {
    id: 2,
    worker: {
      name: "Mike Chen",
      service: "Driving",
      image: "/professional-man-with-car.jpg",
      rating: 4.8,
    },
    date: "2024-01-18",
    time: "2:00 PM",
    duration: 2,
    status: "completed",
    total: 55.0,
    address: "456 Oak Ave, City Center",
  },
  {
    id: 3,
    worker: {
      name: "Emma Rodriguez",
      service: "Cooking",
      image: "/chef-woman-cooking.jpg",
      rating: 5.0,
    },
    date: "2024-01-15",
    time: "6:00 PM",
    duration: 4,
    status: "completed",
    total: 154.0,
    address: "789 Pine St, Uptown",
  },
]

const favoriteWorkers = [
  {
    id: 1,
    name: "Sarah Johnson",
    service: "Housekeeping",
    rating: 4.9,
    reviews: 127,
    hourlyRate: 25,
    image: "/professional-woman-smiling.png",
    availability: "Available today",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    service: "Cooking",
    rating: 5.0,
    reviews: 156,
    hourlyRate: 35,
    image: "/chef-woman-cooking.jpg",
    availability: "Available tomorrow",
  },
]

// Mock worker data
const workerBookings = [
  {
    id: 1,
    customer: {
      name: "Jennifer M.",
      avatar: "/placeholder.svg?height=40&width=40&text=JM",
    },
    service: "Housekeeping",
    date: "2024-01-22",
    time: "9:00 AM",
    duration: 4,
    status: "pending",
    total: 110.0,
    address: "321 Elm St, Downtown",
  },
  {
    id: 2,
    customer: {
      name: "Robert K.",
      avatar: "/placeholder.svg?height=40&width=40&text=RK",
    },
    service: "Housekeeping",
    date: "2024-01-20",
    time: "2:00 PM",
    duration: 3,
    status: "confirmed",
    total: 82.5,
    address: "654 Maple Dr, Suburbs",
  },
]
  return (
   <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Enhanced Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
              <CardHeader className="text-center bg-gradient-to-br from-primary/5 to-secondary/5 pb-6">
                <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-primary/20">
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground font-bold">
                    {currentUser.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">{currentUser.name}</CardTitle>
                <CardDescription className="text-base">Member since {currentUser.memberSince}</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-2">
                  {[
                    { icon: User, label: "Profile" },
                    { icon: Briefcase, label: "Bookings" },
                    { icon: Heart, label: "Favorites" },
                    { icon: CreditCard, label: "Payments" },
                    { icon: Settings, label: "Settings" },
                  ].map((item) => (
                    <Button
                      key={item.label}
                      variant="ghost"
                      className="w-full justify-start h-12 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-200 text-base"
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </Button>
                  ))}
                </div>

                {/* Enhanced Role Switcher */}
                <div className="mt-8 pt-6 border-t">
                  <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Demo Mode
                  </Label>
                  <Select value={userRole} onValueChange={(value) => setUserRole( value)}>
                    <SelectTrigger className="mt-3 h-12 rounded-xl border-2 focus:border-primary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Customer View</SelectItem>
                      <SelectItem value="worker">Worker View</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Main Content */}
          <div className="lg:col-span-3">
            {userRole === "customer" ? (
              <div className="space-y-8">
                {/* Enhanced Welcome Section */}
                <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 rounded-2xl p-8">
                  <h1 className="text-4xl font-bold text-foreground mb-3">Welcome back, {currentUser.name}!</h1>
                  <p className="text-xl text-muted-foreground">Manage your bookings and discover new services</p>
                </div>

                {/* Enhanced Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: CalendarIcon,
                      value: "3",
                      label: "Total Bookings",
                      color: "bg-blue-500",
                      bgColor: "bg-blue-50",
                    },
                    {
                      icon: DollarSign,
                      value: "$291.50",
                      label: "Total Spent",
                      color: "bg-green-500",
                      bgColor: "bg-green-50",
                    },
                    {
                      icon: Heart,
                      value: favoriteWorkers.length.toString(),
                      label: "Favorite Workers",
                      color: "bg-purple-500",
                      bgColor: "bg-purple-50",
                    },
                  ].map((stat, index) => (
                    <Card key={index} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                            <stat.icon className={`h-8 w-8 ${stat.color.replace("bg-", "text-")}`} />
                          </div>
                          <div>
                            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-muted-foreground font-medium">{stat.label}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Enhanced Tabs */}
                <Tabs defaultValue="bookings" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 h-14 bg-muted/50 rounded-2xl p-2">
                    <TabsTrigger value="bookings" className="rounded-xl text-base font-medium">
                      My Bookings
                    </TabsTrigger>
                    <TabsTrigger value="favorites" className="rounded-xl text-base font-medium">
                      Favorite Workers
                    </TabsTrigger>
                    <TabsTrigger value="payments" className="rounded-xl text-base font-medium">
                      Payment History
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="bookings" className="space-y-6 mt-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <h3 className="text-2xl font-semibold">Your Bookings</h3>
                      <Button asChild className="btn-hover rounded-xl px-6">
                        <Link to="/browse">Book New Service</Link>
                      </Button>
                    </div>

                    {customerBookings.map((booking) => (
                      <Card key={booking.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <img
                              src={booking.worker.image || "/placeholder.svg"}
                              alt={booking.worker.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="font-semibold text-lg">{booking.worker.name}</h4>
                                  <p className="text-muted-foreground">{booking.worker.service}</p>
                                </div>
                                <Badge className={getStatusColor(booking.status)}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </Badge>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div className="flex items-center gap-2 text-sm">
                                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                                  {new Date(booking.date).toLocaleDateString()} at {booking.time}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  {booking.duration} hours
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  {booking.address}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <DollarSign className="h-4 w-4 text-muted-foreground" />${booking.total}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                {booking.status === "upcoming" && (
                                  <>
                                    <Button variant="outline" size="sm">
                                      Reschedule
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      Cancel
                                    </Button>
                                  </>
                                )}
                                {booking.status === "completed" && (
                                  <Button asChild size="sm">
                                    <Link to={`/review/${booking.id}`}>Leave Review</Link>
                                  </Button>
                                )}
                                <Button variant="outline" size="sm">
                                  Contact Worker
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="favorites" className="space-y-4">
                    <h3 className="text-xl font-semibold">Your Favorite Workers</h3>
                    {favoriteWorkers.map((worker) => (
                      <Card key={worker.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <img
                              src={worker.image || "/placeholder.svg"}
                              alt={worker.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg">{worker.name}</h4>
                              <p className="text-muted-foreground">{worker.service}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-1">
                                  <span className="text-yellow-500">★</span>
                                  <span className="font-medium">{worker.rating}</span>
                                  <span className="text-muted-foreground">({worker.reviews} reviews)</span>
                                </div>
                                <span className="text-sm text-muted-foreground">${worker.hourlyRate}/hour</span>
                              </div>
                              <p className="text-sm text-green-600 mt-1">{worker.availability}</p>
                            </div>
                            <div className="flex gap-2">
                              <Button asChild>
                                <Link to={`/book/${worker.id}`}>Book Now</Link>
                              </Button>
                              <Button variant="outline">
                                <Heart className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="payments" className="space-y-4">
                    <h3 className="text-xl font-semibold">Payment History</h3>
                    {customerBookings
                      .filter((booking) => booking.status === "completed")
                      .map((booking) => (
                        <Card key={booking.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold">
                                  {booking.worker.name} - {booking.worker.service}
                                </h4>
                                <p className="text-muted-foreground text-sm">
                                  {new Date(booking.date).toLocaleDateString()} • {booking.duration} hours
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">${booking.total}</p>
                                <p className="text-sm text-green-600">Paid</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              // Enhanced Worker Dashboard
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 rounded-2xl p-8">
                  <h1 className="text-4xl font-bold text-foreground mb-3">Worker Dashboard</h1>
                  <p className="text-xl text-muted-foreground">Manage your jobs and grow your business</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                          <Briefcase className="h-8 w-8 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-foreground">2</p>
                          <p className="text-muted-foreground font-medium">Active Jobs</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center">
                          <DollarSign className="h-8 w-8 text-green-500" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-foreground">$192.50</p>
                          <p className="text-muted-foreground font-medium">This Week</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center">
                          <Users className="h-8 w-8 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-foreground">4.9</p>
                          <p className="text-muted-foreground font-medium">Average Rating</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Tabs defaultValue="jobs" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 h-14 bg-muted/50 rounded-2xl p-2">
                    <TabsTrigger value="jobs" className="rounded-xl text-base font-medium">
                      Job Requests
                    </TabsTrigger>
                    <TabsTrigger value="availability" className="rounded-xl text-base font-medium">
                      Availability
                    </TabsTrigger>
                    <TabsTrigger value="earnings" className="rounded-xl text-base font-medium">
                      Earnings
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="jobs" className="space-y-6 mt-8">
                    <h3 className="text-xl font-semibold">Job Requests</h3>
                    {workerBookings.map((booking) => (
                      <Card key={booking.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <Avatar>
                              <AvatarFallback>
                                {booking.customer.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="font-semibold text-lg">{booking.customer.name}</h4>
                                  <p className="text-muted-foreground">{booking.service}</p>
                                </div>
                                <Badge className={getStatusColor(booking.status)}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </Badge>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div className="flex items-center gap-2 text-sm">
                                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                                  {new Date(booking.date).toLocaleDateString()} at {booking.time}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  {booking.duration} hours
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  {booking.address}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <DollarSign className="h-4 w-4 text-muted-foreground" />${booking.total}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                {booking.status === "pending" && (
                                  <>
                                    <Button size="sm">Accept</Button>
                                    <Button variant="outline" size="sm">
                                      Decline
                                    </Button>
                                  </>
                                )}
                                <Button variant="outline" size="sm">
                                  Contact Customer
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="availability" className="space-y-4 mt-8">
                    <h3 className="text-xl font-semibold">Manage Availability</h3>
                    <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="availability-toggle">Available for new bookings</Label>
                            <Button
                              variant={isAvailable ? "default" : "outline"}
                              size="sm"
                              onClick={() => setIsAvailable(!isAvailable)}
                              className="rounded-xl"
                            >
                              {isAvailable ? "Available" : "Unavailable"}
                            </Button>
                          </div>
                          <div>
                            <Label>Working Hours</Label>
                            <div className="grid grid-cols-2 gap-4 mt-2">
                              <Select defaultValue="9">
                                <SelectTrigger className="rounded-xl">
                                  <SelectValue placeholder="Start time" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="6">6:00 AM</SelectItem>
                                  <SelectItem value="7">7:00 AM</SelectItem>
                                  <SelectItem value="8">8:00 AM</SelectItem>
                                  <SelectItem value="9">9:00 AM</SelectItem>
                                  <SelectItem value="10">10:00 AM</SelectItem>
                                </SelectContent>
                              </Select>
                              <Select defaultValue="17">
                                <SelectTrigger className="rounded-xl">
                                  <SelectValue placeholder="End time" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="15">3:00 PM</SelectItem>
                                  <SelectItem value="16">4:00 PM</SelectItem>
                                  <SelectItem value="17">5:00 PM</SelectItem>
                                  <SelectItem value="18">6:00 PM</SelectItem>
                                  <SelectItem value="19">7:00 PM</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="earnings" className="space-y-4 mt-8">
                    <h3 className="text-xl font-semibold">Earnings Overview</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader>
                          <CardTitle>This Week</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold text-green-600">$192.50</p>
                          <p className="text-sm text-muted-foreground">2 completed jobs</p>
                        </CardContent>
                      </Card>
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader>
                          <CardTitle>This Month</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold text-green-600">$847.25</p>
                          <p className="text-sm text-muted-foreground">12 completed jobs</p>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      </div>
   </div>
  )
}

export default Dashboard;
