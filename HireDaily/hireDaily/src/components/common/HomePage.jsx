import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { Input } from "../ui/input"
import {
  Search,
  MapPin,
  Star,
  Clock,
  Users,
  Home,
  Car,
  ChefHat,
  Baby,
  Flower,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { Link } from "react-router-dom";

const serviceCategories = [
  { name: "Housekeeping", icon: Home, color: "bg-green-50 text-green-700 hover:bg-green-100" },
  { name: "Driving", icon: Car, color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
  { name: "Cooking", icon: ChefHat, color: "bg-orange-50 text-orange-700 hover:bg-orange-100" },
  { name: "Babysitting", icon: Baby, color: "bg-pink-50 text-pink-700 hover:bg-pink-100" },
  { name: "Gardening", icon: Flower, color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
]

const featuredWorkers = [
  {
    id: 1,
    name: "Sarah Johnson",
    service: "Housekeeping",
    rating: 4.9,
    reviews: 127,
    hourlyRate: 25,
    location: "Downtown",
    availability: "Available today",
    image: "/professional-woman-smiling.png",
  },
  {
    id: 2,
    name: "Mike Chen",
    service: "Driving",
    rating: 4.8,
    reviews: 89,
    hourlyRate: 20,
    location: "City Center",
    availability: "Available now",
    image: "/professional-man-with-car.jpg",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    service: "Cooking",
    rating: 5.0,
    reviews: 156,
    hourlyRate: 35,
    location: "Uptown",
    availability: "Available tomorrow",
    image: "/chef-woman-cooking.jpg",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">HireDaily</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/browse" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Browse Workers
              </Link>
              <Link
                to="/how-it-works"
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                How it Works
              </Link>
              <Link
                to="/become-worker"
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Become a Worker
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                asChild
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-transparent"
              >
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild className="btn-hover shadow-lg">
                <Link to="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-50 via-background to-lime-50">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-8 text-balance leading-tight">
              Find Local Help for
              <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}
                Daily Tasks
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
              Connect with trusted local professionals for housekeeping, driving, cooking, babysitting, and more. Book
              by the hour or day with instant confirmation.
            </p>

            {/* Enhanced Search Bar */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="flex flex-col md:flex-row gap-3 p-3 bg-card rounded-2xl border shadow-xl backdrop-blur-sm">
                <div className="flex-1 flex items-center gap-3 px-4">
                  <Search className="h-5 w-5 text-primary" />
                  <Input
                    placeholder="What service do you need?"
                    className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-lg placeholder:text-muted-foreground/70"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 border-l border-border/50">
                  <MapPin className="h-5 w-5 text-primary" />
                  <Input
                    placeholder="Your location"
                    className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 w-full md:w-40 text-lg placeholder:text-muted-foreground/70"
                  />
                </div>
                <Button size="lg" className="btn-hover text-lg px-8 py-3 rounded-xl">
                  Search Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Background Checked</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Insured & Bonded</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Popular Services</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our most requested services, all provided by verified professionals
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {serviceCategories.map((category) => (
              <Card key={category.name} className="card-hover cursor-pointer group border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-20 h-20 rounded-2xl ${category.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300`}
                  >
                    <category.icon className="h-10 w-10" />
                  </div>
                  <h4 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Workers */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Top-Rated Workers</h3>
              <p className="text-xl text-muted-foreground">Meet our highest-rated professionals</p>
            </div>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 mt-6 md:mt-0 bg-transparent"
            >
              <Link to="/browse">
                View All Workers
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWorkers.map((worker) => (
              <Card key={worker.id} className="card-hover group border-0 shadow-lg overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <img
                        src={worker.image || "/placeholder.svg"}
                        alt={worker.name}
                        className="w-20 h-20 rounded-2xl object-cover ring-4 ring-primary/10"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle className="h-5 w-5 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{worker.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mb-3">
                        <Badge
                          variant="secondary"
                          className="text-sm px-3 py-1 bg-primary text-primary-foreground border-0"
                        >
                          {worker.service}
                        </Badge>
                      </CardDescription>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          <span className="text-lg font-semibold">{worker.rating}</span>
                          <span className="text-muted-foreground">({worker.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{worker.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{worker.availability}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-foreground">${worker.hourlyRate}</span>
                      <span className="text-muted-foreground">/hour</span>
                    </div>
                    <Button asChild className="btn-hover">
                      <Link to={`/book/${worker.id}`}>Book Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">How It Works</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Get help in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: 1,
                title: "Search & Browse",
                description:
                  "Find local workers by service type, location, and availability. Read reviews and compare rates.",
              },
              {
                step: 2,
                title: "Book & Schedule",
                description:
                  "Select your preferred worker, choose date and time, and confirm your booking with instant confirmation.",
              },
              {
                step: 3,
                title: "Get Help & Review",
                description: "Your worker arrives on time to complete the task. Pay securely and leave a review.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center group">
                <div className="w-20 h-20 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {item.step}
                </div>
                <h4 className="text-2xl font-semibold mb-4 text-foreground">{item.title}</h4>
                <p className="text-muted-foreground text-pretty leading-relaxed text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">HireDaily</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Connecting you with trusted local professionals for all your daily needs.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-3 text-foreground">For Customers</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/browse" className="hover:text-foreground">
                    Browse Workers
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-foreground">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/safety" className="hover:text-foreground">
                    Safety
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3 text-foreground">For Workers</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/become-worker" className="hover:text-foreground">
                    Become a Worker
                  </Link>
                </li>
                <li>
                  <Link to="/worker-resources" className="hover:text-foreground">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link to="/worker-support" className="hover:text-foreground">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3 text-foreground">Company</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/about" className="hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 HireDaily. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
