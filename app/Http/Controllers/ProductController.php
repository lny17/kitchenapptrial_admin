<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::with('category')
            ->where('is_active', true)
            ->when($request->category, function($query, $category) {
                $query->whereHas('category', function($q) use ($category) {
                    $q->where('slug', $category);
                });
            })
            ->when($request->search, function($query, $search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->when($request->sort, function($query, $sort) {
                if ($sort === 'price_low') {
                    $query->orderBy('price', 'asc');
                } elseif ($sort === 'price_high') {
                    $query->orderBy('price', 'desc');
                }
            })
            ->paginate(12);

        $categories = Category::where('is_active', true)->get();

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['category', 'search', 'sort']),
        ]);
    }

    public function show($id)
    {
        try {
            // Load product with category and approved reviews with their users
            $product = Product::with([
                'category',
                'reviews' => function($query) {
                    $query->where('is_approved', true)
                          ->with('user')
                          ->latest();
                }
            ])->findOrFail($id);

            // Get key features from product specifications - ensure it's a clean array
            $keyFeatures = [];

            // Check if specifications exists
            if ($product->specifications) {
                // If specifications is already an array, use it
                if (is_array($product->specifications)) {
                    $keyFeatures = $product->specifications;
                }
                // If it's a JSON string, decode it
                elseif (is_string($product->specifications)) {
                    $decoded = json_decode($product->specifications, true);
                    $keyFeatures = is_array($decoded) ? $decoded : [];
                }
            }

            // If no specifications, use default
            if (empty($keyFeatures)) {
                $keyFeatures = [
                    "High-quality materials",
                    "Durable construction",
                    "Easy to clean",
                    "Energy efficient"
                ];
            }

            // Format reviews for frontend
            $formattedReviews = $product->reviews->map(function($review) {
                return [
                    'id' => $review->id,
                    'rating' => (int) $review->rating,
                    'review' => $review->review,
                    'created_at' => $review->created_at ? $review->created_at->toISOString() : null,
                    'user' => $review->user ? [
                        'name' => $review->user->name,
                    ] : [
                        'name' => 'Anonymous User',
                    ],
                ];
            })->values();

            // Format product data - use the accessors for rating and reviews_count
            $formattedProduct = [
                'id' => $product->id,
                'slug' => $product->slug,
                'name' => $product->name,
                'description' => $product->description,
                'price' => (float) $product->price,
                'sale_price' => $product->sale_price ? (float) $product->sale_price : null,
                'main_image' => $product->main_image,
                'image' => $product->main_image,
                'category' => $product->category ? $product->category->name : null,
                'stock' => (int) $product->stock,
                'rating' => (float) $product->rating,
                'reviews_count' => (int) $product->reviews_count,
                'reviews' => $formattedReviews,
                'specifications' => $keyFeatures,
                'sku' => $product->sku,
            ];

            // Get related products
            $relatedProducts = Product::where('category_id', $product->category_id)
                ->where('id', '!=', $product->id)
                ->where('is_active', true)
                ->limit(4)
                ->get()
                ->map(function($related) {
                    return [
                        'id' => $related->id,
                        'slug' => $related->slug,
                        'name' => $related->name,
                        'description' => $related->description,
                        'price' => (float) $related->price,
                        'main_image' => $related->main_image,
                        'image' => $related->main_image,
                        'category' => $related->category ? $related->category->name : null,
                        'rating' => (float) $related->rating,
                        'reviews_count' => (int) $related->reviews_count,
                        'stock' => (int) $related->stock,
                    ];
                });

            return Inertia::render('Products/Show', [
                'product' => $formattedProduct,
                'relatedProducts' => $relatedProducts,
            ]);

        } catch (\Exception $e) {
            return redirect()->route('products.index')->with('error', 'Product not found');
        }
    }
}
