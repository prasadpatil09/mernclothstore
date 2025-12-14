'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function AdminHeader() {
  const { logout } = useAuth()

  return (
    <header className="bg-primary-dark text-neutral-light sticky top-0 z-50 border-b-4 border-accent">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/admin"
            className="font-serif text-2xl font-bold text-accent-light hover:text-accent transition-colors"
          >
            Admin Portal
          </Link>

          <div className="flex items-center gap-8">
            <Link href="/admin" className="hover:text-accent-light transition-colors">
              Dashboard
            </Link>
            <Link
              href="/admin/products"
              className="hover:text-accent-light transition-colors"
            >
              Products
            </Link>
            <Link href="/admin/stock" className="hover:text-accent-light transition-colors">
              Stock
            </Link>
            <Link href="/" className="hover:text-accent-light transition-colors">
              View Store
            </Link>
            <button
              onClick={() => {
                logout()
                window.location.href = '/admin/login'
              }}
              className="px-4 py-2 bg-error hover:bg-red-700 rounded transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
