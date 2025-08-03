'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: 'John Doe', id: '1' });

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-['Pacifico'] text-blue-600">
          LinkCommunity
        </Link>
        
        <nav className="flex items-center space-x-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
            Home
          </Link>
          
          {isLoggedIn ? (
            <>
              <Link href={`/profile/${user.id}`} className="text-gray-700 hover:text-blue-600 transition-colors">
                My Profile
              </Link>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex space-x-3">
              <Link href="/login" className="text-blue-600 hover:text-blue-800 transition-colors whitespace-nowrap cursor-pointer">
                Login
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}