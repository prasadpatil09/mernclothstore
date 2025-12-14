import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-neutral-light mt-16 border-t-4 border-accent">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-accent-light">
              Western Heritage
            </h3>
            <p className="text-neutral-400">
              Authentic western and outdoor clothing since 2024
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-accent-light transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-accent-light transition-colors">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-accent-light transition-colors">
                  Shirts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-accent-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-accent-light transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-accent-light transition-colors">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-3 py-2 text-foreground text-sm flex-1 rounded-l"
              />
              <button className="px-3 py-2 bg-accent hover:bg-accent-light transition-colors rounded-r">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral pt-8 text-center text-neutral-400">
          <p>&copy; 2025 Western Heritage Outfitters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
