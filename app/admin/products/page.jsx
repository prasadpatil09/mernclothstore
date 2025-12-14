'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import AdminHeader from '@/components/AdminHeader'
import { getProducts, deleteProduct } from '@/services/productService'
import Link from 'next/link'

export default function ManageProducts() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/admin/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    const data = getProducts()
    setProducts(data)
    setLoading(false)
  }, [])

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
      setProducts(products.filter(p => p.id !== id))
      setMessage('Product deleted successfully')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-primary-dark">
            Manage Products
          </h1>
          <Link
            href="/admin/products/new"
            className="px-6 py-3 bg-primary hover:bg-primary-dark text-neutral-light rounded font-semibold transition-colors"
          >
            Add New Product
          </Link>
        </div>

        {message && (
          <div className="bg-success text-white p-4 rounded mb-6">
            {message}
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-12 bg-neutral-light rounded-lg">
            <p className="text-neutral-700 text-lg mb-6">No products yet</p>
            <Link
              href="/admin/products/new"
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-neutral-light rounded inline-block"
            >
              Create First Product
            </Link>
          </div>
        ) : (
          <div className="bg-neutral-light rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-dark text-neutral-light">
                  <tr>
                    <th className="px-6 py-3 text-left">Product</th>
                    <th className="px-6 py-3 text-left">Category</th>
                    <th className="px-6 py-3 text-left">Price</th>
                    <th className="px-6 py-3 text-left">Variants</th>
                    <th className="px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-neutral hover:bg-neutral">
                      <td className="px-6 py-4 font-semibold">{product.title}</td>
                      <td className="px-6 py-4">{product.category}</td>
                      <td className="px-6 py-4 text-primary font-semibold">
                        ${product.price}
                      </td>
                      <td className="px-6 py-4">
                        {product.variants.length} variants
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="text-primary hover:text-primary-dark font-semibold mr-4"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-error hover:text-red-700 font-semibold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
