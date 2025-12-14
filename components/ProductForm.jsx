'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { saveProduct } from '@/services/productService'

export default function ProductForm({ initialProduct = null }) {
  const router = useRouter()
  const [title, setTitle] = useState(initialProduct?.title || '')
  const [description, setDescription] = useState(initialProduct?.description || '')
  const [price, setPrice] = useState(initialProduct?.price || '')
  const [category, setCategory] = useState(initialProduct?.category || 'Jackets')
  const [images, setImages] = useState(initialProduct?.images || ['/product-image-1.jpg'])
  const [variants, setVariants] = useState(initialProduct?.variants || [
    { size: 'M', color: 'Black', stock: 10 },
  ])
  const [newSize, setNewSize] = useState('')
  const [newColor, setNewColor] = useState('')
  const [newStock, setNewStock] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleAddVariant = () => {
    if (newSize && newColor && newStock) {
      setVariants([
        ...variants,
        { size: newSize, color: newColor, stock: parseInt(newStock) },
      ])
      setNewSize('')
      setNewColor('')
      setNewStock('')
    }
  }

  const handleRemoveVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      if (!title || !price || variants.length === 0) {
        setMessage('Please fill all required fields')
        setLoading(false)
        return
      }

      const product = {
        id: initialProduct?.id || `prod-${Date.now()}`,
        title,
        description,
        price: parseFloat(price),
        category,
        images,
        variants,
        createdAt: initialProduct?.createdAt || new Date().toISOString(),
      }

      saveProduct(product)
      setMessage('Product saved successfully!')
      setTimeout(() => router.push('/admin/products'), 1500)
    } catch (error) {
      setMessage('Error saving product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-neutral-light rounded-lg p-8">
      {message && (
        <div className={`p-4 rounded mb-6 ${
          message.includes('Error') ? 'bg-error text-white' : 'bg-success text-white'
        }`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block font-semibold mb-2 text-foreground">
            Product Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Denim Western Jacket"
            className="w-full px-4 py-2 border border-neutral rounded text-foreground"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-2 text-foreground">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-neutral rounded text-foreground"
          >
            <option>Jackets</option>
            <option>Shirts</option>
            <option>Pants</option>
            <option>Hats</option>
            <option>Accessories</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2 text-foreground">
            Price ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="120.00"
            className="w-full px-4 py-2 border border-neutral rounded text-foreground"
            required
          />
        </div>
      </div>

      <div className="mb-8">
        <label className="block font-semibold mb-2 text-foreground">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detailed product description..."
          rows="4"
          className="w-full px-4 py-2 border border-neutral rounded text-foreground"
        />
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-foreground">Product Variants</h3>
        <div className="bg-background rounded-lg p-6 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold mb-1 text-foreground">
                Size
              </label>
              <input
                type="text"
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                placeholder="e.g., M"
                className="w-full px-3 py-2 border border-neutral rounded text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-foreground">
                Color
              </label>
              <input
                type="text"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                placeholder="e.g., Black"
                className="w-full px-3 py-2 border border-neutral rounded text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-foreground">
                Stock
              </label>
              <input
                type="number"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="10"
                className="w-full px-3 py-2 border border-neutral rounded text-foreground"
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={handleAddVariant}
                className="w-full px-4 py-2 bg-accent hover:bg-accent-light text-neutral-light rounded font-semibold"
              >
                Add Variant
              </button>
            </div>
          </div>

          {variants.length > 0 && (
            <div className="space-y-2">
              {variants.map((variant, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-neutral-light p-3 rounded border border-neutral"
                >
                  <span className="text-foreground">
                    {variant.size} - {variant.color} (Stock: {variant.stock})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveVariant(index)}
                    className="text-error hover:text-red-700 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-3 bg-primary hover:bg-primary-dark text-neutral-light font-semibold rounded transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Product'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 py-3 border border-neutral hover:bg-neutral rounded font-semibold transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
