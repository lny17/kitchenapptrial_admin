import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    ShoppingBag,
    DollarSign,
    Package,
    Users,
    Star,
    TrendingUp,
    AlertTriangle
} from 'lucide-react';

export default function Dashboard({ stats, recentOrders, topProducts, monthlySales, lowStockProducts }) {
    const statCards = [
        { name: 'Total Orders', value: stats.total_orders, icon: ShoppingBag, color: 'bg-blue-500' },
        { name: 'Total Revenue', value: `$${stats.total_revenue.toFixed(2)}`, icon: DollarSign, color: 'bg-green-500' },
        { name: 'Total Products', value: stats.total_products, icon: Package, color: 'bg-purple-500' },
        { name: 'Total Users', value: stats.total_users, icon: Users, color: 'bg-orange-500' },
        { name: 'Pending Reviews', value: stats.pending_reviews, icon: Star, color: 'bg-yellow-500' },
    ];

    const formatText = (text) =>
        text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

    return (
        <AdminLayout>
            <Head title="Dashboard" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">
                    Welcome back! Here's what's happening with your store.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">{stat.name}</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={`${stat.color} p-3 rounded-lg`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <div className="bg-white rounded-lg shadow-sm">
                    <div className="p-6 border-b">
                        <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                    </div>

                    <div className="divide-y">
                        {recentOrders.map((order) => (
                            <Link
                                key={order.id}
                                href={`/admin/orders/${order.id}`}
                                className="block p-4 hover:bg-gray-50 transition"
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            #{order.order_number}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {order.user?.name}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-medium text-gray-900">
                                            ${order.total.toFixed(2)}
                                        </p>

                                        <span
                                            className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                                                order.status === 'pending'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : order.status === 'processing'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : order.status === 'shipped'
                                                    ? 'bg-purple-100 text-purple-800'
                                                    : order.status === 'delivered'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {formatText(order.status)}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}

                        {recentOrders.length === 0 && (
                            <div className="p-4 text-center text-gray-500">
                                No recent orders
                            </div>
                        )}
                    </div>

                    <div className="p-4 border-t">
                        <Link href="/admin/orders" className="text-sm text-orange-600 hover:text-orange-700">
                            View all orders →
                        </Link>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-lg shadow-sm">
                    <div className="p-6 border-b">
                        <h2 className="text-lg font-semibold text-gray-900">Top Selling Products</h2>
                    </div>

                    <div className="divide-y">
                        {topProducts.map((product) => (
                            <div key={product.id} className="p-4">
                                <div className="flex justify-between items-center">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{product.name}</p>
                                        <p className="text-sm text-gray-500">SKU: {product.sku}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">
                                            {product.order_items_count} sold
                                        </p>
                                        <p className="font-medium text-gray-900">
                                            ${product.price.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {topProducts.length === 0 && (
                            <div className="p-4 text-center text-gray-500">
                                No products sold yet
                            </div>
                        )}
                    </div>
                </div>

                {/* Low Stock Alert */}
                {lowStockProducts.length > 0 && (
                    <div className="bg-white rounded-lg shadow-sm lg:col-span-2">
                        <div className="p-6 border-b">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                                <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
                                Low Stock Alert
                            </h2>
                        </div>

                        <div className="divide-y">
                            {lowStockProducts.map((product) => (
                                <div key={product.id} className="p-4">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium text-gray-900">{product.name}</p>
                                            <p className="text-sm text-gray-500">SKU: {product.sku}</p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm text-red-600 font-semibold">
                                                Only {product.stock} left in stock
                                            </p>

                                            <Link
                                                href={`/admin/products/${product.id}/edit`}
                                                className="text-sm text-orange-600 hover:text-orange-700"
                                            >
                                                Restock →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Monthly Sales */}
                <div className="bg-white rounded-lg shadow-sm lg:col-span-2">
                    <div className="p-6 border-b">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                            <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
                            Monthly Sales
                        </h2>
                    </div>

                    <div className="p-4 divide-y">
                        {monthlySales.length > 0 ? (
                            monthlySales.map((month) => (
                                <div key={month.month} className="py-3 flex justify-between">
                                    <span className="text-gray-700">{month.month}</span>
                                    <span className="font-semibold text-gray-900">
                                        ${month.total_sales.toFixed(2)}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="p-4 text-center text-gray-500">
                                No sales data available
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
