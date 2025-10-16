"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-yellow-400">Likkle Jamaica</span>
            <span className="hidden sm:inline text-sm text-green-500">🇯🇲</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/deals" className="hover:text-yellow-400 transition">
              Deals
            </Link>
            <Link href="/feed" className="hover:text-yellow-400 transition">
              Feed 🔥
            </Link>
            <Link href="/search" className="hover:text-yellow-400 transition">
              Search 🔍
            </Link>
            <Link href="/chat" className="hover:text-yellow-400 transition">
              AI Chat 🤖
            </Link>
            <Link href="/wallet" className="hover:text-yellow-400 transition">
              Wallet 💰
            </Link>
            <Link href="/referrals" className="hover:text-yellow-400 transition">
              Referrals 🎁
            </Link>
            <Link href="/profile" className="hover:text-yellow-400 transition">
              Profile
            </Link>
            <Link href="/auth" className="hover:text-yellow-400 transition">
              Sign In
            </Link>
            <Link href="/merchant">
              <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                For Merchants
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <Link href="/deals" className="block py-2 hover:text-yellow-400 transition">
              Deals
            </Link>
            <Link href="/feed" className="block py-2 hover:text-yellow-400 transition">
              Feed 🔥
            </Link>
            <Link href="/chat" className="block py-2 hover:text-yellow-400 transition">
              AI Chat 🤖
            </Link>
            <Link href="/wallet" className="block py-2 hover:text-yellow-400 transition">
              Wallet 💰
            </Link>
            <Link href="/referrals" className="block py-2 hover:text-yellow-400 transition">
              Referrals 🎁
            </Link>
            <Link href="/transactions" className="block py-2 hover:text-yellow-400 transition">
              Transactions 📊
            </Link>
            <Link href="/profile" className="block py-2 hover:text-yellow-400 transition">
              Profile
            </Link>
            <Link href="/auth" className="block py-2 hover:text-yellow-400 transition">
              Sign In
            </Link>
            <Link href="/merchant" className="w-full">
              <button className="w-full bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                For Merchants
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
