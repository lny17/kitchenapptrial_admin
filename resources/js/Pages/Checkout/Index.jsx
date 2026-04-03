import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import {
    CreditCard,
    MapPin,
    Phone,
    User,
    Mail,
    Shield,
    Building2,
    Wallet,
    Copy,
    Truck
} from 'lucide-react';

export default function CheckoutIndex({ cart, subtotal, shipping, total }) {
    const { auth } = usePage().props;
    const [submitting, setSubmitting] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postal_code: '',
        notes: ''
    });
    const [errors, setErrors] = useState({});
    const [copiedField, setCopiedField] = useState(null);

    const formatPrice = (price) => {
        return price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const copyToClipboard = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.full_name) newErrors.full_name = 'Full name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.address) newErrors.address = 'Street address is required';
        if (!formData.city) newErrors.city = 'City is required';
        if (!formData.postal_code) newErrors.postal_code = 'Postal code is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = () => {
        if (!validateForm()) return;

        setSubmitting(true);
        router.post('/orders', {
            ...formData,
            payment_method: paymentMethod,
            cart_items: cart?.items || [],
            subtotal: subtotal,
            shipping: shipping,
            total: total
        }, {
            preserveScroll: true,
            onFinish: () => {
                setSubmitting(false);
            },
            // Do not force redirect to orders list; let the server redirect to order confirmation
            onError: (errors) => {
                console.error('Order error:', errors);
            }
        });
    };

    if (!cart?.items?.length) {
        return (
            <MainLayout>
                <Head title="Checkout" />
                <div className="container mx-auto px-4 py-12 text-center">
                    <div className="bg-white rounded-lg shadow-md p-8">
                        <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
                        <p className="text-gray-500 mb-6">Please add items to your cart before checking out.</p>
                        <Link
                            href="/products"
                            className="inline-block bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <Head title="Checkout" />

            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="mb-6 text-sm">
                    <ol className="flex items-center space-x-2 flex-wrap">
                        <li><Link href="/" className="text-gray-500 hover:text-orange-600 transition">Home</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        <li><Link href="/cart" className="text-gray-500 hover:text-orange-600 transition">Cart</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        <li className="text-gray-900">Checkout</li>
                    </ol>
                </nav>

                <h1 className="text-3xl font-bold text-gray-900 mb-8 font-['Poppins']">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column - Forms */}
                    <div className="space-y-6">
                        {/* Shipping Information Card with Shadow */}
                        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                            <h2 className="text-xl font-bold mb-6 font-['Poppins'] flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-orange-600" />
                                Shipping Information
                            </h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                            <input
                                                type="text"
                                                name="full_name"
                                                value={formData.full_name}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                        {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                                placeholder="Enter your email"
                                            />
                                        </div>
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            placeholder="0912 345 6789"
                                        />
                                    </div>
                                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            placeholder="House/Unit #, Street"
                                        />
                                    </div>
                                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City/Municipality *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            placeholder="Tagbilaran City"
                                        />
                                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Zip/Postal Code *</label>
                                        <input
                                            type="text"
                                            name="postal_code"
                                            value={formData.postal_code}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            placeholder="1100"
                                        />
                                        {errors.postal_code && <p className="text-red-500 text-xs mt-1">{errors.postal_code}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (Optional)</label>
                                    <textarea
                                        name="notes"
                                        rows="3"
                                        value={formData.notes}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        placeholder="Special instructions for delivery..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment Method Card with Shadow */}
                        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                            <h2 className="text-xl font-bold mb-6 font-['Poppins'] flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-orange-600" />
                                Payment Method
                            </h2>

                            <div className="space-y-4">
                                {/* Cash on Delivery Card */}
                                <div
                                    onClick={() => setPaymentMethod('cod')}
                                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-300'}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-5 h-5 rounded-full border-2 mt-1 flex-shrink-0 ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                                            {paymentMethod === 'cod' && <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <CreditCard className="w-5 h-5 text-gray-600" />
                                                <span className="font-semibold text-gray-900">Cash on Delivery</span>
                                            </div>
                                            <p className="text-sm text-gray-500">Pay when you receive</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Bank Transfer Card */}
                                <div
                                    onClick={() => setPaymentMethod('bank_transfer')}
                                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${paymentMethod === 'bank_transfer' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-300'}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-5 h-5 rounded-full border-2 mt-1 flex-shrink-0 ${paymentMethod === 'bank_transfer' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                                            {paymentMethod === 'bank_transfer' && <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <Building2 className="w-5 h-5 text-gray-600" />
                                                <span className="font-semibold text-gray-900">Bank Transfer</span>
                                            </div>
                                            <p className="text-sm text-gray-500">BDO, BPI</p>
                                        </div>
                                    </div>
                                </div>

                                {/* E-Wallet Card */}
                                <div
                                    onClick={() => setPaymentMethod('ewallet')}
                                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${paymentMethod === 'ewallet' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-300'}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-5 h-5 rounded-full border-2 mt-1 flex-shrink-0 ${paymentMethod === 'ewallet' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                                            {paymentMethod === 'ewallet' && <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <Wallet className="w-5 h-5 text-gray-600" />
                                                <span className="font-semibold text-gray-900">E-Wallet</span>
                                            </div>
                                            <p className="text-sm text-gray-500">GCash, PayMaya, PayPal</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bank Transfer Instructions */}
                            {paymentMethod === 'bank_transfer' && (
                                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <h3 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                                        <Building2 className="w-5 h-5" />
                                        Bank Transfer Instructions
                                    </h3>

                                    <div className="space-y-3">
                                        {/* BDO Account */}
                                        <div className="p-3 bg-white rounded-lg border border-blue-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">BDO Savings</span>
                                                <button
                                                    onClick={() => copyToClipboard('7054-1182-03', 'bdo')}
                                                    className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'bdo' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Account Number: <span className="font-mono font-semibold">7054-1182-03</span></p>
                                            <p className="text-sm text-gray-600">Account Name: KitchenCraft PH</p>
                                        </div>

                                        {/* BPI Account */}
                                        <div className="p-3 bg-white rounded-lg border border-blue-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">BPI Savings</span>
                                                <button
                                                    onClick={() => copyToClipboard('0987-2304-77', 'bpi')}
                                                    className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'bpi' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Account Number: <span className="font-mono font-semibold">0987-2304-77</span></p>
                                            <p className="text-sm text-gray-600">Account Name: KitchenCraft PH</p>
                                        </div>

                                        {/* Email for proof of payment */}
                                        <div className="p-3 bg-white rounded-lg border border-blue-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">Send Proof of Payment</span>
                                                <button
                                                    onClick={() => copyToClipboard('kitchencraftph@gmail.com', 'email')}
                                                    className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'email' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Email: <span className="font-mono">kitchencraftph@gmail.com</span></p>
                                            <p className="text-xs text-gray-500 mt-2">Please include your Order Number in the subject line.</p>
                                        </div>

                                        <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                                            <p className="text-xs text-yellow-700">
                                                <span className="font-semibold">Important:</span> After placing your order, please send your payment proof to kitchencraftph@gmail.com. Your order will be processed once payment is confirmed.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* E-Wallet Details with Important Note */}
                            {paymentMethod === 'ewallet' && (
                                <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                                    <h3 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                                        <Wallet className="w-5 h-5" />
                                        E-Wallet Payment Instructions
                                    </h3>

                                    <div className="space-y-3">
                                        {/* GCash */}
                                        <div className="p-3 bg-white rounded-lg border border-purple-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">GCash</span>
                                                <button
                                                    onClick={() => copyToClipboard('09123456789', 'gcash')}
                                                    className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'gcash' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Mobile Number: <span className="font-mono font-semibold">0912 345 6789</span></p>
                                            <p className="text-sm text-gray-600">Account Name: KitchenCraft PH</p>
                                        </div>

                                        {/* PayMaya */}
                                        <div className="p-3 bg-white rounded-lg border border-purple-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">PayMaya</span>
                                                <button
                                                    onClick={() => copyToClipboard('09129876543', 'paymaya')}
                                                    className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'paymaya' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Mobile Number: <span className="font-mono font-semibold">0912 987 6543</span></p>
                                            <p className="text-sm text-gray-600">Account Name: KitchenCraft PH</p>
                                        </div>

                                        {/* PayPal */}
                                        <div className="p-3 bg-white rounded-lg border border-purple-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">PayPal</span>
                                                <button
                                                    onClick={() => copyToClipboard('kitchencraftph@paypal.com', 'paypal')}
                                                    className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'paypal' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Email: <span className="font-mono">kitchencraftph@paypal.com</span></p>
                                            <p className="text-sm text-gray-600">Account Name: KitchenCraft PH</p>
                                        </div>

                                        {/* Email for proof of payment */}
                                        <div className="p-3 bg-white rounded-lg border border-purple-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-700">Send Proof of Payment</span>
                                                <button
                                                    onClick={() => copyToClipboard('kitchencraftph@gmail.com', 'email_ewallet')}
                                                    className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                    {copiedField === 'email_ewallet' ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-600">Email: <span className="font-mono">kitchencraftph@gmail.com</span></p>
                                            <p className="text-xs text-gray-500 mt-2">Please include your Order Number in the subject line.</p>
                                        </div>

                                        <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                                            <p className="text-xs text-yellow-700">
                                                <span className="font-semibold">Important:</span> After placing your order, please send your payment proof/screenshot to kitchencraftph@gmail.com. Your order will be processed once payment is confirmed.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column - Order Summary Card with Shadow */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-24 hover:shadow-lg transition-shadow duration-300">
                            <h2 className="text-xl font-bold mb-6 font-['Poppins'] flex items-center gap-2">
                                <Truck className="w-5 h-5 text-orange-600" />
                                Order Summary
                            </h2>

                            <div className="space-y-4">
                                {/* Order Items with Image */}
                                {cart?.items?.map((item, index) => (
                                    <div key={index} className="flex gap-4 pb-4 border-b">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            <img
                                                src={item.product.main_image || '/placeholder.jpg'}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-gray-800 text-sm">{item.product.name}</p>
                                            <p className="text-orange-600 font-bold mt-1">₱{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                ))}

                                <div className="border-t border-gray-200 my-2"></div>

                                <div className="flex justify-between items-center py-2">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="text-gray-900 font-medium">₱{formatPrice(subtotal)}</span>
                                </div>

                                <div className="flex justify-between items-center py-2">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-gray-900 font-medium">₱{formatPrice(shipping)}</span>
                                </div>

                                <div className="flex justify-between items-center py-2">
                                    <span className="text-gray-600">Payment</span>
                                    <span className="text-gray-900 font-medium">
                                        {paymentMethod === 'cod' && 'Cash on Delivery'}
                                        {paymentMethod === 'bank_transfer' && 'Bank Transfer'}
                                        {paymentMethod === 'ewallet' && 'E-Wallet'}
                                    </span>
                                </div>

                                <div className="border-t border-gray-200 my-2"></div>

                                <div className="flex justify-between items-center pt-2">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-xl font-bold text-orange-600">₱{formatPrice(total)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={submitting}
                                className="w-full mt-8 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition disabled:opacity-50"
                            >
                                {submitting ? 'Placing Order...' : 'Place Order'}
                            </button>

                            <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                                <Shield className="w-3 h-3" />
                                Your information is secure and encrypted
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
