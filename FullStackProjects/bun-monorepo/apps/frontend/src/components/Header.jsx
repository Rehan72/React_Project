import React from "react";
import { Menu, Bell, LogOut, User, Settings, HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";
import ThemeToggle from "./Theme-Toggle";
import useAuthStore from "../stores/authStore";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

function Header({ setIsOpen, isOpen }) {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <header className="h-18 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center px-4 lg:px-6 justify-between sticky top-0 z-50 shadow-sm">
      
      {/* Left side: Mobile menu toggle */}
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={20} className="text-gray-700 dark:text-gray-300" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <ChevronRight className="h-4 w-4 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
        </div>
      </div>

      {/* Right side: Actions */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <div className="bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-1">
          <ThemeToggle />
        </div>

        {/* Notifications */}
        <button className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 group">
          <Bell size={18} className="text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
        </button>

        {/* Help */}
        <button
          onClick={() => handleNavigate('/help')}
          className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 group"
        >
          <HelpCircle size={18} className="text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300" />
        </button>

        {/* Settings */}
        <button
          onClick={() => handleNavigate('/settings')}
          className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-300 group"
        >
          <Settings size={18} className="text-pink-600 dark:text-pink-400 group-hover:text-pink-700 dark:group-hover:text-pink-300" />
        </button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-600 hover:bg-blue-200 dark:hover:bg-blue-800/40 transition-all duration-300 group">
              <User size={18} className="text-blue-700 dark:text-blue-300 group-hover:text-blue-800 dark:group-hover:text-blue-200" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl rounded-xl overflow-visible"
          >
            <DropdownMenuLabel className="!overflow-visible bg-blue-50 dark:bg-blue-900/20 rounded-t-xl">
              <div className="flex items-center gap-3 p-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      alt="User Avatar"
                      className="w-10 h-10 rounded-full border-2 border-white/50"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <User size={18} className="text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                    {user?.username || 'User'}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
              </div>
            </DropdownMenuLabel>

            <div className="px-2 py-1">
              <DropdownMenuSeparator className="bg-gray-300/50 dark:bg-gray-600/50" />
              
              <DropdownMenuItem
                onClick={() => handleNavigate('/profile')}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300"
              >
                <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Profile</span>
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => handleNavigate('/settings')}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-300"
              >
                <Settings className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span>Settings</span>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-gray-300/50 dark:bg-gray-600/50" />

              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-300"
              >
                <LogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                <span>Logout</span>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default Header;