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
            <li><Link href="/orders" className="hover:text-red-400">My Orders</Link></li>
            <li><Link href="/profile" className="hover:text-red-400">My Profile</Link></li>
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