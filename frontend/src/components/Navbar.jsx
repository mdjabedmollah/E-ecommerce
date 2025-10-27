"use client"

import { Link } from "react-router-dom"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const token = localStorage.getItem("token")

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/"
  }

  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-400">
            EShop
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link to="/products" className="hover:text-blue-400 transition">
              Products
            </Link>
            <Link to="/cart" className="hover:text-blue-400 transition">
              Cart
            </Link>
            {token ? (
              <>
                <Link to="/account" className="hover:text-blue-400 transition">
                  Account
                </Link>
                <button onClick={handleLogout} className="hover:text-blue-400 transition">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-400 transition">
                  Login
                </Link>
                <Link to="/signup" className="hover:text-blue-400 transition">
                  Signup
                </Link>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block hover:text-blue-400">
              Home
            </Link>
            <Link to="/products" className="block hover:text-blue-400">
              Products
            </Link>
            <Link to="/cart" className="block hover:text-blue-400">
              Cart
            </Link>
            {token ? (
              <>
                <Link to="/account" className="block hover:text-blue-400">
                  Account
                </Link>
                <button onClick={handleLogout} className="block hover:text-blue-400">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block hover:text-blue-400">
                  Login
                </Link>
                <Link to="/signup" className="block hover:text-blue-400">
                  Signup
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
