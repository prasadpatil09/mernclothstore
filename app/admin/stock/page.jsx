'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import AdminHeader from '@/components/AdminHeader'
import { getProducts, saveProduct } from '@/services/productService'

export default function StockManager() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedProduct, setExpandedProduct] = useState(null)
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

  const handleStockChange = (productId, variantIndex, newStock) => {
    const updated = products.map(p => {
      if (p.id === productId) {
        const newVariants = [...p.variants]
        newVariants[variantIndex] = {
          ...newVariants[variantIndex],
          stock: parseInt(newStock) || 0,
        }
        return { ...p, variants: newVariants }
      }
      return p
    })
    setProducts(updated)
  }

  const handleSaveChanges = (productId) => {
    const product = products.find(p => p.id === productId)
    saveProduct(product)
    setMessage('Stock updated successfully')
    setTimeout(() => setMessage(''), 3000)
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
        <h1 className="text-4xl font-serif font-bold mb-8 text-primary-dark">
          Stock Manager
        </h1>

        {message && (
          <div className="bg-success text-white p-4 rounded mb-6">
            {message}
          </div>
        )}

        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="bg-neutral-light rounded-lg overflow-hidden">
              <button
                onClick={() =>
                  setExpandedProduct(
                    expandedProduct === product.id ? null : product.id
                  )
                }
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-neutral transition-colors"
              >
                <div className="text-left">
                  <h3 className="font-serif font-bold text-lg text-primary-dark">
                    {product.title}
                  </h3>
                  <p className="text-sm text-neutral-700">
                    {product.variants.length} variants | Total stock:{' '}
                    {product.variants.reduce((sum, v) => sum + v.stock, 0)}
                  </p>
                </div>
                <span className="text-2xl text-primary">
                  {expandedProduct === product.id ? '−' : '+'}
                </span>
              </button>

              {expandedProduct === product.id && (
                <div className="bg-background px-6 py-6 border-t border-neutral">
                  <div className="space-y-4 mb-6">
                    {product.variants.map((variant, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">
                            {variant.size} - {variant.color}
                          </p>
                        </div>
                        <input
                          type="number"
                          value={variant.stock}
                          onChange={(e) =>
                            handleStockChange(product.id, index, e.target.value)
                          }
                          className="w-24 px-3 py-2 border border-neutral rounded text-foreground"
                          min="0"
                        />
                        <span className="text-neutral-700 w-16 text-right">
                          units
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleSaveChanges(product.id)}
                    className="w-full py-2 bg-success hover:bg-green-700 text-white rounded font-semibold transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12 bg-neutral-light rounded-lg">
            <p className="text-neutral-700">No products to manage</p>
          </div>
        )}
      </main>
    </div>
  )
}
