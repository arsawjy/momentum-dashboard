import React from 'react';

const Logo = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
        <path d="M13.2394 3.31215C12.5539 2.11249 11.4461 2.11249 10.7606 3.31215L4.28282 14.9841C3.58557 16.206 4.45332 17.75 5.82219 17.75H18.1778C19.5467 17.75 20.4144 16.206 19.7172 14.9841L13.2394 3.31215Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 17.75V20.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export default function Navbar() {
  return (
    <header className="bg-black/80 backdrop-blur-sm text-gray-300 border-b border-gray-800 sticky top-0 z-50">
      <nav className="container mx-auto flex items-center justify-between p-4">
        {/* Left Side: Logo and Navigation Links */}
        <div className="flex items-center space-x-8">
          <link href="/" className="flex items-center space-x-2">
            <Logo />
            <span className="font-bold text-lg text-white">Momentum</span>
          </link>
          <div className="hidden md:flex items-center space-x-6">
            <link href="/#features" className="text-sm hover:text-white transition-colors">Features</link>
            <link href="/#docs" className="text-sm hover:text-white transition-colors">Docs</link>
            <link href="/#pricing" className="text-sm hover:text-white transition-colors">Pricing</link>
          </div>
        </div>

        {/* Right Side: Login and Sign Up Buttons */}
        <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-medium hover:text-white transition-colors">
              Log In
            </button>
            <button className="bg-white text-black px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-200 transition-colors">
              Sign Up
            </button>
        </div>
      </nav>
    </header>
  );
}

