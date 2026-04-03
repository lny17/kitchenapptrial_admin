import React, { useState, useRef, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Search, ChevronDown, Star } from 'lucide-react';

export default function ProductsIndex({ products = [] }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showSortDropdown, setShowSortDropdown] = useState(false);
    const productsPerPage = 9;
    const sortDropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target)) {
                setShowSortDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // All categories
    const allCategories = [
        "All Categories",
        "Blenders",
        "Coffee Makers",
        "Toasters",
        "Stand Mixers",
        "Air Fryers",
        "Food Processors",
        "Kettles",
        "Microwaves",
        "Juicers",
        "Rice Cookers"
    ];

    // Sample data with 12 products
    const allProducts = products.length > 0 ? products : [
        {
            id: 1,
            slug: "cold-press-juicer-pro",
            name: "Cold Press Juicer Pro",
            description: "Slow masticating juicer for maximum nutrient extraction. Quiet operation and easy to clean. Perfect for fruits, vegetables, and leafy greens.",
            price: 14784.53,
            main_image: "/Cold Press Juicer Pro.jpg",
            category: "Juicers",
            rating: 4.5,
            reviews_count: 128
        },
        {
            id: 2,
            slug: "compact-hand-blender",
            name: "Compact Hand Blender Set",
            description: "Immersion hand blender with variable speed control. Includes whisk attachment and chopper bowl. Perfect for soups, sauces, and baby food.",
            price: 3547.84,
            main_image: "/Compact Hand Blender Set.jpg",
            category: "Blenders",
            rating: 4.8,
            reviews_count: 95
        },
        {
            id: 3,
            slug: "digital-air-fryer-xxl",
            name: "Digital Air Fryer XXL",
            description: "Large capacity air fryer with digital touchscreen. Cook healthier meals with 85% less fat. 8 preset cooking programs and adjustable temperature.",
            price: 9461.89,
            main_image: "/Digital Air Fryer XXL.jpg",
            category: "Air Fryers",
            rating: 4.2,
            reviews_count: 67
        },
        {
            id: 4,
            slug: "electric-kettle-quick-boil",
            name: "Electric Kettle Quick Boil",
            description: "Fast-boiling electric kettle with 1.7L capacity. Automatic shut-off and boil-dry protection. Elegant brushed stainless steel finish.",
            price: 2956.43,
            main_image: "/Electric Kettle Quick Boil.jpg",
            category: "Kettles",
            rating: 4.9,
            reviews_count: 203
        },
        {
            id: 5,
            slug: "espresso-machine-professional",
            name: "Espresso Machine Professional",
            description: "Semi-automatic espresso machine with 15-bar pump. Create café-quality espresso, cappuccino, and latte at home. Milk frother included.",
            price: 23655.60,
            main_image: "/Espresso Machine Professional.jpg",
            category: "Coffee Makers",
            rating: 4.7,
            reviews_count: 156
        },
        {
            id: 6,
            slug: "microwave-oven-900w",
            name: "Microwave Oven 900W",
            description: "Countertop microwave with 900W power and 0.9 cu ft capacity. 10 power levels and 6 quick-cook presets. LED display and child lock.",
            price: 7687.67,
            main_image: "/Microwave Oven 900W.jpg",
            category: "Microwaves",
            rating: 4.6,
            reviews_count: 89
        },
        {
            id: 7,
            slug: "multi-function-food-processor",
            name: "Multi-Function Food Processor",
            description: "Versatile food processor with 12-cup capacity. Slice, dice, chop, and puree with multiple blades and discs. Powerful 720W motor.",
            price: 11236.10,
            main_image: "/Multi-Function Food Processor.jpg",
            category: "Food Processors",
            rating: 4.8,
            reviews_count: 45
        },
        {
            id: 8,
            slug: "professional-blender-pro-3000",
            name: "Professional Blender Pro 3000",
            description: "Immersion hand blender with variable speed control. Includes whisk attachment and chopper bowl. Perfect for soups, sauces, and baby food.",
            price: 2190.00,
            main_image: "/Professional Blender Pro 3000.jpg",
            category: "Blenders",
            rating: 4.8,
            reviews_count: 112
        },
        {
            id: 9,
            slug: "smart-coffee-maker-deluxe",
            name: "Smart Coffee Maker Deluxe",
            description: "Programmable coffee maker with built-in grinder. Brew perfect coffee every time with customizable strength settings and auto-start timer.",
            price: 11827.51,
            main_image: "/Smart Coffee Maker Deluxe.jpg",
            category: "Coffee Makers",
            rating: 4.7,
            reviews_count: 78
        },
        {
            id: 10,
            slug: "smart-rice-cooker-10-cup",
            name: "Smart Rice Cooker 10-Cup",
            description: "Multi-functional rice cooker with fuzzy logic technology. Cook perfect rice every time. Includes steamer basket and slow cook function.",
            price: 7096.27,
            main_image: "/Smart Rice Cooker 10-Cup.jpg",
            category: "Rice Cookers",
            rating: 4.4,
            reviews_count: 56
        },
        {
            id: 11,
            slug: "stainless-steel-4-slice-toaster",
            name: "Stainless Steel 4-Slice Toaster",
            description: "Modern 4-slice toaster with extra-wide slots. Features 6 browning settings, bagel and defrost functions. Sleek stainless steel design.",
            price: 4730.65,
            main_image: "/stainless steel toaster 4-slice.jpg",
            category: "Toasters",
            rating: 4.9,
            reviews_count: 94
        },
        {
            id: 12,
            slug: "stand-mixer-elite-800w",
            name: "Stand Mixer Elite 800W",
            description: "Powerful stand mixer with 800W motor and 5.5L stainless steel bowl. Includes dough hook, whisk, and beater attachments. 6-speed control.",
            price: 17741.55,
            main_image: "/Stand Mixer Elite 800W.jpg",
            category: "Stand Mixers",
            rating: 4.6,
            reviews_count: 142
        }
    ];

    // Filter products by category and search
    let filteredProducts = [...allProducts];

    // Category filter
    if (selectedCategory && selectedCategory !== "All Categories") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === selectedCategory
        );
    }

    // Search filter
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Sort products
    if (sortBy === 'price_low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Pagination calculations
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const handleSearch = (e) => {
        e.preventDefault();
        setCurrentPage(1);
    };

    const handleSort = (value) => {
        setSortBy(value);
        setCurrentPage(1);
        setShowSortDropdown(false);
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSortBy('');
        setSelectedCategory('');
        setCurrentPage(1);
    };

    const goToPage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisible = 5;
        let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let end = Math.min(totalPages, start + maxVisible - 1);

        if (end - start + 1 < maxVisible) {
            start = Math.max(1, end - maxVisible + 1);
        }

        for (let i = start; i <= end; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };

    const formatPrice = (price) => {
        return price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    return (
        <MainLayout>
            <Head title="Products" />

            <div className="container mx-auto px-4 py-8">
                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900 font-['Poppins'] mb-2">Kitchen Appliances</h1>

                {/* Product Count - Below the title */}
                <p className="text-gray-500 text-sm mb-8">
                    {filteredProducts.length} products found
                </p>

                {/* Main Content - Sidebar + Products */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Categories */}
                    <div className="lg:w-56 flex-shrink-0">
                        <div className="bg-white rounded-lg shadow-sm p-4">
                            <h2 className="text-base font-semibold text-gray-900 mb-3 font-['Poppins']">All Categories</h2>
                            <div className="space-y-1">
                                {allCategories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => handleCategorySelect(category)}
                                        className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 font-['Poppins'] text-sm ${
                                            selectedCategory === category
                                                ? 'bg-orange-600 text-white'
                                                : 'text-gray-600 hover:bg-orange-100 hover:text-orange-600'
                                        }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            {(selectedCategory || searchTerm || sortBy) && (
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 w-full px-3 py-2 text-sm text-orange-600 hover:text-orange-700 font-medium border border-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200"
                                >
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right Side - Products */}
                    <div className="flex-1">
                        {/* Search and Sort Row */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8 items-center justify-between">
                            {/* Search Bar */}
                            <div className="w-full sm:w-80">
                                <form onSubmit={handleSearch}>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            value={searchTerm}
                                            onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setCurrentPage(1);
                                            }}
                                            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 font-['Poppins'] text-sm"
                                        />
                                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                    </div>
                                </form>
                            </div>

                            {/* Sort Dropdown */}
                            <div className="relative w-48">
                                <select
                                    value={sortBy}
                                    onChange={(e) => handleSort(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 font-['Poppins'] appearance-none pr-8 text-sm bg-white"
                                >
                                    <option value="">Featured</option>
                                    <option value="price_low">Price: Low to High</option>
                                    <option value="price_high">Price: High to Low</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>
                        </div>

                        {/* Products Grid */}
                        {currentProducts.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg">
                                <p className="text-gray-500 text-lg">No products found matching "{searchTerm}".</p>
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 text-orange-600 hover:text-orange-700 font-semibold"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {currentProducts.map((product) => (
                                        <Link
                                            key={product.id}
                                            href={`/products/${product.id}`}
                                            className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
                                        >
                                            <div className="flex flex-col">
                                                {/* Product Image */}
                                                <div className="w-full h-48 overflow-hidden bg-gray-100">
                                                    <img
                                                        src={product.main_image}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                    />
                                                </div>

                                                {/* Product Info */}
                                                <div className="p-4">
                                                    {/* Category */}
                                                    <p className="text-xs text-gray-400 font-['Poppins'] mb-1">
                                                        {product.category}
                                                    </p>

                                                    {/* Product Name */}
                                                    <h3 className="font-semibold text-gray-800 text-base font-['Poppins'] mb-2 line-clamp-1">
                                                        {product.name}
                                                    </h3>

                                                    {/* Description */}
                                                    <p className="text-gray-500 text-xs font-['Poppins'] mb-3 line-clamp-2">
                                                        {product.description}
                                                    </p>

                                                    {/* Price and Rating on same row */}
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-lg font-bold text-orange-600 font-['Poppins']">
                                                            ₱{formatPrice(product.price)}
                                                        </span>
                                                        <div className="flex items-center gap-1">
                                                            <div className="flex items-center gap-0.5">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`w-3 h-3 ${
                                                                            i < Math.floor(product.rating || 0)
                                                                                ? 'text-yellow-400 fill-current'
                                                                                : 'text-gray-300'
                                                                        }`}
                                                                    />
                                                                ))}
                                                            </div>
                                                            <span className="text-xs text-gray-500 font-['Poppins']">
                                                                {product.rating?.toFixed(1) || '0'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-center mt-10">
                                        <nav className="flex items-center gap-2">
                                            <button
                                                onClick={goToPreviousPage}
                                                disabled={currentPage === 1}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                    currentPage === 1
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'border border-gray-300 text-gray-700 hover:bg-orange-600 hover:text-white hover:border-orange-600'
                                                }`}
                                            >
                                                Previous
                                            </button>

                                            <div className="flex items-center gap-1">
                                                {getPageNumbers().map(page => (
                                                    <button
                                                        key={page}
                                                        onClick={() => goToPage(page)}
                                                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                            currentPage === page
                                                                ? 'bg-orange-600 text-white'
                                                                : 'border border-gray-300 text-gray-700 hover:bg-orange-100 hover:text-orange-600 hover:border-orange-300'
                                                        }`}
                                                    >
                                                        {page}
                                                    </button>
                                                ))}
                                            </div>

                                            <button
                                                onClick={goToNextPage}
                                                disabled={currentPage === totalPages}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                    currentPage === totalPages
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'border border-gray-300 text-gray-700 hover:bg-orange-600 hover:text-white hover:border-orange-600'
                                                }`}
                                            >
                                                Next
                                            </button>
                                        </nav>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
