import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Ambient Gradient (Subtle) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-200/30 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-200/30 rounded-full blur-[120px] -z-10" />

      {/* Navigation Placeholder (We will build full Nav later) */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center justify-between px-6">
        <div className="font-semibold text-xl tracking-tight">HSS.Pandalime</div>
        <div className="text-sm text-ios-gray">v1.0</div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow pt-20 px-4 pb-10 max-w-7xl mx-auto w-full">
        {/* Outlet renders the current page */}
        <Outlet />
      </main>

      {/* Simple Footer */}
      <footer className="text-center py-6 text-ios-gray text-xs">
        © 2026 HSS Pandalime. Learn Smarter.
      </footer>
    </div>
  );
};

export default Layout;