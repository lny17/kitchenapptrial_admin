import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingCart, User, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function MainLayout({ children }) {
    const { auth, cartCount: initialCartCount = 0 } = usePage().props;
    const { url } = usePage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cartItemCount, setCartItemCount] = useState(initialCartCount);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    // Listen for cart update events
    useEffect(() => {
        // Update cart count when page props change
        if (initialCartCount !== undefined) {
            setCartItemCount(initialCartCount);
        }

        // Listen for custom event from cart updates
        const handleCartUpdate = (event) => {
            setCartItemCount(event.detail.count);
        };

        window.addEventListener('cartUpdated', handleCartUpdate);

        // Close user menu when clicking outside
        const handleClickOutside = (event) => {
            if (userMenuOpen && !event.target.closest('.user-menu')) {
                setUserMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);

        return () => {
            window.removeEventListener('cartUpdated', handleCartUpdate);
            document.removeEventListener('click', handleClickOutside);
        };
    }, [initialCartCount, userMenuOpen]);

    // Close user menu when route changes
    useEffect(() => {
        setUserMenuOpen(false);
    }, [window.location.pathname]);

    // Helper function to check if link is active
    const isActive = (path) => {
        if (path === '/') {
            return url === '/';
        }
        return url.startsWith(path);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Poppins']">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="flex items-center space-x-3">
                            <img src="/logo.png" alt="KitchenCraft PH" className="h-10 w-auto object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
                            <span className="text-2xl font-bold" style={{ color: '#FF6B00' }}>KitchenCraft PH</span>
                        </Link>

                        <nav className="hidden md:flex space-x-8">
                            <Link
                                href="/"
                                className={`font-['Poppins'] transition ${
                                    isActive('/')
                                        ? 'text-orange-600'
                                        : 'text-gray-700 hover:text-orange-600'
                                }`}
                            >
                                Home
                            </Link>
                            <Link
                                href="/products"
                                className={`font-['Poppins'] transition ${
                                    isActive('/products')
                                        ? 'text-orange-600'
                                        : 'text-gray-700 hover:text-orange-600'
                                }`}
                            >
                                Products
                            </Link>
                            <Link
                                href="/about"
                                className={`font-['Poppins'] transition ${
                                    isActive('/about')
                                        ? 'text-orange-600'
                                        : 'text-gray-700 hover:text-orange-600'
                                }`}
                            >
                                About Us
                            </Link>
                            <Link
                                href="/contact"
                                className={`font-['Poppins'] transition ${
                                    isActive('/contact')
                                        ? 'text-orange-600'
                                        : 'text-gray-700 hover:text-orange-600'
                                }`}
                            >
                                Contact Us
                            </Link>
                        </nav>

                        <div className="flex items-center space-x-4">
                            <Link href="/cart" className="text-gray-600 hover:text-orange-600 relative">
                                <ShoppingCart className="w-5 h-5" />
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {cartItemCount > 99 ? '99+' : cartItemCount}
                                    </span>
                                )}
                            </Link>

                            {auth?.user ? (
                                <div className="relative user-menu">
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center space-x-2 text-gray-700 font-['Poppins'] focus:outline-none"
                                    >
                                        <User className="w-5 h-5" />
                                        <span className="hidden md:inline">{auth.user.name}</span>
                                    </button>
                                    {userMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                                            <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-['Poppins']">My Profile</Link>
                                            <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-['Poppins']">My Orders</Link>
                                            {auth.user.role === 'admin' && (<Link href="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-['Poppins']">Admin Panel</Link>)}
                                            <Link href="/logout" method="post" as="button" className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-['Poppins']">Logout</Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link href="/login" className="text-gray-600 hover:text-orange-600 font-['Poppins']">Login</Link>
                            )}

                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-600">
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="container mx-auto px-4 py-4 space-y-2">
                        <Link
                            href="/"
                            className={`block py-2 font-['Poppins'] transition ${
                                isActive('/')
                                    ? 'text-orange-600'
                                    : 'text-gray-700 hover:text-orange-600'
                            }`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/products"
                            className={`block py-2 font-['Poppins'] transition ${
                                isActive('/products')
                                    ? 'text-orange-600'
                                    : 'text-gray-700 hover:text-orange-600'
                            }`}
                        >
                            Products
                        </Link>
                        <Link
                            href="/about"
                            className={`block py-2 font-['Poppins'] transition ${
                                isActive('/about')
                                    ? 'text-orange-600'
                                    : 'text-gray-700 hover:text-orange-600'
                            }`}
                        >
                            About Us
                        </Link>
                        <Link
                            href="/contact"
                            className={`block py-2 font-['Poppins'] transition ${
                                isActive('/contact')
                                    ? 'text-orange-600'
                                    : 'text-gray-700 hover:text-orange-600'
                            }`}
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main>{children}</main>

            {/* Footer Section */}
            <section className="py-12" style={{ backgroundColor: '#070818' }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4 font-['Poppins']" style={{ color: '#FF6B00' }}>KitchenCraft PH</h3>
                            <p className="text-gray-400 text-sm font-['Poppins'] leading-relaxed mb-4">Your trusted source for quality kitchen appliances.</p>
                            {/* Social Media Icons */}
                            <div className="flex space-x-4">
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                    <Facebook className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                    <Instagram className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-400 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                    <Twitter className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                                </a>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 font-['Poppins'] text-white">Shop</h3>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                                <ul className="space-y-2">
                                    <li><Link href="/products" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">All Products</Link></li>
                                    <li><Link href="/products?category=blenders" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Blenders</Link></li>
                                    <li><Link href="/products?category=coffee-makers" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Coffee Makers</Link></li>
                                    <li><Link href="/products?category=toasters" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Toasters</Link></li>
                                    <li><Link href="/products?category=stand-mixers" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Stand Mixers</Link></li>
                                    <li><Link href="/products?category=air-fryers" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Air Fryers</Link></li>
                                </ul>
                                <ul className="space-y-2">
                                    <li><Link href="/products?category=food-processors" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Food Processors</Link></li>
                                    <li><Link href="/products?category=kettles" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Kettles</Link></li>
                                    <li><Link href="/products?category=microwaves" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Microwaves</Link></li>
                                    <li><Link href="/products?category=juicers" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Juicers</Link></li>
                                    <li><Link href="/products?category=rice-cookers" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Rice Cookers</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 font-['Poppins'] text-white">Customer Service</h3>
                            <ul className="space-y-2">
                                <li><Link href="/contact" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Contact Us</Link></li>
                                <li><Link href="/shipping" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Shipping Info</Link></li>
                                <li><Link href="/returns" className="text-gray-400 hover:text-orange-500 transition font-['Poppins'] text-sm">Returns</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 font-['Poppins'] text-white">Contact</h3>
                            <div className="space-y-2">
                                <p className="text-gray-400 font-['Poppins'] text-sm">Email: kitchencraftph@gmail.com</p>
                                <p className="text-gray-400 font-['Poppins'] text-sm">Phone: 09128776611</p>
                                <div className="mt-4 pt-2">
                                    <div className="rounded-lg px-3 py-2" style={{ backgroundColor: 'rgba(28, 30, 56, 0.5)' }}>
                                        <p className="text-gray-300 font-['Poppins'] text-sm">
                                            <span className="block font-semibold text-white mb-1">Business Hours</span>
                                            Mon – Sat: 9:00 AM – 6:00 PM<br />Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-6" style={{ backgroundColor: '#070818' }}>
                <div className="container mx-auto px-4">
                    <div className="border-t border-gray-800 pt-6 text-center">
                        <p className="text-gray-500 text-sm font-['Poppins']">© 2026 KitchenCraft PH. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
