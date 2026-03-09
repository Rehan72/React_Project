import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from './components/ui/button'

export default function App() {
 const [isDark, setIsDark] = useState(false);

 return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Navigation */}
        <nav className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h5 className="m-0 text-primary font-semibold">YourBrand</h5>
              </div>
              <div className="flex items-center gap-8">
                <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition">Home</a>
                <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition">Features</a>
                <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition">Pricing</a>
                <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition">About</a>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                  Get Started
                </button>
                <button 
                  onClick={() => setIsDark(!isDark)}
                  className="bg-transparent text-primary border-2 border-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary transition"
                >
                  {isDark ? '☀️' : '🌙'} Toggle
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="mb-6">Build Something Amazing Today</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-muted-foreground">
              Transform your ideas into reality with our powerful platform. Simple, efficient, and designed for professionals.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                Start Free Trial
              </button>
              <button className="bg-transparent text-primary border-2 border-primary px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition">
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-green-50 dark:bg-green-900/20 border border-success text-green-800 dark:text-green-200 p-4 rounded-lg mb-4">
              <strong className="font-semibold">Success!</strong> Your account has been created successfully.
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-warning text-yellow-800 dark:text-yellow-200 p-4 rounded-lg mb-4">
              <strong className="font-semibold">Warning!</strong> Your trial expires in 3 days. Upgrade to continue.
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 border border-destructive text-red-800 dark:text-red-200 p-4 rounded-lg">
              <strong className="font-semibold">Error!</strong> Unable to process payment. Please try again.
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="mb-4">Powerful Features</h2>
              <p className="text-lg text-muted-foreground">Everything you need to succeed in one platform</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-secondary rounded-lg mb-4 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <h4 className="mb-3">Lightning Fast</h4>
                <p className="text-muted-foreground">Optimized performance ensures your work flows smoothly without any delays or interruptions.</p>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-secondary rounded-lg mb-4 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <h4 className="mb-3">Secure & Private</h4>
                <p className="text-muted-foreground">Enterprise-grade security protects your data with encryption and regular backups.</p>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-secondary rounded-lg mb-4 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
                  </svg>
                </div>
                <h4 className="mb-3">Fully Customizable</h4>
                <p className="text-muted-foreground">Tailor every aspect to match your workflow and business requirements perfectly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Typography Showcase */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8">Typography Showcase</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="mb-2">Heading 3 - 30px</h3>
                <h4 className="mb-2">Heading 4 - 24px</h4>
                <h5 className="mb-2">Heading 5 - 20px</h5>
                <h6 className="mb-2">Heading 6 - 18px</h6>
                <p className="mb-2">Body text - 16px with proper line height for optimal readability across all devices.</p>
                <small className="text-muted-foreground">Small text - 14px for captions and labels</small>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h5 className="mb-4">Button Variations</h5>
                <div className="flex flex-col gap-3">
                  <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                    Primary Button
                  </button>
                  <button className="bg-transparent text-primary border-2 border-primary px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition">
                    Secondary Button
                  </button>
                  <button className="bg-success text-success-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                    Success Button
                  </button>
                  <button className="bg-destructive text-destructive-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                    Destructive Button
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-card border border-border rounded-xl p-8">
                <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                <p className="text-muted-foreground">Active Users</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-8">
                <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
                <p className="text-muted-foreground">Uptime</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-8">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 text-muted-foreground">
              Join thousands of professionals who trust our platform for their business needs.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-sm">
                Create Account
              </button>
              <button className="bg-transparent text-primary border-2 border-primary px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition">
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h6 className="mb-4 text-primary">YourBrand</h6>
                <p className="text-sm text-muted-foreground">Building amazing experiences for modern businesses.</p>
              </div>
              <div>
                <h6 className="mb-4 text-sm">Product</h6>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition">Features</a></li>
                  <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-primary transition">Security</a></li>
                </ul>
              </div>
              <div>
                <h6 className="mb-4 text-sm">Company</h6>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition">About</a></li>
                  <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                  <li><a href="#" className="hover:text-primary transition">Careers</a></li>
                </ul>
              </div>
              <div>
                <h6 className="mb-4 text-sm">Support</h6>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition">Help Center</a></li>
                  <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                  <li><a href="#" className="hover:text-primary transition">Status</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
              <p>© 2024 YourBrand. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}