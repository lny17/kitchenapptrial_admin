import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import ProductCard from '@/Components/ProductCard';
import { ShoppingCart, Star, Minus, Plus, Check } from 'lucide-react';

export default function ProductsShow({ product, relatedProducts = [] }) {
    if (!product || !product.id) {
        return (
            <MainLayout>
                <div className="container mx-auto px-4 py-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
                    <Link href="/products" className="inline-block bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700">
                        Back to Products
                    </Link>
                </div>
            </MainLayout>
        );
    }

    const [quantity, setQuantity] = useState(1);
    const [addingToCart, setAddingToCart] = useState(false);
    const [addingToBuy, setAddingToBuy] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleAddToCart = () => {
        setAddingToCart(true);
        router.post('/cart/add', {
            product_id: product.id,
            quantity: quantity,
        }, {
            preserveScroll: true,
            onFinish: () => {
                setAddingToCart(false);
                // Show success notification
                setShowNotification(true);
                setTimeout(() => setShowNotification(false), 3000);

                // Emit event to update cart counter
                window.dispatchEvent(new CustomEvent('cartUpdated', {
                    detail: { count: 'update' }
                }));
            },
            onError: (errors) => {
                console.error('Error adding to cart:', errors);
                setAddingToCart(false);
            }
        });
    };

    const handleBuyNow = () => {
        setAddingToBuy(true);

        console.log('=== BUY NOW CLICKED ===');
        console.log('Product ID:', product.id);
        console.log('Quantity:', quantity);

        // Calculate totals
        const subtotal = product.price * quantity;
        const shipping = Math.round(subtotal * 0.15);
        const total = subtotal + shipping;

        // Send to backend via POST to store in Laravel session
        router.post('/buy-now', {
            product_id: product.id,
            quantity: quantity,
            price: product.price,
            product_name: product.name,
            product_image: product.main_image,
            product_category: product.category,
            subtotal: subtotal,
            shipping: shipping,
            total: total
        }, {
            preserveScroll: false,
            onFinish: () => {
                setAddingToBuy(false);
            },
            onSuccess: (response) => {
                // The response will handle redirect
                console.log('Buy now successful, redirecting...');
            },
            onError: (errors) => {
                console.error('Error:', errors);
                setAddingToBuy(false);
            }
        });
    };

    const averageRating = product.rating || 0;
    const reviewsCount = product.reviews_count || 0;
    const productImage = product.main_image || product.image || '/api/placeholder/600/400';

    const formatPrice = (price) => {
        return price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Use dynamic key features from product specifications
    const keyFeatures = product.specifications && product.specifications.length > 0
        ? product.specifications
        : [
            "High-quality materials",
            "Durable construction",
            "Easy to clean",
            "Energy efficient"
        ];

    const displayRelatedProducts = relatedProducts && relatedProducts.length > 0 ? relatedProducts : [];

    // Increase quantity
    const increaseQuantity = () => {
        if (quantity < product.stock) {
            setQuantity(quantity + 1);
        }
    };

    // Decrease quantity
    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    return (
        <MainLayout>
            <Head title={product.name} />

            <div className="container mx-auto px-4 py-8">
                {/* Success Notification */}
                {showNotification && (
                    <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in">
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5" />
                            <span>Product added to cart successfully!</span>
                        </div>
                    </div>
                )}

                {/* Breadcrumb */}
                <nav className="mb-6 text-sm">
                    <ol className="flex items-center space-x-2 flex-wrap">
                        <li><Link href="/" className="text-gray-500 hover:text-orange-600 transition">Home</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        <li><Link href="/products" className="text-gray-500 hover:text-orange-600 transition">Products</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        {product.category && (
                            <>
                                <li><Link href={`/products?category=${product.category.toLowerCase().replace(' ', '-')}`} className="text-gray-500 hover:text-orange-600 transition">{product.category}</Link></li>
                                <li><span className="text-gray-400">/</span></li>
                            </>
                        )}
                        <li className="text-gray-900 truncate max-w-[200px]">{product.name}</li>
                    </ol>
                </nav>

                {/* Product Details */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
                        {/* Product Image - Left Side */}
                        <div className="flex flex-col">
                            <div className="w-full rounded-lg overflow-hidden bg-gray-100">
                                <img
                                    src={productImage}
                                    alt={product.name}
                                    className="w-full object-cover"
                                    style={{ height: 'auto', maxHeight: '520px' }}
                                />
                            </div>
                        </div>

                        {/* Product Info - Right Side */}
                        <div className="flex flex-col">
                            {/* Category */}
                            {product.category && (
                                <p className="text-sm text-orange-600 font-medium font-['Poppins'] mb-2">
                                    {product.category}
                                </p>
                            )}

                            {/* Product Name */}
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 font-['Poppins']">
                                {product.name}
                            </h1>

                            {/* Rating with stars */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${
                                                i < Math.floor(averageRating)
                                                    ? 'text-yellow-400 fill-current'
                                                    : 'text-gray-300'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-500 font-['Poppins']">
                                    ({reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'})
                                </span>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                                {product.sale_price ? (
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl font-bold text-orange-600 font-['Poppins']">
                                            ₱{formatPrice(product.sale_price)}
                                        </span>
                                        <span className="text-lg text-gray-400 line-through">
                                            ₱{formatPrice(product.price)}
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-3xl font-bold text-orange-600 font-['Poppins']">
                                        ₱{formatPrice(product.price)}
                                    </span>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <p className="text-gray-600 text-sm font-['Poppins'] leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            {/* Key Features - Clean vertical list with check marks */}
                            <div className="border border-gray-200 rounded-xl p-4 mb-6 bg-white shadow-sm">
                                <h2 className="text-base font-semibold text-gray-900 mb-3 font-['Poppins']">Key Features:</h2>
                                <ul className="space-y-2">
                                    {keyFeatures.map((feature, index) => (
                                        <li key={index} className="text-gray-600 text-sm font-['Poppins'] flex items-center gap-2">
                                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Stock Status */}
                            <div className="mb-4">
                                {product.stock > 0 ? (
                                    <span className="text-green-600 font-semibold text-sm">✓ In Stock ({product.stock} available)</span>
                                ) : (
                                    <span className="text-red-600 font-semibold text-sm">Out of Stock</span>
                                )}
                            </div>

                            {/* Quantity Selector */}
                            {product.stock > 0 && (
                                <div className="mb-6">
                                    <label className="block text-gray-700 text-sm font-medium mb-2 font-['Poppins']">
                                        Quantity:
                                    </label>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={decreaseQuantity}
                                            className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition flex items-center justify-center"
                                            disabled={quantity <= 1}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-12 text-center text-gray-700 font-medium">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={increaseQuantity}
                                            className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition flex items-center justify-center"
                                            disabled={quantity >= product.stock}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Add to Cart and Buy Now Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={addingToCart || product.stock === 0}
                                    className="flex-1 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {addingToCart ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Adding...</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart className="w-5 h-5" />
                                            <span>Add to Cart</span>
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    disabled={addingToBuy || product.stock === 0}
                                    className="flex-1 bg-white text-gray-800 py-3 rounded-lg font-semibold transition border-2 border-orange-600 hover:bg-orange-600 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {addingToBuy ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-600"></div>
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        <span>Buy Now</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {displayRelatedProducts.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold mb-6 font-['Poppins'] text-gray-900">You May Also Like</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {displayRelatedProducts.map(relatedProduct => (
                                <ProductCard key={relatedProduct.id} product={relatedProduct} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Add CSS animation */}
            <style jsx>{`
                @keyframes slide-in {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                .animate-slide-in {
                    animation: slide-in 0.3s ease-out;
                }
            `}</style>
        </MainLayout>
    );
}
