import React from "react";
import { Heart, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com', color: 'hover:bg-gray-800/30' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com', color: 'hover:bg-blue-400/30' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', color: 'hover:bg-blue-600/30' },
    { name: 'Email', icon: Mail, url: 'mailto:contact@example.com', color: 'hover:bg-red-400/30' },
  ];

  return (
    <footer className="mt-8 backdrop-blur-xl bg-white/15 dark:bg-gray-900/25 border-t border-white/40 dark:border-gray-700/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left side - Brand & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <Heart className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © {currentYear} <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dashboard Pro</span>. All rights reserved.
              </p>
              <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-500">
                <Link 
                  to="/privacy" 
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy
                </Link>
                <span>•</span>
                <Link 
                  to="/terms" 
                  className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  Terms
                </Link>
                <span>•</span>
                <Link 
                  to="/cookies" 
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                >
                  Cookies
                </Link>
              </div>
            </div>
          </div>

          {/* Right side - Social Links & Version */}
          <div className="flex items-center gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg backdrop-blur-sm bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 ${social.color} transition-all duration-300`}
                  aria-label={social.name}
                >
                  <social.icon className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                </a>
              ))}
            </div>

            {/* Separator */}
            <div className="h-4 w-px bg-gray-300/50 dark:bg-gray-600/50"></div>

            {/* Version */}
            <div className="text-xs text-gray-500 dark:text-gray-500">
              v2.1.0
            </div>
          </div>
        </div>

        {/* Simple Stats */}
        <div className="mt-3 pt-3 border-t border-white/20 dark:border-gray-700/20">
          <div className="flex items-center justify-center gap-6 text-xs text-gray-500 dark:text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <span>Status: <span className="font-medium text-gray-600 dark:text-gray-400">Online</span></span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
              <span>Uptime: <span className="font-medium text-gray-600 dark:text-gray-400">99.9%</span></span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
              <span>Users: <span className="font-medium text-gray-600 dark:text-gray-400">10K+</span></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;