'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'

export default function AdminLogin() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, login, logout } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (searchParams.get('logout')) {
      logout()
      setError('')
    }
  }, [searchParams, logout])

  useEffect(() => {
    if (user) {
      router.push('/admin')
    }
  }, [user, router])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (email === 'admin@example.com' && password === 'password123') {
        login({ email, id: 'admin-1' })
        router.push('/admin')
      } else {
        setError('Invalid email or password')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary-dark to-primary flex items-center justify-center px-4">
      <div className="bg-neutral-light rounded-lg shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-primary-dark mb-2">
            Admin Portal
          </h1>
          <p className="text-neutral-700">Western Heritage Outfitters</p>
        </div>

        {error && (
          <div className="bg-error text-white p-4 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-foreground font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full px-4 py-2 border border-neutral rounded text-foreground"
              required
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-neutral rounded text-foreground"
              required
            />
          </div>

          <p className="text-xs text-neutral-700 mt-2">
            Demo: email@: admin@example.com | password: password123
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary hover:bg-primary-dark text-neutral-light font-semibold rounded transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link href="/" className="text-primary hover:text-primary-dark font-semibold">
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  )
}
