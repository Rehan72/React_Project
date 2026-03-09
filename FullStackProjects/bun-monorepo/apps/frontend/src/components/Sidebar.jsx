import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, User, X, Columns2, SheetIcon, Users, Shield, User2Icon, OrigamiIcon, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import useUIStore from "../stores/uiStore";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { pathname } = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={18} />, color: "from-blue-500 to-blue-600" },
    { name: "Organization", path: "/organization", icon: <OrigamiIcon size={18} />, color: "from-purple-500 to-purple-600" },
    { name: "Organization Hierarchy", path: "/organization-hierarchy", icon: <Users size={18} />, color: "from-pink-500 to-pink-600" },
    { name: "Admin List", path: "/admin-list", icon: <Users size={18} />, color: "from-blue-500 to-purple-600" },
    { name: "Defense Mapping", path: "/defense-mapping", icon: <Shield size={18} />, color: "from-purple-500 to-pink-600" },
    { name: "User List", path: "/user-list", icon: <User2Icon size={18} />, color: "from-pink-500 to-blue-600" },
    { name: "Co-Sheet", path: "/cosheet", icon: <SheetIcon size={18} />, color: "from-blue-500 to-pink-600" },
    { name: "Profile", path: "/profile", icon: <User size={18} />, color: "from-purple-500 to-blue-600" },
    { name: "Event", path: "/event", icon: <Calendar size={18} />, color: "from-pink-500 to-purple-600" },
  ];



  const getActiveColor = (item, active) => {
    if (active) {
      return "bg-blue-600 text-white";
    }
    return "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-200";
  };

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-50 top-0 left-0 h-full transition-all duration-300
          bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg
          ${sidebarCollapsed ? 'w-20' : 'w-64'}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className={`flex items-center ${!sidebarCollapsed ? 'justify-between' : 'justify-center'} gap-3`}>
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    Admin Panel
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">v2.1.0</p>
                </div>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
               
              </div>
            )}

            {/* Desktop collapse button */}
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
            >
              {!sidebarCollapsed ? (
                <ChevronLeft className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              )}
            </button>

            {/* Mobile close button */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              <X className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {menu.map((item) => {
              // Check if current pathname matches or starts with the menu item path for nested routes
              let active = pathname === item.path || pathname.startsWith(item.path + '/');

              // Special case handling
              if (!active) {
                if (item.path === '/admin-list' && (pathname.startsWith('/add-admin') || pathname.startsWith('/admin-list/add-admin'))) {
                  active = true;
                } else if (item.path === '/organization' && pathname.startsWith('/organization/')) {
                  active = true;
                } else if (item.path === '/organization-hierarchy' && (pathname.startsWith('/organization-hierarchy/') || pathname === '/organization-hierarchy')) {
                  active = true;
                }
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center rounded-lg transition-all duration-200 group
                    ${!sidebarCollapsed
                      ? `gap-3 px-3 py-3 ${getActiveColor(item, active)}`
                      : `justify-center p-3 ${getActiveColor(item, active)}`
                    }
                  `}
                  title={sidebarCollapsed ? item.name : ""}
                >
                  {/* Icon */}
                  <div className={`
                    w-6 h-6 flex items-center justify-center transition-colors duration-200
                    ${active ? 'text-white' : 'text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'}
                  `}>
                    {React.cloneElement(item.icon, { size: 20 })}
                  </div>

                  {/* Text */}
                  <span className={`text-sm font-medium transition-all duration-200 ${
                    !sidebarCollapsed ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                  } ${active ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {item.name}
                  </span>

                  {/* Active indicator for collapsed state */}
                  {sidebarCollapsed && active && (
                    <div className="absolute right-2 w-1 h-6 bg-blue-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Settings Section */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            to="/settings"
            className={`
              flex items-center rounded-lg transition-all duration-200 group
              ${!sidebarCollapsed
                ? 'gap-3 px-3 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                : 'justify-center p-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            <div className="w-6 h-6 flex items-center justify-center text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300">
              <User className="h-4 w-4" />
            </div>
            <span className={`text-sm font-medium transition-all duration-200 ${
              !sidebarCollapsed ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
            }`}>
              Settings
            </span>
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;