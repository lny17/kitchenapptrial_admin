import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Twitter, MessageCircle, CheckCircle } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);

        // Simulate form submission - replace with actual API call
        setTimeout(() => {
            setSubmitting(false);
            setSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        }, 1000);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["123 Kitchen Street", "Makati City, Metro Manila", "Philippines 1200"],
            bgColor: "rgba(255, 107, 0, 0.1)",
            iconColor: "#FF6B00"
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["+63 912 345 6789", "+63 987 654 3210"],
            bgColor: "rgba(255, 107, 0, 0.1)",
            iconColor: "#FF6B00"
        },
        {
            icon: Mail,
            title: "Email Us",
            details: ["kitchencraftph@gmail.com", "support@kitchencraft.ph"],
            bgColor: "rgba(255, 107, 0, 0.1)",
            iconColor: "#FF6B00"
        },
        {
            icon: Clock,
            title: "Business Hours",
            details: ["Monday - Saturday: 9:00 AM - 6:00 PM", "Sunday: Closed"],
            bgColor: "rgba(255, 107, 0, 0.1)",
            iconColor: "#FF6B00"
        }
    ];

    const socialLinks = [
        { icon: Facebook, name: "Facebook", url: "https://facebook.com", color: "#1877F2", bgHover: "#166fe5" },
        { icon: Instagram, name: "Instagram", url: "https://instagram.com", color: "#E4405F", bgHover: "#c1353d" },
        { icon: Twitter, name: "Twitter", url: "https://twitter.com", color: "#1DA1F2", bgHover: "#1a8cd8" },
        { icon: MessageCircle, name: "Messenger", url: "https://m.me", color: "#0084FF", bgHover: "#0073e6" }
    ];

    return (
        <MainLayout>
            <Head title="Contact Us" />

            {/* Hero Section */}
            <section className="relative h-[600px] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("contact.jpg")' }}>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative container mx-auto px-4 h-full flex items-center justify-center z-10">
                    <div className="text-center max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-['Poppins']">Contact Us</h1>
                        <p className="text-lg text-gray-200 font-['Poppins']">
                            We'd love to hear from you! Get in touch with us for any questions or concerns.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-orange-50 transition-all duration-300 hover:shadow-lg group">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: info.bgColor }}>
                                    <info.icon className="w-8 h-8 transition-all duration-300" style={{ color: info.iconColor }} />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-['Poppins']">{info.title}</h3>
                                {info.details.map((detail, idx) => (
                                    <p key={idx} className="text-gray-600 font-['Poppins']">{detail}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="py-16" style={{ backgroundColor: '#FFF3E3' }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2 font-['Poppins']">Send Us a Message</h2>
                                <div className="w-20 h-1 bg-orange-500 rounded-full"></div>
                                <p className="text-gray-500 mt-3 font-['Poppins']">Fill out the form below and we'll get back to you as soon as possible.</p>
                            </div>

                            {submitted && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                    <p className="text-green-600 font-['Poppins']">Thank you for your message! We'll get back to you soon.</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-semibold mb-2 font-['Poppins']">Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-['Poppins']"
                                        placeholder="Juan Dela Cruz"
                                    />
                                </div>

                                <div className="mb-5">
                                    <label className="block text-gray-700 font-semibold mb-2 font-['Poppins']">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-['Poppins']"
                                        placeholder="juan@example.com"
                                    />
                                </div>

                                <div className="mb-5">
                                    <label className="block text-gray-700 font-semibold mb-2 font-['Poppins']">Subject *</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-['Poppins']"
                                        placeholder="Inquiry about product"
                                    />
                                </div>

                                <div className="mb-6">
                                    <label className="block text-gray-700 font-semibold mb-2 font-['Poppins']">Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-['Poppins'] resize-none"
                                        placeholder="Your message here..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-600 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 font-['Poppins'] shadow-md hover:shadow-lg"
                                >
                                    {submitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Map & Social Links */}
                        <div>
                            {/* Map */}
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 hover:shadow-2xl transition-shadow duration-300">
                                <div className="p-6 bg-gradient-to-r from-orange-50 to-white border-b border-gray-200">
                                    <h3 className="text-xl font-semibold text-gray-900 font-['Poppins']">Find Us Here</h3>
                                    <p className="text-gray-500 text-sm mt-1 font-['Poppins']">Visit our showroom to see our products in person</p>
                                </div>
                                <div className="h-72 w-full">
                                    <iframe
                                        title="Google Maps"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.145670750628!2d121.02029441483932!3d14.646434989716212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b70b2f1f0b6d%3A0x8c9e3d6c4b5a6e1f!2sMakati%20City%2C%20Metro%20Manila%2C%20Philippines!5e0!3m2!1sen!2sph!4v1648000000000!5m2!1sen!2sph"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>

                            {/* Social Media Links */}
                            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6 font-['Poppins'] text-center">Connect With Us</h3>
                                <div className="flex justify-center gap-5">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md"
                                            style={{ backgroundColor: social.color }}
                                        >
                                            <social.icon className="w-7 h-7 text-white" />
                                        </a>
                                    ))}
                                </div>
                                <p className="text-center text-gray-500 mt-6 font-['Poppins'] text-sm">
                                    Follow us on social media for updates and promotions!
                                </p>
                                <div className="flex justify-center gap-4 mt-6">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-orange-600">10K+</p>
                                        <p className="text-xs text-gray-500">Followers</p>
                                    </div>
                                    <div className="w-px bg-gray-300"></div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-orange-600">5K+</p>
                                        <p className="text-xs text-gray-500">Customers</p>
                                    </div>
                                    <div className="w-px bg-gray-300"></div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-orange-600">1000+</p>
                                        <p className="text-xs text-gray-500">Reviews</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Preview Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Poppins']">Frequently Asked Questions</h2>
                        <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto"></div>
                        <p className="text-gray-600 mt-4 font-['Poppins'] max-w-2xl mx-auto">
                            Find quick answers to common questions
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="p-6 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 group cursor-pointer">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-['Poppins'] group-hover:text-orange-600 transition-colors">How long does shipping take?</h3>
                            <p className="text-gray-500 font-['Poppins']">Delivery usually takes 2-3 business days within Metro Manila, and 3-5 business days for provincial areas.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 group cursor-pointer">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-['Poppins'] group-hover:text-orange-600 transition-colors">Do you offer warranty?</h3>
                            <p className="text-gray-500 font-['Poppins']">Yes, all our products come with a 2-year manufacturer warranty.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 group cursor-pointer">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-['Poppins'] group-hover:text-orange-600 transition-colors">What payment methods do you accept?</h3>
                            <p className="text-gray-500 font-['Poppins']">We accept Cash on Delivery, Bank Transfer, GCash, PayMaya, and PayPal.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 group cursor-pointer">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-['Poppins'] group-hover:text-orange-600 transition-colors">Can I return a product?</h3>
                            <p className="text-gray-500 font-['Poppins']">Yes, we have a 7-day return policy for defective products. Please contact our support team.</p>
                        </div>
                    </div>
                    <div className="text-center mt-10">
                        <Link
                            href="/faq"
                            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold font-['Poppins'] transition-colors"
                        >
                            View All FAQs
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-['Poppins']">Need Immediate Assistance?</h2>
                    <p className="text-white text-lg mb-8 font-['Poppins'] opacity-95">
                        Call our customer support hotline for urgent inquiries
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-5">
                        <a
                            href="tel:+639123456789"
                            className="inline-flex items-center justify-center gap-3 bg-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            style={{ color: '#FF6B00' }}
                        >
                            <Phone className="w-5 h-5" />
                            Call Us Now
                        </a>
                        <Link
                            href="/products"
                            className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-white hover:text-orange-600 text-white hover:shadow-lg transform hover:-translate-y-1"
                        >
                            Browse Products
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
