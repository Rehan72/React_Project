import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { HoverRadialMenu } from './pages/HoverRadialMenu';
import { Calendar, Book,  ListTodo, Bookmark, BetweenHorizonalEndIcon } from 'lucide-react';
import RadialIcon from './pages/RadialIcon';
import RadialMenu from './pages/RadialMenu';
function App() {
   const dashboardItems = [
    { label: 'Document', icon: <Book size={18} /> },
    { label: 'Calendar', icon: <Calendar size={18} /> },
    { label: 'Broadcast', icon: <BetweenHorizonalEndIcon size={18} /> },
    { label: 'Task Manager', icon: <ListTodo size={18} /> },
    { label: 'Bookmarks', icon: <Bookmark size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      {/* <HoverRadialMenu label="Dashboards" items={dashboardItems} /> */}
      {/* <RadialIcon /> */}
      <RadialMenu/>
    </div>
  );
}

export default App
