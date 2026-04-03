import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Truck, Shield, Zap, Award, ShoppingCart } from 'lucide-react';

export default function Home() {
    const [addingToCart, setAddingToCart] = useState({});

    const benefits = [
        { icon: Truck, title: "Free Shipping", description: "On all orders" },
        { icon: Shield, title: "2-Year Warranty", description: "On all products" },
        { icon: Zap, title: "Fast Delivery", description: "Delivery 2-3 business days" },
        { icon: Award, title: "Top Quality", description: "Premium brands only" }
    ];

    const featuredProducts = [
        {
            id: 1,
            name: "Professional Blender Pro 3000",
            price: 2190,
            image: "/Professional Blender Pro 3000.jpg",
            category: "Blender"
        },
        {
            id: 2,
            name: "Premium Electric Kettle",
            price: 2956,
            image: "/Kettles logo.jpg",
            category: "Kettles"
        },
        {
            id: 3,
            name: "Stainless Steel 4-Slice Toaster",
            price: 4731,
            image: "/stainless steel toaster 4-slice.jpg",
            category: "Toasters"
        },
        {
            id: 4,
            name: "Espresso Machine Professional",
            price: 23656,
            image: "/Espresso Machine Professional.jpg",
            category: "Coffee Makers"
        }
    ];

    const categories = [
        { name: "Blenders", image: "Compact Hand Blender Set.jpg" },
        { name: "Coffee Makers", image: "Smart Coffee Maker Deluxe.jpg" },
        { name: "Toasters", image: "stainless steel toaster 4-slice.jpg" },
        { name: "Stand Mixers", image: "Stand Mixer Elite 800W.jpg" },
        { name: "Air Fryers", image: "Digital Air Fryer XXL.jpg" },
        { name: "Food Processors", image: "Multi-Function Food Processor.jpg" },
        { name: "Kettles", image: "Kettles logo.jpg" },
        { name: "Microwaves", image: "Microwave Oven 900W.jpg" },
        { name: "Juicers", image: "Cold Press Juicer Pro.jpg" },
        { name: "Rice Cookers", image: "Smart Rice Cooker 10-Cup.jpg" }
    ];

    const handleAddToCart = (productId, productName, productPrice) => {
        setAddingToCart(prev => ({ ...prev, [productId]: true }));

        router.post('/cart/add', {
            product_id: productId,
            quantity: 1,
        }, {
            preserveScroll: true,
            onFinish: () => {
                setAddingToCart(prev => ({ ...prev, [productId]: false }));
                // Emit event to update cart counter
                window.dispatchEvent(new CustomEvent('cartUpdated', {
                    detail: { count: 'update' }
                }));
            },
            onError: (errors) => {
                console.error('Error adding to cart:', errors);
                setAddingToCart(prev => ({ ...prev, [productId]: false }));
            }
        });
    };

    return (
        <MainLayout>
            <Head title="Home" />

            {/* Hero Section */}
            <section className="relative h-[700px] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/Modern kitchen with wood accents.png")' }}>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative container mx-auto px-4 h-full flex items-start pt-32 md:pt-40 z-10">
                    <div className="max-w-2xl text-left">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight font-['Poppins']">
                            Elevate Your <span style={{ color: '#FF6B00' }}>Kitchen</span><br />Experience
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 mb-8 font-['Poppins']">
                            Discover our premium collection of kitchen appliances.
                            From professional-grade stand mixers to smart coffee machines — cook, bake, and brew like a pro.
                        </p>
                        <Link href="/products" className="inline-flex items-center text-white px-8 py-3 rounded-lg font-semibold transition duration-300 transform hover:scale-105" style={{ backgroundColor: '#FF6B00' }}>
                            Shop Now
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-12" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: 'rgba(255, 107, 0, 0.46)' }}>
                                    <benefit.icon className="w-8 h-8" style={{ color: '#FF6B00' }} />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-1 font-['Poppins']">{benefit.title}</h3>
                                <p className="text-gray-500 font-['Poppins']">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Featured Products</h2>
                        <p className="text-gray-600 font-['Poppins'] max-w-2xl mx-auto">Our most popular kitchen appliances, loved by thousands of customers</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="group relative rounded-xl overflow-hidden shadow-lg h-[550px]">
                            <div className="relative overflow-hidden h-full">
                                <img src="/Professional Blender Pro 3000.jpg" alt="Featured Kitchen Appliances" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6">
                                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-3 font-['Poppins']" style={{ backgroundColor: '#FF6B00', color: 'white' }}>Blender</span>
                                        <h3 className="text-2xl font-bold text-white mb-2 font-['Poppins']">Professional Blender Pro 3000</h3>
                                        <p className="text-3xl font-bold mb-4 font-['Poppins']" style={{ color: '#FF6B00' }}>₱2,190.00</p>
                                        <button
                                            onClick={() => handleAddToCart(8, "Professional Blender Pro 3000", 2190)}
                                            disabled={addingToCart[8]}
                                            className="px-6 py-2 rounded-lg font-semibold transition duration-300 font-['Poppins'] flex items-center gap-2 mx-auto"
                                            style={{ backgroundColor: '#FF6B00', color: 'white' }}
                                        >
                                            {addingToCart[8] ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                                    Adding...
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCart className="w-4 h-4" />
                                                    Add to Cart
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {featuredProducts.map((product) => (
                                <div key={product.id} className="group relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 aspect-square">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                                        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 w-full">
                                            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 font-['Poppins']" style={{ backgroundColor: '#FF6B00', color: 'white' }}>{product.category}</span>
                                            <h3 className="text-base md:text-lg font-bold text-white mb-1 font-['Poppins'] px-2">{product.name}</h3>
                                            <p className="text-lg md:text-xl font-bold mb-3 font-['Poppins']" style={{ color: '#FF6B00' }}>₱{product.price.toFixed(2)}</p>
                                            <button
                                                onClick={() => handleAddToCart(product.id, product.name, product.price)}
                                                disabled={addingToCart[product.id]}
                                                className="px-4 py-1.5 rounded-lg font-semibold text-sm transition duration-300 font-['Poppins'] flex items-center gap-2 mx-auto"
                                                style={{ backgroundColor: '#FF6B00', color: 'white', border: 'none' }}
                                            >
                                                {addingToCart[product.id] ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                                                        Adding...
                                                    </>
                                                ) : (
                                                    <>
                                                        <ShoppingCart className="w-3 h-3" />
                                                        Add to Cart
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/products" className="inline-block px-8 py-3 rounded-lg font-semibold transition duration-300 font-['Poppins'] border-2" style={{ color: '#FF6B00', borderColor: '#FF6B00', backgroundColor: 'transparent' }}>
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Shop by Category Section */}
            <section className="py-12" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <p className="text-sm font-semibold text-center mb-2 font-['Poppins'] tracking-wider" style={{ color: '#FF6B00' }}>BROWSE BY CATEGORY</p>
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-4 font-['Poppins']">Shop by Category</h2>
                    <p className="text-gray-600 text-center mb-12 font-['Poppins'] max-w-2xl mx-auto">Find exactly what you're looking for</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                        {categories.map((category) => (
                            <Link key={category.name} href={`/products?category=${category.name.toLowerCase().replace(' ', '-')}`} className="group text-center">
                                <div className="bg-white rounded-lg overflow-hidden transition duration-300 group-hover:bg-orange-50 shadow-sm hover:shadow-md">
                                    <div className="w-full h-40 overflow-hidden">
                                        <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="p-4">
                                        <span className="text-gray-700 group-hover:text-gray-900 font-medium font-['Poppins']">{category.name}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="relative h-[450px] lg:h-[550px] order-1">
                        <img src="/Warm gradient with textured noise.png" alt="Kitchen Background" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                            <div className="max-w-md text-center">
                                <div className="inline-block mb-6">
                                    <div className="bg-gradient-to-r from-orange-100/40 to-orange-100/40 backdrop-blur-md rounded-full px-4 py-1.5 border border-white/30 shadow-sm">
                                        <span className="text-base mr-1.5">🎉</span>
                                        <span className="text-xs font-semibold font-['Poppins'] tracking-wider text-white">Limited Time Offer</span>
                                    </div>
                                </div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-['Poppins'] leading-tight">Ready to Upgrade Your Kitchen?</h2>
                                <p className="text-gray-100 text-base md:text-lg mb-8 font-['Poppins']">Shop now and get 10% off your first order!</p>
                                <div className="flex justify-center">
                                    <Link href="/products" className="inline-block bg-white px-8 py-3 rounded-lg font-semibold transition duration-300 font-['Poppins'] hover:bg-gray-100 shadow-lg transform hover:scale-105" style={{ color: '#FF6B00' }}>Shop Now & Save</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[450px] lg:h-[550px] order-2">
                        <img src="/2nd pic.jpg" alt="Modern Kitchen" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20"></div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
