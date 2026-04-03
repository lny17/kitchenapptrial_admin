import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Trash2, ShoppingBag, Minus, Plus, ArrowLeft, CreditCard, Wallet } from 'lucide-react';

export default function CartIndex({ cart }) {
    const { auth } = usePage().props;

    const updateQuantity = (item, newQuantity) => {
        if (newQuantity < 1) return;
        if (newQuantity > item.product.stock) {
            alert('Not enough stock!');
            return;
        }
        router.put(`/cart/items/${item.id}`, { quantity: newQuantity }, {
            preserveScroll: true,
        });
    };

    const removeItem = (item) => {
        if (confirm('Remove this item from cart?')) {
            router.delete(`/cart/items/${item.id}`, {
                preserveScroll: true,
            });
        }
    };

    const subtotal = cart?.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
    const shipping = subtotal > 0 ? Math.round(subtotal * 0.15) : 0;
    const total = subtotal + shipping;

    const formatPrice = (price) => {
        return price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    return (
        <MainLayout>
            <Head title="Shopping Cart" />

            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="mb-6 text-sm">
                    <ol className="flex items-center space-x-2 flex-wrap">
                        <li><Link href="/" className="text-gray-500 hover:text-orange-600 transition">Home</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        <li><span className="text-gray-900">Your Shopping Cart</span></li>
                    </ol>
                </nav>

                <h1 className="text-3xl font-bold text-gray-900 mb-8 font-['Poppins']">Your Shopping Cart</h1>

                {!cart?.items?.length ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                        <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
                        <Link
                            href="/products"
                            className="inline-block bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items - Left Column */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                {cart.items.map((item, index) => (
                                    <div key={item.id}>
                                        <div className="p-6 flex flex-col sm:flex-row gap-6">
                                            {/* Product Image */}
                                            <div className="w-full sm:w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                <img
                                                    src={item.product.main_image || '/placeholder.jpg'}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1">
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                                    <div className="flex-1">
                                                        <p className="text-xs text-gray-400 mb-1 font-['Poppins']">
                                                            {item.product.category?.name || 'Products'}
                                                        </p>
                                                        <h3 className="font-semibold text-gray-800 text-base font-['Poppins'] mb-2">
                                                            {item.product.name}
                                                        </h3>
                                                    </div>

                                                    {/* Delete Button */}
                                                    <div className="text-right">
                                                        <button
                                                            onClick={() => removeItem(item)}
                                                            className="text-red-500 hover:text-red-700 transition inline-flex items-center justify-center"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Quantity and Price on the same row */}
                                                <div className="flex items-center justify-between mt-4">
                                                    <div className="flex items-center gap-3">
                                                        {/* Quantity Controls */}
                                                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                                                            <button
                                                                onClick={() => updateQuantity(item, item.quantity - 1)}
                                                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                                                            >
                                                                <Minus className="w-3 h-3" />
                                                            </button>
                                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item, item.quantity + 1)}
                                                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                                                            >
                                                                <Plus className="w-3 h-3" />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Price */}
                                                    <span className="text-lg font-bold text-orange-600 font-['Poppins']">
                                                        ₱{formatPrice(item.price * item.quantity)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        {index < cart.items.length - 1 && <div className="border-t border-gray-200"></div>}
                                    </div>
                                ))}
                            </div>

                            {/* Continue Shopping Button */}
                            <div className="mt-6">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium transition"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary - Right Column */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 font-['Poppins']">Order Summary</h2>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="text-gray-900 font-medium">₱{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="text-gray-900 font-medium">₱{formatPrice(shipping)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-3 mt-3">
                                        <div className="flex justify-between font-bold">
                                            <span className="text-gray-900">Total</span>
                                            <span className="text-orange-600 text-lg">₱{formatPrice(total)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Checkout Button - Changes based on login status */}
                                {auth?.user ? (
                                    <Link
                                        href="/checkout"
                                        className="block w-full bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
                                    >
                                        Proceed to Checkout →
                                    </Link>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="block w-full bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
                                    >
                                        Log in to Checkout →
                                    </Link>
                                )}

                                {/* Payment Methods - Simplified */}
                                <div className="mt-6 pt-4 border-t border-gray-200">
                                    <p className="text-xs text-gray-500 mb-3 font-semibold">PAYMENT METHODS</p>
                                    <div className="space-y-3">
                                        {/* Cash on Delivery */}
                                        <div className="flex items-center gap-3 p-2 rounded-lg">
                                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                <CreditCard className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">Cash on Delivery</p>
                                            </div>
                                        </div>

                                        {/* Bank Transfer */}
                                        <div className="flex items-center gap-3 p-2 rounded-lg">
                                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                <CreditCard className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">Bank Transfer</p>
                                            </div>
                                        </div>

                                        {/* E-Wallet */}
                                        <div className="flex items-center gap-3 p-2 rounded-lg">
                                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                                <Wallet className="w-5 h-5 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">E-Wallet</p>
                                                <p className="text-xs text-gray-400">GCash, PayMaya, PayPal</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}

