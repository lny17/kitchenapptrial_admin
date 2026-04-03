<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Review;
use App\Models\Product;
use App\Models\User;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $products = Product::all();
        $users = User::all();

        if ($users->isEmpty()) {
            // Create a default user if none exists
            $user = User::create([
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => bcrypt('password'),
            ]);
            $users = collect([$user]);
        }

        $reviewTexts = [
            'Great product! Highly recommended.',
            'Excellent quality and performance.',
            'Very satisfied with my purchase.',
            'Works perfectly, exactly as described.',
            'Good value for money.',
            'Love this product! Would buy again.',
            'Fast shipping and great packaging.',
            'Amazing quality, exceeded expectations.',
            'Very durable and well-made.',
            'Perfect for my kitchen needs.',
        ];

        foreach ($products as $product) {
            // Create 3-5 random reviews for each product
            $numReviews = rand(3, 5);
            $randomUsers = $users->random(min($numReviews, $users->count()));

            foreach ($randomUsers as $user) {
                $rating = rand(4, 5);
                $reviewText = $reviewTexts[array_rand($reviewTexts)];

                Review::create([
                    'user_id' => $user->id,
                    'product_id' => $product->id,
                    'rating' => $rating,
                    'review' => $reviewText,
                    'is_approved' => true,
                ]);
            }
        }

        $this->command->info('Reviews seeded successfully!');
    }
}
