import React, { useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { CheckCircle, Package, Truck, Calendar, MapPin, Phone, Mail } from 'lucide-react';

export default function OrderConfirmation({ order }) {
    const formatPrice = (price) => {
        return price?.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) || '0.00';
    };

    const formatDate = (date) => {
        if (!date) return '';
        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <MainLayout>
            <Head title={`Order Confirmation - ${order?.order_number || 'Order'}`} />

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Success Message */}
                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-green-800 mb-2">Order Confirmed!</h1>
                    <p className="text-green-700">Thank you for your purchase! Your order has been successfully placed and is being processed.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column - Order Details */}
                    <div className="space-y-6">
                        {/* Order Number and Status */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="mb-4">
                                <p className="text-sm text-gray-500">Order Number</p>
                                <p className="text-lg font-semibold text-gray-900">{order?.order_number}</p>
                            </div>
                            <div className="mb-4">
                                <p className="text-sm text-gray-500">Status</p>
                                <p className="text-lg font-semibold text-green-600">Processing</p>
                            </div>
                            <div className="mb-4">
                                <p className="text-sm text-gray-500">Order Date</p>
                                <p className="text-lg font-semibold text-gray-900">{formatDate(order?.created_at)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Amount</p>
                                <p className="text-2xl font-bold text-orange-600">₱{formatPrice(order?.total)}</p>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                            <div className="space-y-1 text-gray-600">
                                <p className="font-medium">{order?.shipping_full_name}</p>
                                <p>{order?.shipping_address}</p>
                                <p>{order?.shipping_city}</p>
                                <p>{order?.shipping_phone}</p>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
                            <p className="text-gray-600 capitalize">
                                {order?.payment_method === 'cod' ? 'Cash on Delivery' :
                                 order?.payment_method === 'bank_transfer' ? 'Bank Transfer' : 'E-Wallet'}
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Order Items */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-4">Items Ordered ({order?.items?.length || 0})</h3>
                            <div className="space-y-4">
                                {order?.items?.map((item, index) => (
                                    <div key={index} className="pb-4 border-b last:border-0">
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                <img
                                                    src={item.product?.main_image || '/placeholder.jpg'}
                                                    alt={item.product_name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-gray-800">{item.product_name}</h4>
                                                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                                <p className="text-sm text-orange-600 font-semibold">₱{formatPrice(item.price)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="text-gray-900">₱{formatPrice(order?.subtotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-gray-900">₱{formatPrice(order?.shipping_fee)}</span>
                                </div>
                                <div className="border-t pt-3 mt-3">
                                    <div className="flex justify-between font-bold">
                                        <span className="text-gray-900">Total</span>
                                        <span className="text-orange-600 text-xl">₱{formatPrice(order?.total)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Email Confirmation Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    <p>A confirmation email has been sent to <strong>{order?.shipping_email}</strong>. You will receive shipping updates once your order is dispatched.</p>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex justify-center gap-4">
                    <Link
                        href="/orders"
                        className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                    >
                        Track My Order
                    </Link>
                    <Link
                        href="/products"
                        className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>

                {/* Payment Instructions */}
                {(order?.payment_method === 'bank_transfer' || order?.payment_method === 'ewallet') && order?.payment_status === 'pending' && (
                    <div className="mt-6 bg-yellow-50 rounded-lg shadow-md p-6 border border-yellow-200">
                        <h3 className="font-semibold text-yellow-800 mb-3">Payment Instructions</h3>
                        {order?.payment_method === 'bank_transfer' && (
                            <div className="space-y-2 text-sm">
                                <p>Please send your payment to:</p>
                                <div className="p-3 bg-white rounded">
                                    <p><strong>BDO Savings:</strong> 7054-1182-03</p>
                                    <p><strong>BPI Savings:</strong> 0987-2304-77</p>
                                    <p><strong>Account Name:</strong> KitchenCraft PH</p>
                                </div>
                                <p className="mt-2">After payment, send your proof to: <strong>kitchencraftph@gmail.com</strong></p>
                            </div>
                        )}
                        {order?.payment_method === 'ewallet' && (
                            <div className="space-y-2 text-sm">
                                <p>Please send your payment to:</p>
                                <div className="p-3 bg-white rounded">
                                    <p><strong>GCash:</strong> 0912 345 6789</p>
                                    <p><strong>PayMaya:</strong> 0912 987 6543</p>
                                    <p><strong>PayPal:</strong> kitchencraftph@paypal.com</p>
                                    <p><strong>Account Name:</strong> KitchenCraft PH</p>
                                </div>
                                <p className="mt-2">After payment, send your screenshot to: <strong>kitchencraftph@gmail.com</strong></p>
                            </div>
                        )}
                        <p className="text-xs text-yellow-700 mt-3">Please include your Order Number in the subject line.</p>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
