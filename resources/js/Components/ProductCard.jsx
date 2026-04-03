import React from 'react';
import { Link } from '@inertiajs/react';
import { Star } from 'lucide-react';

export default function ProductCard({ product }) {
    const productImage = product.main_image || product.image || '/api/placeholder/400/300';
    // FIX: Use ID instead of slug kay ang route kay /products/{id}
    const productLink = `/products/${product.id}`;
    const averageRating = product.rating || 0;
    const reviewsCount = product.reviews_count || 0;

    const formatPrice = (price) => {
        return price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    return (
        <Link href={productLink} className="group block">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                        src={productImage}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.sale_price && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-0.5 rounded text-xs font-semibold">
                            Sale
                        </div>
                    )}
                    {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                            <span className="text-white font-semibold text-xs">Out of Stock</span>
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="p-3">
                    {/* Category */}
                    <p className="text-xs text-gray-400 font-['Poppins'] mb-1">
                        {product.category}
                    </p>

                    {/* Product Name */}
                    <h3 className="font-semibold text-gray-800 text-sm font-['Poppins'] mb-1 leading-tight line-clamp-2">
                        {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-xs font-['Poppins'] mb-2 line-clamp-2 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Price and Rating */}
                    <div className="flex items-center justify-between">
                        <div>
                            {product.sale_price ? (
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-bold text-orange-600 font-['Poppins']">
                                        ₱{formatPrice(product.sale_price)}
                                    </span>
                                    <span className="text-xs text-gray-400 line-through">
                                        ₱{formatPrice(product.price)}
                                    </span>
                                </div>
                            ) : (
                                <span className="text-sm font-bold text-orange-600 font-['Poppins']">
                                    ₱{formatPrice(product.price)}
                                </span>
                            )}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1">
                            <div className="flex items-center gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-3 h-3 ${
                                            i < Math.floor(averageRating)
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-300'
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-xs text-gray-500 font-['Poppins']">
                                {averageRating.toFixed(1)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
