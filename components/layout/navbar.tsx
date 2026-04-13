'use client'

import Link from 'next/link'
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'

export default function Navbar() {
  const { isSignedIn } = useUser()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#16213e] flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-[#16213e] text-lg">Bantu Market</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/markets" className="hover:text-[#16213e] transition-colors">Markets</Link>
          {isSignedIn && (
            <Link href="/seller/dashboard" className="hover:text-[#16213e] transition-colors">Dashboard</Link>
          )}
        </div>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">Sign in</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm" className="bg-[#16213e] hover:bg-[#0f3460] text-white">
                  Get started
                </Button>
              </SignUpButton>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
