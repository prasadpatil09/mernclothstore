'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import AdminHeader from '@/components/AdminHeader'
import Link from 'next/link'

export default function AdminDashboard() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          <p className="mt-4 text-neutral-700">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-serif font-bold mb-8 text-primary-dark">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link
            href="/admin/products/new"
            className="bg-gradient-to-br from-primary to-primary-dark rounded-lg p-8 text-neutral-light hover:shadow-lg transition-shadow"
          >
            <h2 className="font-serif text-2xl font-bold mb-2">Create Product</h2>
            <p className="text-neutral">Add new items to your inventory</p>
          </Link>

          <Link
            href="/admin/products"
            className="bg-gradient-to-br from-accent to-accent-light rounded-lg p-8 text-neutral-light hover:shadow-lg transition-shadow"
          >
            <h2 className="font-serif text-2xl font-bold mb-2">Manage Products</h2>
            <p className="text-neutral">Edit existing products</p>
          </Link>

          <Link
            href="/admin/stock"
            className="bg-gradient-to-br from-primary to-accent rounded-lg p-8 text-neutral-light hover:shadow-lg transition-shadow"
          >
            <h2 className="font-serif text-2xl font-bold mb-2">Stock Manager</h2>
            <p className="text-neutral">Manage inventory & variants</p>
          </Link>
        </div>

        <div className="bg-neutral-light rounded-lg p-8">
          <h2 className="font-serif text-2xl font-bold mb-4 text-primary-dark">
            Quick Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">12</div>
              <p className="text-neutral-700">Total Products</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">48</div>
              <p className="text-neutral-700">Variants</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">234</div>
              <p className="text-neutral-700">Items in Stock</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
