import { ReactNode } from "react";
import Header from "./Header";



export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Content */}
      <main className="flex-1 min-h-screen bg-background p-6">{children}</main>

      {/* Footer (optional) */}
      <footer className="bg-white shadow-inner text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} HireDaily. All rights reserved.
      </footer>
    </div>
  );
}
