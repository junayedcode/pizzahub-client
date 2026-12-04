import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#292524] px-6 pb-8 pt-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="text-2xl font-extrabold">
            🍕 Pizza<span className="text-red-500">Hub</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Your favorite pizza, made fresh and delivered with love. Enjoy
            delicious moments with PizzaHub.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-red-600"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.2-8.3L2 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L8.1 3.9H6.3L17.8 20Z" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold hover:bg-red-600"
            >
              f
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold hover:bg-red-600"
            >
              ig
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/" className="hover:text-red-400">Home</Link></li>
            <li><Link href="/menu" className="hover:text-red-400">Browse Menu</Link></li>
            <li><Link href="/about" className="hover:text-red-400">About Us</Link></li>
            <li><Link href="/login" className="hover:text-red-400">Sign In</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 text-lg font-bold">My Account</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/register" className="hover:text-red-400">Create Account</Link></li>
            <li><Link href="/dashboard" className="hover:text-red-400">Dashboard</Link></li>
            <li><Link href="/dashboard/orders" className="hover:text-red-400">My Orders</Link></li>
            <li><Link href="/dashboard/profile" className="hover:text-red-400">My Profile</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>📍 Dhaka, Bangladesh</li>
            <li>📧 support@pizzahub.com</li>
            <li>📞 +880 1234-567890</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} PizzaHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
