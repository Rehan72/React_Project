

import { useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Badge } from "../ui/badge"
import { Slider } from "../ui/slider"
import { Checkbox } from "../ui/checkbox"
import { Search, MapPin, Star, Clock, Users, ArrowLeft, Heart, SlidersHorizontal, CheckCircle } from "lucide-react"
import { Link } from "react-router-dom";

const workers = [
  {
    id: 1,
    name: "Sarah Johnson",
    service: "Housekeeping",
    services: ["Housekeeping", "Organizing"],
    rating: 4.9,
    reviews: 127,
    hourlyRate: 25,
    dailyRate: 180,
    location: "Downtown",
    distance: "2.3 miles",
    availability: "Available today",
    experience: "5+ years",
    image: "/professional-woman-smiling.png",
    verified: true,
    description: "Professional housekeeper with 5+ years of experience. Specializes in deep cleaning and organization.",
    skills: ["Deep Cleaning", "Organization", "Laundry", "Kitchen Cleaning"],
  },
  {
    id: 2,
    name: "Mike Chen",
    service: "Driving",
    services: ["Driving", "Delivery"],
    rating: 4.8,
    reviews: 89,
    hourlyRate: 20,
    dailyRate: 150,
    location: "City Center",
    distance: "1.8 miles",
    availability: "Available now",
    experience: "3+ years",
    image: "/professional-man-with-car.jpg",
    verified: true,
    description: "Reliable driver with clean driving record. Available for personal transportation and deliveries.",
    skills: ["Personal Transport", "Delivery", "Airport Runs", "Errands"],
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    service: "Cooking",
    services: ["Cooking", "Meal Prep"],
    rating: 5.0,
    reviews: 156,
    hourlyRate: 35,
    dailyRate: 250,
    location: "Uptown",
    distance: "3.1 miles",
    availability: "Available tomorrow",
    experience: "7+ years",
    image: "/chef-woman-cooking.jpg",
    verified: true,
    description: "Professional chef specializing in healthy meal preparation and special dietary needs.",
    skills: ["Meal Prep", "Special Diets", "Catering", "Cooking Classes"],
  },
  {
    id: 4,
    name: "David Park",
    service: "Gardening",
    services: ["Gardening", "Landscaping"],
    rating: 4.7,
    reviews: 73,
    hourlyRate: 30,
    dailyRate: 220,
    location: "Suburbs",
    distance: "4.2 miles",
    availability: "Available this week",
    experience: "4+ years",
    image: "/placeholder.svg?height=400&width=400&text=David+P",
    verified: true,
    description: "Experienced gardener and landscaper. Specializes in garden maintenance and design.",
    skills: ["Garden Maintenance", "Landscaping", "Plant Care", "Lawn Care"],
  },
  {
    id: 5,
    name: "Lisa Thompson",
    service: "Babysitting",
    services: ["Babysitting", "Childcare"],
    rating: 4.9,
    reviews: 94,
    hourlyRate: 18,
    dailyRate: 130,
    location: "Downtown",
    distance: "1.5 miles",
    availability: "Available weekends",
    experience: "6+ years",
    image: "/placeholder.svg?height=400&width=400&text=Lisa+T",
    verified: true,
    description: "Certified childcare provider with CPR training. Great with kids of all ages.",
    skills: ["Infant Care", "Toddler Activities", "Homework Help", "CPR Certified"],
  },
  {
    id: 6,
    name: "Carlos Martinez",
    service: "Housekeeping",
    services: ["Housekeeping", "Window Cleaning"],
    rating: 4.6,
    reviews: 45,
    hourlyRate: 22,
    dailyRate: 160,
    location: "City Center",
    distance: "2.7 miles",
    availability: "Available today",
    experience: "2+ years",
    image: "/placeholder.svg?height=400&width=400&text=Carlos+M",
    verified: true,
    description: "Detail-oriented cleaner specializing in residential and office cleaning.",
    skills: ["Residential Cleaning", "Office Cleaning", "Window Cleaning", "Floor Care"],
  },
]

const serviceCategories = ["All Services", "Housekeeping", "Driving", "Cooking", "Babysitting", "Gardening"]

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedService, setSelectedService] = useState("All Services")
  const [priceRange, setPriceRange] = useState([15, 50])
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("rating")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.services.some((service) => service.toLowerCase().includes(searchQuery.toLowerCase())) ||
      worker.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesService = selectedService === "All Services" || worker.services.includes(selectedService)
    const matchesPrice = worker.hourlyRate >= priceRange[0] && worker.hourlyRate <= priceRange[1]

    return matchesSearch && matchesService && matchesPrice
  })

  const sortedWorkers = [...filteredWorkers].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating
      case "price-low":
        return a.hourlyRate - b.hourlyRate
      case "price-high":
        return b.hourlyRate - a.hourlyRate
      case "reviews":
        return b.reviews - a.reviews
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">HireDaily</span>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                asChild
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-transparent"
              >
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild className="btn-hover">
                <Link to="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Enhanced Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary" />
                <Input
                  placeholder="Search by name, service, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg border-2 focus:border-primary transition-colors rounded-xl"
                />
              </div>
            </div>

            {/* Enhanced Filters */}
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-full lg:w-48 h-12 rounded-xl border-2 focus:border-primary">
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent>
                {serviceCategories.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-48 h-12 rounded-xl border-2 focus:border-primary">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:w-auto h-12 px-6 rounded-xl border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              <SlidersHorizontal className="h-5 w-5 mr-2" />
              Filters
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <Card className="p-6 shadow-lg border-0 rounded-2xl bg-card/50 backdrop-blur-sm">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Price Range (per hour)</Label>
                  <div className="px-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={100}
                      min={10}
                      step={5}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Availability</Label>
                  <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any time</SelectItem>
                      <SelectItem value="today">Available today</SelectItem>
                      <SelectItem value="tomorrow">Available tomorrow</SelectItem>
                      <SelectItem value="week">This week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Other Filters</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="verified" />
                      <Label htmlFor="verified" className="text-sm">
                        Verified workers only
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="top-rated" />
                      <Label htmlFor="top-rated" className="text-sm">
                        4.5+ rating
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Results Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {sortedWorkers.length} Workers Available
            </h1>
            <p className="text-lg text-muted-foreground">Showing results for "{searchQuery || selectedService}"</p>
          </div>
        </div>

        {/* Enhanced Worker Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedWorkers.map((worker) => (
            <Card key={worker.id} className="card-hover group border-0 shadow-lg overflow-hidden rounded-2xl">
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <img
                      src={worker.image || "/placeholder.svg"}
                      alt={worker.name}
                      className="w-20 h-20 rounded-2xl object-cover ring-4 ring-primary/10"
                    />
                    {worker.verified && (
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle className="h-5 w-5 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{worker.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mb-3">
                          <Badge
                            variant="secondary"
                            className="text-sm px-3 py-1 bg-primary text-primary-foreground border-0"
                          >
                            {worker.service}
                          </Badge>
                          <span className="text-sm text-muted-foreground font-medium">{worker.experience}</span>
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary/10 hover:text-primary rounded-xl"
                      >
                        <Heart className="h-5 w-5" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="text-lg font-semibold">{worker.rating}</span>
                        <span className="text-muted-foreground">({worker.reviews})</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{worker.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {worker.skills.slice(0, 3).map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-xs px-2 py-1 rounded-lg border-primary/30 text-foreground bg-muted"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {worker.skills.length > 3 && (
                    <Badge
                      variant="outline"
                      className="text-xs px-2 py-1 rounded-lg border-primary/30 text-foreground bg-muted"
                    >
                      +{worker.skills.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {worker.location} • {worker.distance}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{worker.availability}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-foreground">${worker.hourlyRate}</span>
                      <span className="text-muted-foreground">/hour</span>
                    </div>
                    <div className="text-sm text-muted-foreground">${worker.dailyRate}/day</div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="rounded-xl hover:bg-primary/10 hover:text-primary hover:border-primary transition-all duration-200 bg-transparent"
                    >
                      <Link to={`/worker/${worker.id}`}>View Profile</Link>
                    </Button>
                    <Button size="sm" asChild className="btn-hover rounded-xl">
                      <Link to={`/book/${worker.id}`}>Book Now</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced No Results */}
        {sortedWorkers.length === 0 && (
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Search className="h-16 w-16 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">No workers found</h3>
            <p className="text-muted-foreground mb-8 text-lg">Try adjusting your search criteria or filters</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedService("All Services")
                setPriceRange([15, 50])
              }}
              className="btn-hover px-8 py-3 text-lg rounded-xl"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
