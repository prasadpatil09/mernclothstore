'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { state: cartState } = useCart()
  const { user } = useAuth()

  const cartCount = cartState.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-primary-dark text-neutral-light sticky top-0 z-50 border-b-4 border-accent">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="font-serif text-2xl font-bold text-accent-light hover:text-accent transition-colors"
          >
            Western Heritage
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-accent-light transition-colors">
              Shop
            </Link>
            <Link href="/about" className="hover:text-accent-light transition-colors">
              About
            </Link>
            {user && (
              <>
                <Link
                  href="/admin"
                  className="hover:text-accent-light transition-colors text-accent-light font-semibold"
                >
                  Dashboard
                </Link>
              </>
            )}
            <Link
              href="/cart"
              className="relative hover:text-accent-light transition-colors flex items-center gap-2"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <Link
                href="/admin/login?logout=true"
                className="px-4 py-2 bg-error hover:bg-red-700 rounded transition-colors"
              >
                Logout
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="px-4 py-2 bg-accent hover:bg-accent-light rounded transition-colors"
              >
                Admin
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-neutral-light text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <Link href="/" className="hover:text-accent-light transition-colors">
              Shop
            </Link>
            <Link href="/about" className="hover:text-accent-light transition-colors">
              About
            </Link>
            {user && (
              <Link
                href="/admin"
                className="hover:text-accent-light transition-colors text-accent-light font-semibold"
              >
                Dashboard
              </Link>
            )}
            <Link href="/cart" className="hover:text-accent-light transition-colors">
              Cart ({cartCount})
            </Link>
            {user ? (
              <Link
                href="/admin/login?logout=true"
                className="px-4 py-2 bg-error hover:bg-red-700 rounded transition-colors text-center"
              >
                Logout
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="px-4 py-2 bg-accent hover:bg-accent-light rounded transition-colors text-center"
              >
                Admin
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
