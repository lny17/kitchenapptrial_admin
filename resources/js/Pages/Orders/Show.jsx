import React from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { CheckCircle, Package, Calendar, MapPin, Mail, CreditCard, Clock } from 'lucide-react';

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
            day: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            paid: 'bg-green-100 text-green-800',
            shipped: 'bg-purple-100 text-purple-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status?.toLowerCase()] || 'bg-gray-100 text-gray-800';
    };

    const getStatusText = (status) => {
        const texts = {
            pending: 'Pending',
            processing: 'Processing',
            paid: 'Paid',
            shipped: 'Shipped',
            delivered: 'Delivered',
            cancelled: 'Cancelled',
        };
        return texts[status?.toLowerCase()] || status || 'Pending';
    };

    const getEstimatedDelivery = () => {
        if (!order?.created_at) return 'Processing...';
        const orderDate = new Date(order.created_at);
        const estimatedDate = new Date(orderDate);
        estimatedDate.setDate(orderDate.getDate() + 7);
        return estimatedDate.toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (!order) {
        return (
            <MainLayout>
                <div className="min-h-screen py-12 px-4 bg-gray-50">
                    <div className="container mx-auto max-w-4xl">
                        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                            <h1 className="text-xl font-bold text-gray-800">Order Not Found</h1>
                            <Link href="/products" className="mt-4 inline-block bg-orange-600 text-white px-6 py-2 rounded-lg">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <Head title={`Order Confirmation - ${order.order_number || 'Order'}`} />

            <div className="min-h-screen py-12 px-4 bg-gray-50">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        {/* Header */}
                        <div className="text-center py-8 px-6 border-b border-gray-100" style={{ background: 'linear-gradient(135deg, #FFA500 0%, #F15933 100%)' }}>
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-10 h-10" style={{ color: '#F15933' }} />
                            </div>
                            <h1 className="text-2xl font-bold text-white mb-2">Order Confirmed!</h1>
                            <p className="text-white opacity-90">Thank you for your purchase! Your order has been successfully placed and is being processed.</p>
                        </div>

                        {/* Order Details */}
                        <div className="p-6 border-b border-gray-100">
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-orange-600" />
                                    Order Details
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Order Number</p>
                                        <p className="font-semibold text-gray-900 break-all">{order.order_number}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Order Date</p>
                                        <p className="font-semibold text-gray-900">{formatDate(order.created_at)}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Status</p>
                                        <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                                            {getStatusText(order.status)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                                        <p className="font-bold text-xl text-orange-600">₱{formatPrice(order.total)}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            Estimated Delivery
                                        </p>
                                        <p className="font-semibold text-gray-900">{getEstimatedDelivery()}</p>
                                        <p className="text-xs text-gray-400">(5-7 business days)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping & Payment */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 border-b border-gray-100">
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-orange-600" />
                                    Shipping Address
                                </h3>
                                <div className="space-y-1 text-gray-600">
                                    <p className="font-medium">{order.shipping_full_name}</p>
                                    <p>{order.shipping_address}</p>
                                    <p>{order.shipping_city}</p>
                                    <p>{order.shipping_phone}</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-orange-600" />
                                    Payment Method
                                </h3>
                                <p className="text-gray-600 capitalize">
                                    {order.payment_method === 'cod' ? 'Cash on Delivery' :
                                     order.payment_method === 'bank_transfer' ? 'Bank Transfer' : 'E-Wallet'}
                                </p>
                                <p className={`text-sm mt-2 ${order.payment_status === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {order.payment_status === 'paid' ? '✓ Paid' : '⏳ Pending Payment'}
                                </p>
                            </div>
                        </div>

                        {/* Items Ordered */}
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Package className="w-4 h-4 text-orange-600" />
                                Items Ordered ({order.items?.length || 0})
                            </h3>
                            <div className="space-y-4">
                                {order.items && order.items.length > 0 ? (
                                    order.items.map((item, index) => (
                                        <div key={index} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                <img
                                                    src={item.product?.main_image || '/placeholder.jpg'}
                                                    alt={item.product_name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => { e.target.src = '/placeholder.jpg'; }}
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-gray-800">{item.product_name}</h4>
                                                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                                <p className="text-sm text-orange-600 font-semibold">₱{formatPrice(item.price)} each</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-900">₱{formatPrice(item.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        No items found in this order.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="p-6 border-b border-gray-100">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-semibold text-gray-900">₱{formatPrice(order.subtotal)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-semibold text-gray-900">₱{formatPrice(order.shipping_fee)}</span>
                                </div>
                                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                                    <span className="text-gray-900 font-bold">Total</span>
                                    <span className="font-bold text-orange-600 text-xl">₱{formatPrice(order.total)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Email Confirmation */}
                        <div className="p-6 border-b border-gray-100">
                            <div className="rounded-xl p-4 text-center" style={{ backgroundColor: '#FFF3E3' }}>
                                <Mail className="w-5 h-5 text-orange-500 inline-block mr-2 mb-1" />
                                <span className="text-sm text-gray-700">
                                    A confirmation email has been sent to <strong>{order.shipping_email}</strong>. You will receive shipping updates once your order is dispatched.
                                </span>
                            </div>
                        </div>

                       {/* Action Buttons */}
<div className="p-6 flex justify-center gap-4">
    <Link
        href="/orders"
        className="px-6 py-2 border border-orange-600 rounded-lg text-gray-700 font-bold hover:bg-orange-600 hover:text-white transition"
    >
        Track My Order
    </Link>
    <Link
        href="/products"
        className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition"
    >
        Continue Shopping
    </Link>
</div>
                        {/* Payment Instructions */}
                        {(order.payment_method === 'bank_transfer' || order.payment_method === 'ewallet') && order.payment_status === 'pending' && (
                            <div className="p-6 bg-yellow-50 border-t border-yellow-200">
                                <h3 className="font-semibold text-yellow-800 mb-3">Payment Instructions</h3>
                                {order.payment_method === 'bank_transfer' && (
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
                                {order.payment_method === 'ewallet' && (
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
                </div>
            </div>
        </MainLayout>
    );
}
