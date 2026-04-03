<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'sale_price',
        'stock',
        'main_image',
        'gallery_images',
        'category_id',
        'is_active',
        'is_featured',
        'specifications',
        'rating',
        'reviews_count',
        'sku'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'sale_price' => 'decimal:2',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
        'specifications' => 'array', // ← This is important
        'gallery_images' => 'array',
        'rating' => 'decimal:2',
        'reviews_count' => 'integer',
    ];

    // Relationship with Category
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Relationship with Reviews
    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    // Accessor for average rating
    public function getRatingAttribute()
    {
        $approvedReviews = $this->reviews()->where('is_approved', true);
        if ($approvedReviews->count() === 0) {
            return $this->attributes['rating'] ?? 0;
        }
        return round($approvedReviews->avg('rating'), 1);
    }

    // Accessor for reviews count
    public function getReviewsCountAttribute()
    {
        $approvedCount = $this->reviews()->where('is_approved', true)->count();
        if ($approvedCount === 0) {
            return $this->attributes['reviews_count'] ?? 0;
        }
        return $approvedCount;
    }
}
