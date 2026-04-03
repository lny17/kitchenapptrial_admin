import React from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Heart, Target, Award, Users, Coffee, ChefHat, Clock, Star, CheckCircle, ShoppingBag, Truck, Shield, Zap } from 'lucide-react';

export default function About() {
    const whyChooseUs = [
        {
            icon: Truck,
            title: "Free Shipping",
            description: "Free shipping on all orders nationwide"
        },
        {
            icon: Shield,
            title: "2-Year Warranty",
            description: "All products come with 2-year warranty"
        },
        {
            icon: Zap,
            title: "Fast Delivery",
            description: "Delivery within 2-3 business days"
        },
        {
            icon: Award,
            title: "Premium Quality",
            description: "Only the best kitchen appliances"
        }
    ];

    const whatWeOffer = [
        {
            icon: Coffee,
            title: "Premium Coffee Makers",
            description: "From espresso machines to drip coffee makers"
        },
        {
            icon: ChefHat,
            title: "Professional Appliances",
            description: "Commercial-grade equipment for home use"
        },
        {
            icon: Clock,
            title: "Time-Saving Solutions",
            description: "Modern appliances that make cooking easier"
        },
        {
            icon: Star,
            title: "Top Rated Brands",
            description: "Carefully selected premium brands"
        }
    ];

    return (
        <MainLayout>
            <Head title="About Us" />

            {/* Hero Section */}
            <section className="relative h-[600px] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("about us.jpg")' }}>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative container mx-auto px-4 h-full flex items-center justify-center z-10">
                    <div className="text-center max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-['Poppins']">About Us</h1>
                        <p className="text-lg text-gray-200 font-['Poppins']">
                            Your trusted partner in creating the perfect kitchen experience
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-['Poppins']">Our Story</h2>
                        <p className="text-gray-600 leading-relaxed mb-6 font-['Poppins']">
                            Founded with a passion for culinary excellence, KitchenCraft PH has grown to become one of the Philippines'
                            most trusted kitchen appliance retailers. We believe that a well-equipped kitchen is the heart of every home,
                            where memories are created and shared over delicious meals.
                        </p>
                        <p className="text-gray-600 leading-relaxed font-['Poppins']">
                            Our journey began with a simple mission: to provide Filipino families with access to high-quality,
                            reliable kitchen appliances that combine functionality with modern design. Today, we're proud to serve
                            thousands of satisfied customers across the country.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Mission Section */}
            <section className="py-16" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
                                <Target className="w-8 h-8" style={{ color: '#FF6B00' }} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Our Mission</h2>
                            <p className="text-gray-600 leading-relaxed mb-4 font-['Poppins']">
                                To empower every Filipino home cook and professional chef with innovative, high-quality kitchen appliances
                                that make cooking enjoyable, efficient, and accessible to all.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-['Poppins']">
                                We are committed to providing exceptional customer service, competitive pricing, and products that
                                exceed expectations, ensuring that every meal prepared in your kitchen is a masterpiece.
                            </p>
                        </div>
                        <div className="rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="/blender.jpg"
                                alt="Our Mission"
                                className="w-full h-80 object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Offer Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">What We Offer</h2>
                        <p className="text-gray-600 font-['Poppins'] max-w-2xl mx-auto">
                            Discover our carefully curated selection of premium kitchen appliances
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {whatWeOffer.map((item, index) => (
                            <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
                                    <item.icon className="w-8 h-8" style={{ color: '#FF6B00' }} />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2 font-['Poppins']">{item.title}</h3>
                                <p className="text-gray-500 font-['Poppins']">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-16" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Why Choose Us?</h2>
                        <p className="text-gray-600 font-['Poppins'] max-w-2xl mx-auto">
                            What makes KitchenCraft PH the preferred choice for kitchen appliances
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {whyChooseUs.map((item, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
                                    <item.icon className="w-8 h-8" style={{ color: '#FF6B00' }} />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 font-['Poppins']">{item.title}</h3>
                                <p className="text-gray-500 font-['Poppins']">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Vision Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1 rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="/mixer.jpg"
                                alt="Our Vision"
                                className="w-full h-80 object-cover"
                            />
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
                                <Heart className="w-8 h-8" style={{ color: '#FF6B00' }} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Our Vision</h2>
                            <p className="text-gray-600 leading-relaxed mb-4 font-['Poppins']">
                                To be the leading kitchen appliance destination in the Philippines, inspiring every home to create
                                memorable culinary experiences through innovation, quality, and exceptional service.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-['Poppins']">
                                We envision a future where every kitchen is equipped with tools that bring joy to cooking,
                                making it easier for families to share healthy, delicious meals together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Our Core Values</h2>
                        <p className="text-gray-600 font-['Poppins'] max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl p-8 text-center shadow-md">
                            <CheckCircle className="w-12 h-12 mx-auto mb-4" style={{ color: '#FF6B00' }} />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 font-['Poppins']">Quality First</h3>
                            <p className="text-gray-500 font-['Poppins']">
                                We only offer products that meet our strict quality standards
                            </p>
                        </div>
                        <div className="bg-white rounded-xl p-8 text-center shadow-md">
                            <Users className="w-12 h-12 mx-auto mb-4" style={{ color: '#FF6B00' }} />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 font-['Poppins']">Customer Focus</h3>
                            <p className="text-gray-500 font-['Poppins']">
                                Your satisfaction is our top priority
                            </p>
                        </div>
                        <div className="bg-white rounded-xl p-8 text-center shadow-md">
                            <ShoppingBag className="w-12 h-12 mx-auto mb-4" style={{ color: '#FF6B00' }} />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 font-['Poppins']">Value for Money</h3>
                            <p className="text-gray-500 font-['Poppins']">
                                Competitive prices without compromising quality
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4 font-['Poppins']">Ready to Upgrade Your Kitchen?</h2>
                    <p className="text-white text-lg mb-8 font-['Poppins'] opacity-90">
                        Shop our collection of premium kitchen appliances today!
                    </p>
                    <Link
                        href="/products"
                        className="inline-block bg-white px-8 py-3 rounded-lg font-semibold transition duration-300 hover:bg-gray-100 shadow-lg transform hover:scale-105"
                        style={{ color: '#FF6B00' }}
                    >
                        Shop Now
                    </Link>
                </div>
            </section>
        </MainLayout>
    );
}
