import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { AuthProvider } from '@/context/AuthContext'

const geistSans = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata = {
  title: 'Western Heritage Outfitters - Premium Outdoor Clothing',
  description: 'Authentic western and outdoor clothing with premium craftsmanship',
  openGraph: {
    title: 'Western Heritage Outfitters',
    description: 'Premium western and outdoor clothing',
    type: 'website',
  },
    generator: 'v0.app'
}

export const viewport = {
  themeColor: '#3d2817',
  width: 'device-width',
  initialScale: 1,
  userScalable: 'yes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} bg-background text-foreground`}>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
